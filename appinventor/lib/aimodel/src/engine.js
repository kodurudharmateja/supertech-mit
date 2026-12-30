// Copyright 2026 AppLab
// Released under the Apache License, Version 2.0
// http://www.apache.org/licenses/LICENSE-2.0

/**
 * Runs models that were trained in SuperTeacher AI Studio.
 *
 * An exported model ZIP holds only the last layer, which the student trained. Its input is what
 * a public base model (MobileNet, Speech Commands or PoseNet) makes of the picture or sound.
 * The base models are in the assets folder. The steps before and after them must match AI Studio
 * exactly, so they follow the "preprocessing" part of the ZIP's metadata.json.
 *
 *   const model = await AIModel.open(zipBytes, readAsset);
 *   model.labels                     // ["Cat", "Dog"]
 *   await model.classify(blob)       // [0.93, 0.07]
 */
import * as tf from '@tensorflow/tfjs-core';
import '@tensorflow/tfjs-backend-cpu';
import '@tensorflow/tfjs-backend-webgl';
import {loadGraphModel} from '@tensorflow/tfjs-converter';
import {loadLayersModel, model as layersModel} from '@tensorflow/tfjs-layers';
import {load as loadPoseNet} from '@tensorflow-models/posenet';
import {unzipSync} from 'fflate';

/** What this file implements. A ZIP that needs something else is refused. */
const MODES = {
  Image: {width: 1280, extractor: 'mobilenet@2.1.0/v2/050/224/classification/2'},
  Audio: {width: 2000, extractor: 'speech-commands@0.5.4/browser_fft/v0.5/18w'},
  Pose: {width: 62, extractor: 'posenet@2.2.2/mobilenet-v1/075/quant2/stride16'},
};
const ZIP_FILES = ['metadata.json', 'model.json', 'weights.bin'];
const MAX_ZIP_FILE = 1024 * 1024;

const WRONG_FILE = 'This is not an AI Studio model. Use the ZIP file from Export Model.';
const NEWER = 'This model needs a newer AppLab.';

// ---------------------------------------------------------------------------------------
// The student's part

function readZip(bytes) {
  let files;
  try {
    files = unzipSync(bytes, {
      filter: ({name, originalSize}) => ZIP_FILES.includes(name) && originalSize <= MAX_ZIP_FILE,
    });
  } catch (e) {
    throw new Error(WRONG_FILE);
  }
  if (ZIP_FILES.some((name) => !files[name])) throw new Error(WRONG_FILE);
  let metadata, manifest;
  try {
    const text = (name) => JSON.parse(new TextDecoder().decode(files[name]));
    metadata = text('metadata.json');
    manifest = text('model.json').weightsManifest;
  } catch (e) {
    throw new Error(WRONG_FILE);
  }
  if (metadata?.format !== 'superteacher-teachable-model') throw new Error(WRONG_FILE);
  const mode = Object.keys(MODES).includes(metadata.mode) ? MODES[metadata.mode] : null;
  if (metadata.version !== 1 || !mode || metadata.extractor !== mode.extractor
      || metadata.input?.normalization !== 'l2-unit' || metadata.input.width !== mode.width) {
    throw new Error(NEWER);
  }
  const labels = metadata.labels;
  const specs = manifest?.[0]?.weights;
  const data = files['weights.bin'];
  const count = Array.isArray(labels) ? labels.length : 0;
  if (count < 2 || labels.some((label) => typeof label !== 'string')
      || specs?.length !== 2 || specs.some((spec) => spec.dtype !== 'float32' || spec.quantization)
      || String(specs[0].shape) !== `${mode.width},${count}` || String(specs[1].shape) !== `${count}`
      || data.byteLength !== (mode.width + 1) * count * 4) {
    throw new Error('This model file is damaged. Export it from AI Studio again.');
  }
  const numbers = new Float32Array(data.slice().buffer);
  return {
    mode: metadata.mode,
    labels,
    kernel: numbers.subarray(0, mode.width * count),
    bias: numbers.subarray(mode.width * count),
  };
}

/** The dense softmax layer that was trained, on features scaled to length 1. */
function scoresOf({labels, kernel, bias}, features) {
  let length = 0;
  for (const value of features) length += value * value;
  length = Math.sqrt(length) || 1;
  const count = labels.length;
  const sums = Array.from(bias);
  for (let i = 0; i < features.length; i++) {
    const value = features[i] / length;
    for (let j = 0; j < count; j++) sums[j] += value * kernel[i * count + j];
  }
  const max = Math.max(...sums);
  const powers = sums.map((sum) => Math.exp(sum - max));
  const total = powers.reduce((a, b) => a + b, 0);
  return powers.map((power) => power / total);
}

// ---------------------------------------------------------------------------------------
// Pictures

/** Draws the picture on black, at most 768 pixels wide or high. */
async function pictureCanvas(blob) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(blob);
  } catch (e) {
    throw new Error('The picture could not be read.');
  }
  const scale = Math.min(1, 768 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext('2d');
  context.fillStyle = '#000';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas;
}

async function dataOf(tensor) {
  try {
    return await tensor.data();
  } finally {
    tensor.dispose();
  }
}

async function imageFeatures(readAsset) {
  const net = await loadGraphModel(baseModel(readAsset, 'image'));
  return async (blob) => {
    const canvas = await pictureCanvas(blob);
    return dataOf(tf.tidy(() => {
      const pixels = tf.div(tf.cast(tf.browser.fromPixels(canvas), 'float32'), 255);
      const input = tf.image.resizeBilinear(pixels, [224, 224], true);
      return tf.reshape(net.predict(tf.expandDims(input)), [-1]);
    }));
  };
}

// ---------------------------------------------------------------------------------------
// Poses

const MIN_POINT = 0.35, MIN_POSE = 0.25, MIN_VISIBLE = 5;
/** Pairs of body points, as numbered by PoseNet, whose directions are features. */
const BONES = [[5, 9], [6, 10], [5, 7], [6, 8], [7, 9], [8, 10], [5, 11], [6, 12], [11, 13],
  [12, 14], [13, 15], [14, 16], [11, 15], [12, 16]];

async function poseFeatures(readAsset) {
  const net = await loadPoseNet({architecture: 'MobileNetV1', outputStride: 16,
    inputResolution: 353, multiplier: 0.75, quantBytes: 2, modelUrl: baseModel(readAsset, 'pose')});
  return async (blob) => {
    const pose = await net.estimateSinglePose(await pictureCanvas(blob), {flipHorizontal: false});
    const points = pose.keypoints;
    const visible = points.filter((point) => point.score >= MIN_POINT);
    if (pose.score < MIN_POSE || visible.length < MIN_VISIBLE) {
      throw new Error('No person was found. Show the whole body in good light.');
    }
    const xs = visible.map((point) => point.position.x);
    const ys = visible.map((point) => point.position.y);
    const left = Math.min(...xs), top = Math.min(...ys);
    const width = Math.max(...xs) - left, height = Math.max(...ys) - top;
    const size = Math.max(width, height, 1);
    const features = [];
    for (const {score, position} of points) {
      features.push(...(score < MIN_POINT ? [0, 0]
          : [(position.x - left - width / 2) / size, (position.y - top - height / 2) / size]));
    }
    for (const [from, to] of BONES) {
      const a = points[from], b = points[to];
      if (Math.min(a.score, b.score) < MIN_POINT) {
        features.push(0, 0);
      } else {
        const x = b.position.x - a.position.x, y = b.position.y - a.position.y;
        const length = Math.hypot(x, y) || 1;
        features.push(x / length, y / length);
      }
    }
    return features;
  };
}

// ---------------------------------------------------------------------------------------
// Sounds

const RATE = 44100, FRAMES = 43, HOP = 1024, FFT = 2048, BINS = 232;

/** Returns the first second of the sound, in mono at 44.1 kHz. */
async function soundSamples(blob) {
  const bytes = await blob.arrayBuffer();
  // Decode a WAV file at its own rate, so that only the step below changes the rate.
  const view = new DataView(bytes);
  const isWav = bytes.byteLength > 44 && view.getUint32(0) === 0x52494646
      && view.getUint32(8) === 0x57415645;
  const wavRate = isWav ? view.getUint32(24, true) : 0;
  const rate = wavRate >= 8000 && wavRate <= 96000 ? wavRate : RATE;
  let sound;
  try {
    sound = await new OfflineAudioContext(1, 1, rate).decodeAudioData(bytes);
  } catch (e) {
    throw new Error('The sound could not be read.');
  }
  const samples = new Float32Array(FRAMES * HOP);
  for (let channel = 0; channel < sound.numberOfChannels; channel++) {
    const data = sound.getChannelData(channel);
    for (let i = 0; i < samples.length; i++) {
      const at = i * sound.sampleRate / RATE, whole = Math.floor(at);
      if (whole >= data.length) break;
      const next = data[Math.min(whole + 1, data.length - 1)];
      samples[i] += (data[whole] + (next - data[whole]) * (at - whole)) / sound.numberOfChannels;
    }
  }
  return samples;
}

/** Replaces re and im by their Fourier transform. The length must be a power of two. */
function fourier(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let size = 2; size <= n; size *= 2) {
    const half = size / 2;
    for (let k = 0; k < half; k++) {
      const cos = Math.cos(2 * Math.PI * k / size), sin = -Math.sin(2 * Math.PI * k / size);
      for (let a = k; a < n; a += size) {
        const b = a + half;
        const x = re[b] * cos - im[b] * sin, y = re[b] * sin + im[b] * cos;
        re[b] = re[a] - x;
        im[b] = im[a] - y;
        re[a] += x;
        im[a] += y;
      }
    }
  }
}

/** The loudness in decibels of each pitch over time, with mean 0 and deviation 1. */
function spectrogram(samples) {
  const result = new Float32Array(FRAMES * BINS);
  const re = new Float64Array(FFT), im = new Float64Array(FFT);
  for (let frame = 0; frame < FRAMES; frame++) {
    for (let i = 0; i < FFT; i++) {
      const window = 0.42 - 0.5 * Math.cos(2 * Math.PI * i / FFT)
          + 0.08 * Math.cos(4 * Math.PI * i / FFT);
      re[i] = (samples[(frame - 1) * HOP + i] ?? 0) * window;
      im[i] = 0;
    }
    fourier(re, im);
    for (let bin = 0; bin < BINS; bin++) {
      const size = Math.hypot(re[bin], im[bin]) / FFT;
      result[frame * BINS + bin] = 20 * Math.log10(Math.max(size, 1e-5));
    }
  }
  const mean = result.reduce((a, b) => a + b, 0) / result.length;
  const variance = result.reduce((a, b) => a + (b - mean) ** 2, 0) / result.length;
  const deviation = Math.max(Math.sqrt(variance), 1e-6);
  return result.map((value) => (value - mean) / deviation);
}

async function audioFeatures(readAsset) {
  const full = await loadLayersModel(baseModel(readAsset, 'audio'));
  const net = layersModel({inputs: full.inputs, outputs: full.getLayer('dense_1').output});
  return async (blob) => {
    const input = spectrogram(await soundSamples(blob));
    return dataOf(tf.tidy(() => net.predict(tf.tensor4d(input, [1, FRAMES, BINS, 1]))));
  };
}

// ---------------------------------------------------------------------------------------

/** Reads a base model that prepare-models.mjs wrote. */
const baseModel = (readAsset, name) => ({
  async load() {
    const [json, weightData] = await Promise.all(
        [readAsset(`aimodel-${name}.json`), readAsset(`aimodel-${name}.bin`)]);
    return {...JSON.parse(new TextDecoder().decode(json)), weightData};
  },
});

const FEATURES = {Image: imageFeatures, Audio: audioFeatures, Pose: poseFeatures};
/** Base models that are loaded already, shared by all models of the same kind. */
const loaded = {};

/**
 * Opens an exported model. readAsset is called with the name of a file from the assets folder
 * and must return a promise of an ArrayBuffer.
 */
export async function open(zipBytes, readAsset) {
  const head = readZip(new Uint8Array(zipBytes));
  await tf.ready();
  loaded[head.mode] ??= FEATURES[head.mode](readAsset);
  let features;
  try {
    features = await loaded[head.mode];
  } catch (e) {
    delete loaded[head.mode];
    throw new Error(`The base model could not be loaded: ${e.message || e}`);
  }
  let last = Promise.resolve();
  return {
    mode: head.mode,
    labels: head.labels,
    /** Returns one score between 0 and 1 for each label. They add up to 1. */
    classify(blob) {
      // One at a time, so that a slow phone is not given more work than it can do.
      const result = last.then(async () => scoresOf(head, await features(blob)));
      last = result.catch(() => {});
      return result;
    },
  };
}

/** Explains it when a sound is given to a model for pictures, or the other way around. */
export function checkInput(model, sound) {
  if ((model.mode === 'Audio') !== sound) {
    throw new Error(sound ? `This is a model for pictures (${model.mode}). Use ClassifyPicture.`
        : 'This is a model for sounds (Audio). Use ClassifySound.');
  }
}

/** Scores as percentages with one decimal. */
export const percentages = (scores) => scores.map((score) => Math.round(score * 1000) / 10);
