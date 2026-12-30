// Copyright 2026 AppLab
// Released under the Apache License, Version 2.0
// http://www.apache.org/licenses/LICENSE-2.0

/**
 * Writes the base models to ../assets, as one .json and one .bin file each.
 *
 *   node prepare-models.mjs <folder>
 *
 * The folder must have an image, audio and pose folder with the original files:
 *   image  tfhub.dev/google/imagenet/mobilenet_v2_050_224/classification/2 (TensorFlow.js)
 *   audio  storage.googleapis.com/tfjs-models/tfjs/speech-commands/v0.5/browser_fft/18w
 *   pose   storage.googleapis.com/tfjs-models/savedmodel/posenet/mobilenet/quant2/075, stride16
 */
import fs from 'node:fs';
import path from 'node:path';

const BYTES = {float32: 4, int32: 4, uint16: 2, uint8: 1, bool: 1};
const source = process.argv[2];
const target = path.join(import.meta.dirname, '..', 'assets');

for (const name of ['image', 'audio', 'pose']) {
  const folder = path.join(source, name);
  const model = JSON.parse(fs.readFileSync(path.join(folder, 'model.json'), 'utf8'));
  let topology = model.modelTopology;
  let weights = model.weightsManifest.flatMap((group) => {
    const data = Buffer.concat(group.paths.map((file) => fs.readFileSync(path.join(folder, file))));
    let at = 0;
    return group.weights.map((spec) => {
      const count = spec.shape.reduce((a, b) => a * b, 1);
      const size = count * BYTES[spec.quantization ? spec.quantization.dtype : spec.dtype];
      return {spec, data: data.subarray(at, at += size)};
    });
  });
  if (name === 'image') {
    // Only the features are used, so leave out the layer that names 1000 everyday objects.
    const kept = new Set(['module_apply_default/MobilenetV2/Logits/AvgPool']);
    const nodes = new Map(topology.node.map((node) => [node.name, node]));
    for (const node of kept) {
      for (const input of nodes.get(node).input || []) kept.add(input.replace(/^\^|:\d+$/g, ''));
    }
    topology = {...topology, node: topology.node.filter((node) => kept.has(node.name))};
    weights = weights.filter(({spec}) => kept.has(spec.name));
  }
  const data = Buffer.concat(weights.map((weight) => weight.data));
  fs.writeFileSync(path.join(target, `aimodel-${name}.json`), JSON.stringify({
    format: model.format, modelTopology: topology, weightSpecs: weights.map((w) => w.spec)}));
  fs.writeFileSync(path.join(target, `aimodel-${name}.bin`), data);
  console.log(name, (data.length / 1e6).toFixed(1), 'MB');
}
