// Copyright 2026 AppLab
// Released under the Apache License, Version 2.0
// http://www.apache.org/licenses/LICENSE-2.0

/** Clock, media, sensors, storage, web and sharing components. See core.js. */
'use strict';

// ---------------------------------------------------------------------------------------
// Clock

const later = (instant, change) => {
  const date = instant.date;
  change(date);
  return new Instant(date.getTime());
};
const addTime = (ms) => (instant, n) => new Instant(instant.ms + n * ms);

/** Formats a date with an Android pattern, such as "MMM d, yyyy h:mm:ss a". */
function formatDate(date, pattern) {
  const pad = (n, size) => String(n).padStart(size, '0');
  const name = (options) => date.toLocaleString('en-US', options);
  const hours = date.getHours();
  return pattern.replace(/'([^']*)'|([A-Za-z])\2*/g, (all, quoted, letter) => {
    if (quoted !== undefined) return quoted || "'";
    const size = all.length;
    switch (letter) {
      case 'y': return size === 2 ? pad(date.getFullYear() % 100, 2) : pad(date.getFullYear(), size);
      case 'M': return size > 3 ? name({month: 'long'}) : size === 3 ? name({month: 'short'})
          : pad(date.getMonth() + 1, size);
      case 'd': return pad(date.getDate(), size);
      case 'E': return name({weekday: size > 3 ? 'long' : 'short'});
      case 'H': return pad(hours, size);
      case 'k': return pad(hours || 24, size);
      case 'h': return pad(hours % 12 || 12, size);
      case 'K': return pad(hours % 12, size);
      case 'm': return pad(date.getMinutes(), size);
      case 's': return pad(date.getSeconds(), size);
      case 'S': return pad(date.getMilliseconds(), size);
      case 'a': return hours < 12 ? 'AM' : 'PM';
      case 'z': return name({timeZoneName: 'short'}).split(' ').pop();
      default: return all;
    }
  });
}

class ClockComponent extends WebComponent {
  constructor(container) {
    super(container);
    this.$cleanup.push(() => this.$stop?.());
  }
  $start() { this.$restart(); }
  $changed() { if (this.$ready) this.$restart(); }
  $restart() {
    this.$stop?.();
    this.$stop = null;
    if (this.$values.TimerEnabled && this.$values.TimerInterval > 0) {
      this.$stop = this.$every(Math.max(this.$values.TimerInterval, 5), () => this.$fire('Timer'));
    }
  }
  SystemTime() { return Date.now(); }
  Now() { return new Instant(Date.now()); }
  MakeInstant(text) {
    const match = /^\s*(?:(\d+)\/(\d+)\/(\d+))?\s*(?:(\d+):(\d+)(?::(\d+))?)?\s*$/.exec(text);
    if (!match || !match[0].trim()) {
      throw new Error('Argument to MakeInstant should have form MM/DD/YYYY hh:mm:ss, or '
          + 'MM/DD/YYYY or hh:mm');
    }
    const [, month, day, year, hour = 0, minute = 0, second = 0] = match.map((s) => s && Number(s));
    const now = new Date();
    const date = year === undefined ? new Date(now.getFullYear(), now.getMonth(), now.getDate())
        : new Date(year, month - 1, day);
    date.setHours(hour || 0, minute || 0, second || 0);
    return new Instant(date.getTime());
  }
  MakeInstantFromMillis(ms) { return new Instant(ms); }
  MakeInstantFromParts(year, month, day, hour, minute, second) {
    return new Instant(new Date(year, month - 1, day, hour, minute, second).getTime());
  }
  MakeDate(year, month, day) { return this.MakeInstantFromParts(year, month, day, 0, 0, 0); }
  MakeTime(hour, minute, second) {
    return later(this.Now(), (date) => date.setHours(hour, minute, second, 0));
  }
  GetMillis(instant) { return instant.ms; }
  AddMonths(instant, n) {
    return later(instant, (date) => {
      const day = date.getDate();
      date.setDate(1);
      date.setMonth(date.getMonth() + n);
      date.setDate(Math.min(day, new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()));
    });
  }
  AddYears(instant, n) { return this.AddMonths(instant, 12 * n); }
  Duration(start, end) { return end.ms - start.ms; }
  DurationToSeconds(ms) { return Math.trunc(ms / 1000); }
  DurationToMinutes(ms) { return Math.trunc(ms / 60000); }
  DurationToHours(ms) { return Math.trunc(ms / 3600000); }
  DurationToDays(ms) { return Math.trunc(ms / 86400000); }
  DurationToWeeks(ms) { return Math.trunc(ms / 604800000); }
  Second(instant) { return instant.date.getSeconds(); }
  Minute(instant) { return instant.date.getMinutes(); }
  Hour(instant) { return instant.date.getHours(); }
  DayOfMonth(instant) { return instant.date.getDate(); }
  Weekday(instant) { return instant.date.getDay() + 1; }
  WeekdayName(instant) { return formatDate(instant.date, 'EEEE'); }
  Month(instant) { return instant.date.getMonth() + 1; }
  MonthName(instant) { return formatDate(instant.date, 'MMMM'); }
  Year(instant) { return instant.date.getFullYear(); }
  FormatDateTime(instant, pattern) {
    return formatDate(instant.date, pattern || 'MMM d, yyyy h:mm:ss a');
  }
  FormatDate(instant, pattern) { return formatDate(instant.date, pattern || 'MMM d, yyyy'); }
  FormatTime(instant) { return formatDate(instant.date, 'h:mm:ss a'); }
}
Object.assign(ClockComponent.prototype, {
  AddDuration: addTime(1), AddSeconds: addTime(1000), AddMinutes: addTime(60000),
  AddHours: addTime(3600000),
  AddDays: (instant, n) => later(instant, (date) => date.setDate(date.getDate() + n)),
  AddWeeks: (instant, n) => later(instant, (date) => date.setDate(date.getDate() + 7 * n)),
});
Web.define('Clock', ClockComponent);

// ---------------------------------------------------------------------------------------
// Sound and video

class AudioComponent extends WebComponent {
  constructor(container) {
    super(container);
    this.$audio = new Audio();
    this.$cleanup.push(() => { this.$audio.pause(); this.$audio.removeAttribute('src'); });
  }
  set Source(name) {
    this.$values.Source = name;
    this.$audio.pause();
    const url = Web.asset(name);
    if (url) this.$audio.src = url;
    else this.$audio.removeAttribute('src');
  }
  $play(errorEvent) {
    if (!this.$audio.src) return;
    this.$audio.play().catch((e) => {
      if (e.name === 'NotAllowedError') {
        Web.notice('Click the phone once so that the browser allows sound.');
      } else if (e.name !== 'AbortError') {
        this.$fire(errorEvent, 'Unable to play ' + this.$values.Source);
      }
    });
  }
  Pause() { this.$audio.pause(); }
  Vibrate(ms) { navigator.vibrate?.(ms); }
}

Web.define('Sound', class extends AudioComponent {
  Play() {
    const now = Date.now();
    if (now - (this.$last || 0) < this.$values.MinimumInterval) return;
    this.$last = now;
    this.$audio.currentTime = 0;
    this.$play('SoundError');
  }
  Resume() { this.$play('SoundError'); }
  Stop() { this.$audio.pause(); this.$audio.currentTime = 0; }
});

Web.define('Player', class extends AudioComponent {
  constructor(container) {
    super(container);
    this.$audio.onended = () => this.$fire('Completed');
    this.$changed();
  }
  get IsPlaying() { return !this.$audio.paused; }
  $changed() {
    this.$audio.loop = !!this.$values.Loop;
    this.$audio.volume = Math.min(Math.max(this.$values.Volume / 100, 0), 1);
  }
  Start() {
    for (const other of Web.components) {
      if (other !== this && other.$type === 'Player' && other.IsPlaying) {
        other.$fire('OtherPlayerStarted');
      }
    }
    this.$play('PlayerError');
  }
  Stop() { this.$audio.pause(); this.$audio.currentTime = 0; }
});

Web.define('VideoPlayer', class extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('video', 'web-video', {controls: true, playsInline: true}));
    this.$el.onended = () => this.$fire('Completed');
    this.$el.onerror = () => {
      if (this.$el.getAttribute('src')) {
        this.$fire('VideoPlayerError', 'Unable to play ' + this.$values.Source);
      }
    };
    this.$el.volume = 0.5;
    this.$cleanup.push(() => this.$el.pause());
  }
  $changed(name, value) {
    if (name === 'Source') {
      const url = Web.asset(value);
      if (url) this.$el.src = url;
      else this.$el.removeAttribute('src');
    } else if (name === 'Volume') {
      this.$el.volume = Math.min(Math.max(value / 100, 0), 1);
    } else if (name === 'FullScreen') {
      if (value) this.$el.requestFullscreen?.().catch(() => {});
      else if (document.fullscreenElement) document.exitFullscreen();
    }
  }
  Start() {
    this.$el.play().catch(() => Web.notice('Click the phone once so that the browser allows video.'));
  }
  Pause() { this.$el.pause(); }
  Stop() { this.$el.pause(); this.$el.currentTime = 0; }
  SeekTo(ms) { this.$el.currentTime = Math.max(ms, 0) / 1000; }
  GetDuration() { return Math.round((this.$el.duration || 0) * 1000); }
});

Web.define('TextToSpeech', class extends WebComponent {
  constructor(container) {
    super(container);
    this.$values.Result = false;
    this.$cleanup.push(() => window.speechSynthesis?.cancel());
  }
  get AvailableLanguages() {
    return [...new Set(speechSynthesis.getVoices().map((v) => v.lang.split(/[-_]/)[0]))].sort();
  }
  get AvailableCountries() {
    return [...new Set(speechSynthesis.getVoices().map((v) => v.lang.split(/[-_]/)[1] || ''))]
        .filter(Boolean).sort();
  }
  Speak(message) {
    this.$fire('BeforeSpeaking');
    const v = this.$values, speech = new SpeechSynthesisUtterance(message);
    if (v.Language) speech.lang = v.Language + (v.Country ? '-' + v.Country : '');
    speech.pitch = Math.min(Math.max(v.Pitch, 0), 2);
    speech.rate = Math.min(Math.max(v.SpeechRate, 0.1), 2);
    const finish = (ok) => { v.Result = ok; this.$fire('AfterSpeaking', ok); };
    speech.onend = () => finish(true);
    speech.onerror = () => finish(false);
    speechSynthesis.speak(speech);
  }
  Stop() { speechSynthesis.cancel(); }
});

Web.define('SpeechRecognizer', class extends WebComponent {
  GetText() {
    this.$fire('BeforeGettingText');
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      Web.notice('This browser cannot recognize speech. Use Chrome or Edge.');
      return;
    }
    const listener = this.$listener = new Recognition();
    if (this.$values.Language) listener.lang = this.$values.Language;
    listener.interimResults = !this.$values.UseLegacy;
    listener.onresult = (e) => {
      const result = e.results[e.results.length - 1];
      this.$values.Result = result[0].transcript;
      this.$fire('AfterGettingText', this.$values.Result, !result.isFinal);
    };
    listener.onerror = (e) => {
      if (e.error !== 'aborted') Web.error(this, 'GetText', 3801, 'Speech was not recognized: ' + e.error);
    };
    listener.start();
    Web.toast('Listening...');
  }
  Stop() { this.$listener?.stop(); }
});

/** Shows the camera and calls done with a data URL, or null. */
async function useCamera(record, done) {
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({video: true, audio: record});
  } catch (e) {
    // No camera, or it was refused: a picture from the computer can take its place.
    Web.chooseFile(record ? 'video/*' : 'image/*',
        async (file) => done(file ? await blobToBase64(file) : null));
    return () => {};
  }
  const video = Web.make('video', '', {autoplay: true, muted: true, playsInline: true,
    srcObject: stream});
  const stop = () => stream.getTracks().forEach((track) => track.stop());
  let recorder = null, parts = [];
  if (record) {
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => parts.push(e.data);
    recorder.start();
  }
  const close = Web.dialog({title: record ? 'Recording' : 'Camera', body: video, wide: true,
    buttons: [{text: 'Cancel', value: null}, {text: record ? 'Stop' : 'Take picture', value: true}],
    done: (ok) => {
      if (!ok) {
        stop();
        done(null);
      } else if (record) {
        recorder.onstop = async () => { stop(); done(await blobToBase64(new Blob(parts, {type: recorder.mimeType}))); };
        recorder.stop();
      } else {
        const picture = Web.make('canvas', '', {width: video.videoWidth, height: video.videoHeight});
        picture.getContext('2d').drawImage(video, 0, 0);
        stop();
        done(picture.toDataURL('image/jpeg', 0.9));
      }
    }});
  return () => { close(); stop(); };
}

class CameraComponent extends WebComponent {
  async $open(record, event) {
    this.$cleanup.push(await useCamera(record, (url) => {
      if (!url) return;
      const name = `app_inventor_${Date.now()}.${record ? 'webm' : 'jpg'}`;
      Web.files.memory.set(name, url);
      this.$fire(event, name);
    }));
  }
}
Web.define('Camera', class extends CameraComponent {
  TakePicture() { this.$open(false, 'AfterPicture'); }
});
Web.define('Camcorder', class extends CameraComponent {
  RecordVideo() { this.$open(true, 'AfterRecording'); }
});

Web.define('SoundRecorder', class extends WebComponent {
  async Start() {
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({audio: true});
    } catch (e) {
      Web.error(this, 'Start', 802, 'The browser did not allow the microphone.');
      return;
    }
    const parts = [], recorder = this.$recorder = new MediaRecorder(stream);
    const stop = () => stream.getTracks().forEach((track) => track.stop());
    this.$cleanup.push(stop);
    recorder.ondataavailable = (e) => parts.push(e.data);
    recorder.onstop = async () => {
      stop();
      const name = this.$values.SavedRecording || `app_inventor_${Date.now()}.webm`;
      Web.files.memory.set(Web.files.key(name),
          await blobToBase64(new Blob(parts, {type: recorder.mimeType})));
      this.$fire('AfterSoundRecorded', name);
      this.$fire('StoppedRecording');
    };
    recorder.start();
    this.$fire('StartedRecording');
  }
  Stop() { if (this.$recorder?.state === 'recording') this.$recorder.stop(); }
});

// ---------------------------------------------------------------------------------------
// Sensors. A computer has few of them; a phone or tablet browser has more.

const hasMotion = () => 'DeviceMotionEvent' in window && navigator.maxTouchPoints > 0;

Web.define('AccelerometerSensor', class extends WebComponent {
  constructor(container) {
    super(container);
    Object.assign(this.$values, {XAccel: 0, YAccel: 0, ZAccel: 0});
    this.$shaken = 0;
    this.$listen(window, 'devicemotion', (e) => {
      const a = e.accelerationIncludingGravity, v = this.$values;
      if (!v.Enabled || !a || a.x === null) return;
      Object.assign(v, {XAccel: a.x, YAccel: a.y, ZAccel: a.z});
      this.$fire('AccelerationChanged', a.x, a.y, a.z);
      const limit = {1: 5, 2: 8, 3: 13}[v.Sensitivity] || 8;
      if (Math.abs(Math.hypot(a.x, a.y, a.z) - 9.8) > limit
          && Date.now() - this.$shaken > v.MinimumInterval) {
        this.$shaken = Date.now();
        this.$fire('Shaking');
      }
    });
  }
  get Available() { return hasMotion(); }
});

Web.define('GyroscopeSensor', class extends WebComponent {
  constructor(container) {
    super(container);
    Object.assign(this.$values, {XAngularVelocity: 0, YAngularVelocity: 0, ZAngularVelocity: 0});
    this.$listen(window, 'devicemotion', (e) => {
      const r = e.rotationRate;
      if (this.$values.Enabled === false || !r || r.beta === null) return;
      Object.assign(this.$values, {XAngularVelocity: r.beta, YAngularVelocity: r.gamma,
        ZAngularVelocity: r.alpha});
      this.$fire('GyroscopeChanged', r.beta, r.gamma, r.alpha, Math.round(e.timeStamp * 1e6));
    });
  }
  get Available() { return hasMotion(); }
});

Web.define('OrientationSensor', class extends WebComponent {
  constructor(container) {
    super(container);
    Object.assign(this.$values, {Azimuth: 0, Pitch: 0, Roll: 0});
    this.$listen(window, 'deviceorientation', (e) => {
      if (!this.$values.Enabled || e.beta === null) return;
      Object.assign(this.$values, {Azimuth: (360 - e.alpha) % 360, Pitch: -e.beta, Roll: -e.gamma});
      const v = this.$values;
      this.$fire('OrientationChanged', v.Azimuth, v.Pitch, v.Roll);
    });
  }
  get Available() { return hasMotion(); }
  get Angle() {
    const turn = Math.PI / 180;
    return Math.atan2(Math.sin(this.$values.Pitch * turn), Math.sin(this.$values.Roll * turn))
        * -180 / Math.PI;
  }
  get Magnitude() {
    const turn = Math.PI / 180;
    return Math.min(1, Math.hypot(Math.sin(this.$values.Pitch * turn),
        Math.sin(this.$values.Roll * turn)));
  }
});

Web.define('LocationSensor', class extends WebComponent {
  constructor(container) {
    super(container);
    Object.assign(this.$values, {Latitude: 0, Longitude: 0, Altitude: 0, Accuracy: 0,
      HasLongitudeLatitude: false, HasAltitude: false, HasAccuracy: false, LastTimestamp: 0,
      AvailableProviders: ['network'], ProviderName: 'network',
      CurrentAddress: 'No address available'});
    this.$cleanup.push(() => this.$unwatch());
  }
  $start() { this.$changed(); }
  $unwatch() {
    if (this.$watch !== undefined) navigator.geolocation.clearWatch(this.$watch);
    this.$watch = undefined;
  }
  $changed(name) {
    if (!this.$ready) return;
    this.$unwatch();
    if (!this.$values.Enabled || !navigator.geolocation) return;
    this.$watch = navigator.geolocation.watchPosition(({coords, timestamp}) => {
      Object.assign(this.$values, {Latitude: coords.latitude, Longitude: coords.longitude,
        Altitude: coords.altitude || 0, Accuracy: coords.accuracy, HasLongitudeLatitude: true,
        HasAltitude: coords.altitude !== null, HasAccuracy: true, LastTimestamp: timestamp});
      this.$fire('LocationChanged', coords.latitude, coords.longitude, coords.altitude || 0,
          coords.speed || 0);
    }, (e) => Web.notice('No location: ' + e.message), {enableHighAccuracy: true});
  }
});

Web.define('BarcodeScanner', class extends WebComponent {
  DoScan() {
    const finish = (text) => {
      this.$values.Result = text;
      this.$fire('AfterScan', text);
    };
    const type = () => {
      const input = Web.make('input', '', {ariaLabel: 'Code'});
      Web.dialog({title: 'Scan a code', body: input, cancelable: true,
        message: 'Type what the code should contain.',
        buttons: [{text: 'Cancel', value: null}, {text: 'OK', value: true}],
        done: (ok) => { if (ok) finish(input.value); }});
    };
    if (!('BarcodeDetector' in window)) {
      type();
      return;
    }
    useCamera(false, async (url) => {
      if (!url) return;
      const image = new Image();
      image.src = url;
      await image.decode();
      const [code] = await new BarcodeDetector().detect(image).catch(() => []);
      if (code) finish(code.rawValue);
      else type();
    }).then((stop) => this.$cleanup.push(stop));
  }
});

/** Sensors that no browser has. They stay quiet and say that they are not available. */
for (const type of ['Barometer', 'Hygrometer', 'LightSensor', 'MagneticFieldSensor',
  'ProximitySensor', 'Thermometer']) {
  Web.define(type, class extends WebComponent {
    get Available() { return false; }
  });
}

// ---------------------------------------------------------------------------------------
// Storage

Web.define('TinyDB', class extends WebComponent {
  get $prefix() { return `supertech.tinydb.${this.$values.Namespace}.`; }
  StoreValue(tag, value) { localStorage.setItem(this.$prefix + tag, Web.pack(value)); }
  GetValue(tag, otherwise) {
    const text = localStorage.getItem(this.$prefix + tag);
    return text === null ? otherwise : Web.unpack(text);
  }
  GetTags() {
    return Object.keys(localStorage).filter((key) => key.startsWith(this.$prefix))
        .map((key) => key.slice(this.$prefix.length)).sort();
  }
  GetEntries() { return new Map(this.GetTags().map((tag) => [tag, this.GetValue(tag, '')])); }
  ClearTag(tag) { localStorage.removeItem(this.$prefix + tag); }
  ClearAll() { for (const tag of this.GetTags()) this.ClearTag(tag); }
});

/** Stands in for an online database. The data stays in this browser, shared between windows. */
class LocalCloudComponent extends WebComponent {
  constructor(container) {
    super(container);
    this.$listen(window, 'storage', (e) => {
      if (e.key?.startsWith(this.$prefix) && e.newValue !== null) {
        this.$fire('DataChanged', e.key.slice(this.$prefix.length), Web.unpack(e.newValue));
      }
    });
  }
  get $prefix() {
    return `supertech.cloud.${this.$type}.${this.$values.ProjectID || this.$values.ProjectBucket || ''}.`;
  }
  $read(tag) {
    Web.notice(`${this.$type} keeps its data in this browser during Test in Web, not online.`);
    const text = localStorage.getItem(this.$prefix + tag);
    return text === null ? undefined : Web.unpack(text);
  }
  $write(tag, value) {
    this.$read(tag);
    localStorage.setItem(this.$prefix + tag, Web.pack(value));
    setTimeout(() => {
      this.$fire('DataChanged', tag, value);
      this.$fire('UpdateDone', tag, 'StoreValue');
    }, 0);
  }
  StoreValue(tag, value) { this.$write(tag, value); }
  GetValue(tag, otherwise) {
    const value = this.$read(tag);
    setTimeout(() => this.$fire('GotValue', tag, value === undefined ? otherwise : value), 0);
  }
  GetTagList() {
    const tags = Object.keys(localStorage).filter((key) => key.startsWith(this.$prefix))
        .map((key) => key.slice(this.$prefix.length)).sort();
    setTimeout(() => this.$fire('TagList', tags), 0);
  }
  ClearTag(tag) {
    localStorage.removeItem(this.$prefix + tag);
    setTimeout(() => this.$fire('UpdateDone', tag, 'ClearTag'), 0);
  }
  $append(tag, item) {
    const list = this.$read(tag);
    this.$write(tag, [...(Array.isArray(list) ? list : []), item]);
  }
  $removeFirst(tag) {
    const list = this.$read(tag);
    if (!Array.isArray(list) || !list.length) return;
    this.$write(tag, list.slice(1));
    setTimeout(() => this.$fire('FirstRemoved', list[0]), 0);
  }
}
Web.define('CloudDB', class extends LocalCloudComponent {
  CloudConnected() { return true; }
  AppendValueToList(tag, item) { this.$append(tag, item); }
  RemoveFirstFromList(tag) { this.$removeFirst(tag); }
});
Web.define('FirebaseDB', class extends LocalCloudComponent {
  AppendValue(tag, item) { this.$append(tag, item); }
  RemoveFirst(tag) { this.$removeFirst(tag); }
  Unauthenticate() {}
});

/** Reads a file of the app, or one of its media files if the name starts with "//". */
function readText(name) {
  const stored = name.startsWith('//') ? undefined : Web.files.read(name);
  const content = stored ?? AssetFetcher.loadedAssets[name.replace(/^\/\//, '')];
  if (content === undefined) return undefined;
  return content.startsWith('data:') ? Web.dataUrlToText(content) : content;
}

Web.define('File', class extends WebComponent {
  SaveFile(text, name) { this.$save(name, text); }
  AppendToFile(text, name) { this.$save(name, (readText(name) || '') + text); }
  $save(name, text) {
    if (name.startsWith('//')) {
      Web.error(this, 'SaveFile', 2103, `Cannot write to ${name}: media files are read-only.`);
      return;
    }
    Web.files.write(name, text);
    setTimeout(() => this.$fire('AfterFileSaved', name), 0);
  }
  ReadFrom(name) {
    const text = readText(name);
    setTimeout(() => {
      if (text === undefined) Web.error(this, 'ReadFrom', 2101, `The file ${name} could not be found`);
      else this.$fire('GotText', text.replace(/\r\n/g, '\n'));
    }, 0);
  }
  Delete(name) { Web.files.remove(name); }
  $folder(name) { return name.replace(/^\/+|\/+$/g, '') + '/'; }
  Exists(scope, name) {
    return scope === 'Asset' ? name.replace(/^\/+/, '') in AssetFetcher.loadedAssets
        : Web.files.read(name) !== undefined || this.IsDirectory(scope, name);
  }
  IsDirectory(scope, name) {
    const folder = this.$folder(name);
    return folder === '/' || Web.files.names().some((file) => file.startsWith(folder));
  }
  ListDirectory(scope, name) {
    if (scope === 'Asset') return Object.keys(AssetFetcher.loadedAssets).sort();
    const folder = this.$folder(name) === '/' ? '' : this.$folder(name);
    return [...new Set(Web.files.names().filter((file) => file.startsWith(folder))
        .map((file) => file.slice(folder.length).split('/')[0]).filter(Boolean))];
  }
  MakeDirectory(scope, name) {
    Web.files.write(this.$folder(name), '');
    return true;
  }
  RemoveDirectory(scope, name, recursive) {
    const folder = this.$folder(name), files = Web.files.names().filter((f) => f.startsWith(folder));
    if (folder === '/' || !recursive && files.some((file) => file !== folder)) return false;
    files.forEach((file) => Web.files.remove(file));
    return true;
  }
  MakeFullPath(scope, name) {
    return (scope === 'Asset' ? 'file:///android_asset/' : 'file:///') + name.replace(/^\/+/, '');
  }
  CopyFile(fromScope, from, toScope, to) {
    const short = from.replace(/^\/+/, '');
    const content = fromScope === 'Asset' ? AssetFetcher.loadedAssets[short] : Web.files.read(from);
    if (content === undefined || toScope === 'Asset') return false;
    Web.files.write(to, content);
    return true;
  }
  MoveFile(fromScope, from, toScope, to) {
    if (fromScope === 'Asset' || !this.CopyFile(fromScope, from, toScope, to)) return false;
    if (Web.files.key(from) !== Web.files.key(to)) Web.files.remove(from);
    return true;
  }
});

Web.define('DataFile', class extends WebComponent {
  constructor(container) {
    super(container);
    Object.assign(this.$values, {Rows: [], Columns: [], ColumnNames: []});
  }
  set SourceFile(name) { this.$values.SourceFile = name; if (name) this.ReadFile('//' + name); }
  ReadFile(name) {
    const text = readText(name);
    if (text === undefined) {
      Web.error(this, 'ReadFile', 2101, `The file ${name} could not be found`);
      return;
    }
    let rows;
    try {
      const data = JSON.parse(text);
      const names = Object.keys(data);
      const columns = names.map((key) => [key, ...[data[key]].flat().map(Web.text)]);
      const size = Math.max(...columns.map((column) => column.length));
      rows = Array.from({length: size}, (_, i) => columns.map((column) => column[i] ?? ''));
    } catch (e) {
      rows = Web.csvTable(text);
    }
    const width = Math.max(0, ...rows.map((row) => row.length));
    this.$values.Rows = rows;
    this.$values.ColumnNames = rows[0] || [];
    this.$values.Columns = Array.from({length: width}, (_, i) => rows.map((row) => row[i] ?? ''));
    Web.dataChanged?.(this);
  }
  $column(name) { return this.$values.Columns.find((column) => column[0] === name)?.slice(1) || []; }
});

// ---------------------------------------------------------------------------------------
// The internet

/**
 * Fetches any address. Browsers block most websites for scripts, so the request goes through
 * the small server that serves this page.
 */
Web.fetch = async function(url, {method = 'GET', headers = [], body = null, timeout = 0} = {}) {
  const signal = timeout > 0 ? AbortSignal.timeout(timeout) : undefined;
  if (/^(data|blob):/i.test(url)) return fetch(url, {signal});
  const send = new Headers({'X-AppLab-Proxy': '1', 'X-Proxy-Url': encodeURI(decodeSafe(url)),
    'X-Proxy-Method': method});
  send.set('X-Proxy-Headers', btoa(unescape(encodeURIComponent(
      headers.map(([name, value]) => `${name}: ${String(value).replace(/[\r\n]+/g, ' ')}`).join('\n')))));
  const response = await fetch('/_proxy', {method: 'POST', headers: send, body: body ?? '', signal});
  if (response.headers.get('X-Proxy-Error')) {
    throw new Error(decodeURIComponent(response.headers.get('X-Proxy-Error')));
  }
  return response;
};
/** Leaves an address that is already encoded as it is. */
function decodeSafe(url) {
  try {
    return encodeURI(url) === url ? url : /%[0-9a-f]{2}/i.test(url)
        ? url.replace(/%([0-9a-f]{2})/gi, (all) => decodeURIComponent(all)) : url;
  } catch (e) {
    return url;
  }
}

const formPairs = (list) => list.map(([name, value]) =>
  encodeURIComponent(Web.text(name)) + '=' + encodeURIComponent(Web.text(value))).join('&');

Web.define('Web', class extends WebComponent {
  constructor(container) {
    super(container);
    this.$values.RequestHeaders = [];
  }
  Get() { this.$send('Get', 'GET'); }
  Delete() { this.$send('Delete', 'DELETE'); }
  PostText(text) { this.$send('PostText', 'POST', text); }
  PutText(text) { this.$send('PutText', 'PUT', text); }
  PatchText(text) { this.$send('PatchText', 'PATCH', text); }
  PostTextWithEncoding(text) { this.$send('PostTextWithEncoding', 'POST', text); }
  PutTextWithEncoding(text) { this.$send('PutTextWithEncoding', 'PUT', text); }
  PatchTextWithEncoding(text) { this.$send('PatchTextWithEncoding', 'PATCH', text); }
  PostFile(name) { this.$sendFile('PostFile', 'POST', name); }
  PutFile(name) { this.$sendFile('PutFile', 'PUT', name); }
  PatchFile(name) { this.$sendFile('PatchFile', 'PATCH', name); }
  async $sendFile(name, method, path) {
    const url = Web.asset(path);
    if (!url) {
      Web.error(this, name, 1104, `Unable to post or put the file "${path}" with the specified URL`);
      return;
    }
    this.$send(name, method, await (await fetch(url)).blob());
  }
  async $send(name, method, body = null) {
    const v = this.$values, url = v.Url;
    const headers = v.RequestHeaders.flatMap(([key, value]) =>
      [value].flat().map((one) => [Web.text(key), Web.text(one)]));
    try {
      const response = await Web.fetch(url, {method, headers, body, timeout: v.Timeout});
      const type = response.headers.get('Content-Type') || '';
      if (v.SaveResponse) {
        const file = v.ResponseFileName || `app_inventor_${Date.now()}`;
        Web.files.memory.set(Web.files.key(file), await blobToBase64(await response.blob()));
        this.$fire('GotFile', url, response.status, type, file);
      } else {
        const text = new TextDecoder(v.ResponseTextEncoding || 'utf-8')
            .decode(await response.arrayBuffer());
        this.$fire('GotText', url, response.status, type, text);
      }
    } catch (e) {
      if (e.name === 'TimeoutError') this.$fire('TimedOut', url);
      else Web.error(this, name, 1101, `Unable to get a response with the specified URL: ${url}`);
    }
  }
  ClearCookies() {}
  BuildRequestData(list) { return formPairs(list); }
  UriEncode(text) { return encodeURIComponent(text).replace(/%20/g, '+'); }
  UriDecode(text) { return decodeURIComponent(text.replace(/\+/g, ' ')); }
  HtmlTextDecode(text) {
    return new DOMParser().parseFromString(text, 'text/html').documentElement.textContent;
  }
  JsonObjectEncode(value) { return Web.toJson(value); }
  JsonTextDecode(text) { return this.$decode(text, false); }
  JsonTextDecodeWithDictionaries(text) { return this.$decode(text, true); }
  $decode(text, dictionaries) {
    try {
      return Web.fromJson(JSON.parse(text), dictionaries);
    } catch (e) {
      Web.error(this, 'JsonTextDecode', 1105, `Unable to decode the JSON text: ${text}`);
      return '';
    }
  }
  $xml(text, method) {
    const doc = new DOMParser().parseFromString(text, 'text/xml');
    if (!doc.querySelector('parsererror')) return doc;
    Web.error(this, method, 1105, 'Unable to decode the XML text');
    return null;
  }
  XMLTextDecode(text) {
    const doc = this.$xml(text, 'XMLTextDecode');
    // The same shape as the phone: attributes and children by name, repeated ones as a list.
    const read = (el) => {
      const pairs = {};
      const add = (name, value) => {
        pairs[name] = name in pairs ? [...(pairs[name].$many || [pairs[name]]), value] : value;
        if (Array.isArray(pairs[name])) pairs[name].$many = pairs[name];
      };
      for (const {name, value} of el.attributes) add(name, value);
      for (const child of el.children) add(child.nodeName, read(child));
      const text = el.children.length ? '' : el.textContent.trim();
      if (!Object.keys(pairs).length) return text;
      if (text) add('content', text);
      return pairs;
    };
    return doc ? Web.fromJson({[doc.documentElement.nodeName]: read(doc.documentElement)}, false) : '';
  }
  XMLTextDecodeAsDictionary(text) {
    const doc = this.$xml(text, 'XMLTextDecodeAsDictionary');
    const read = (el) => {
      const map = new Map([['$tag', el.nodeName], ['$localName', el.localName],
        ['$namespace', el.prefix || ''], ['$namespaceUri', el.namespaceURI || '']]);
      const attributes = new Map([...el.attributes].map(({name, value}) => [name, value]));
      map.set('$attributes', attributes);
      const content = [];
      for (const node of el.childNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const child = read(node);
          content.push(child);
          map.set(node.nodeName, [...(map.get(node.nodeName) || []), child]);
        } else if (node.nodeValue?.trim()) {
          content.push(node.nodeValue.trim());
        }
      }
      return map.set('$content', content);
    };
    return doc ? read(doc.documentElement) : '';
  }
});

Web.define('TinyWebDB', class extends WebComponent {
  async $ask(path, values) {
    const url = this.$values.ServiceURL.replace(/\/+$/, '') + path;
    const response = await Web.fetch(url, {method: 'POST', body: formPairs(values),
      headers: [['Content-Type', 'application/x-www-form-urlencoded']]});
    if (!response.ok) throw new Error('The server answered with ' + response.status);
    return response.json();
  }
  GetValue(tag) {
    this.$ask('/getvalue', [['tag', tag], ['fmt', 'json']]).then((answer) => {
      let value = answer[2] ?? '';
      try {
        value = Web.fromJson(JSON.parse(value), true);
      } catch (e) {
        // It was stored as plain text.
      }
      this.$fire('GotValue', tag, value);
    }).catch((e) => this.$fire('WebServiceError', e.message));
  }
  StoreValue(tag, value) {
    this.$ask('/storeavalue', [['tag', tag], ['value', Web.toJson(value)], ['fmt', 'json']])
        .then(() => this.$fire('ValueStored'))
        .catch((e) => this.$fire('WebServiceError', e.message));
  }
});

/** Reading works for sheets that anyone with the link can see. Writing needs a real phone. */
Web.define('Spreadsheet', class extends WebComponent {
  get $id() {
    const {SpreadsheetID} = this.$values;
    return /\/d\/([^/]+)/.exec(SpreadsheetID)?.[1] || SpreadsheetID;
  }
  async $read(name, sheet, range, done) {
    const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(this.$id)}/gviz/tq?`
        + `tqx=out:csv&headers=0&sheet=${encodeURIComponent(sheet)}`
        + (range ? '&range=' + encodeURIComponent(range) : '');
    try {
      const response = await Web.fetch(url);
      const type = response.headers.get('Content-Type') || '';
      if (!response.ok || !type.includes('csv')) {
        throw new Error('the sheet must be shared with anyone who has the link');
      }
      const text = await response.text();
      done(text ? Web.csvTable(text) : []);
    } catch (e) {
      this.$fire('ErrorOccurred', `${name}: ${e.message}`);
    }
  }
  $letters(column) {
    let text = '';
    for (; column > 0; column = Math.floor((column - 1) / 26)) {
      text = String.fromCharCode(65 + (column - 1) % 26) + text;
    }
    return text;
  }
  GetCellReference(row, column) { return this.$letters(column) + row; }
  GetRangeReference(row1, column1, row2, column2) {
    return this.GetCellReference(row1, column1) + ':' + this.GetCellReference(row2, column2);
  }
  ReadSheet(sheet) {
    this.$read('ReadSheet', sheet, '', (rows) => {
      this.$rows = rows;
      Web.dataChanged?.(this);
      this.$fire('GotSheetData', rows);
    });
  }
  ReadRange(sheet, range) {
    this.$read('ReadRange', sheet, range, (rows) => this.$fire('GotRangeData', rows));
  }
  ReadCell(sheet, cell) {
    this.$read('ReadCell', sheet, cell, (rows) => this.$fire('GotCellData', rows[0]?.[0] ?? ''));
  }
  ReadRow(sheet, row) {
    this.$read('ReadRow', sheet, `${row}:${row}`, (rows) => this.$fire('GotRowData', rows[0] || []));
  }
  ReadColumn(sheet, column) {
    const letters = /^\d+$/.test(column) ? this.$letters(Number(column)) : column;
    this.$read('ReadColumn', sheet, `${letters}:${letters}`,
        (rows) => this.$fire('GotColumnData', rows.map((row) => row[0] ?? '')));
  }
  $filter(name, sheet, column, matches) {
    this.$read(name, sheet, '', (rows) => {
      const found = rows.map((row, i) => [i + 1, row]).filter(([, row]) => matches(row[column - 1] ?? ''));
      this.$fire('GotFilterResult', found.map(([i]) => i), found.map(([, row]) => row));
    });
  }
  ReadWithExactFilter(sheet, column, value) {
    this.$filter('ReadWithExactFilter', sheet, column, (cell) => cell === value);
  }
  ReadWithPartialFilter(sheet, column, value) {
    this.$filter('ReadWithPartialFilter', sheet, column, (cell) => cell.includes(value));
  }
});

// ---------------------------------------------------------------------------------------
// Other apps on the phone

Web.define('ActivityStarter', class extends WebComponent {
  ResolveActivity() { return /^(https?|mailto|tel|geo):/i.test(this.$values.DataUri) ? 'browser' : ''; }
  StartActivity() {
    const {DataUri} = this.$values;
    if (/^(https?|mailto|tel):/i.test(DataUri)) {
      window.open(DataUri, '_blank', 'noopener');
      this.$fire('AfterActivity', '');
    } else if (/^geo:/i.test(DataUri)) {
      window.open('https://www.openstreetmap.org/search?query='
          + encodeURIComponent(DataUri.replace(/^geo:([^?]*)(\?q=)?/i, '$1 ').trim()), '_blank', 'noopener');
      this.$fire('AfterActivity', '');
    } else {
      Web.notice('ActivityStarter can only open web, mail and phone links in Test in Web.');
      this.$fire('ActivityError', 'No corresponding activity was found.');
    }
  }
});

Web.define('PhoneCall', class extends WebComponent {
  MakePhoneCall() { window.open('tel:' + encodeURIComponent(this.$values.PhoneNumber), '_blank', 'noopener'); }
  MakePhoneCallDirect() { this.MakePhoneCall(); }
});
Web.define('Texting', class extends WebComponent {
  SendMessage() {
    Web.dialog({title: 'Text message to ' + this.$values.PhoneNumber, cancelable: true,
      message: this.$values.Message.replace(/&/g, '&amp;').replace(/</g, '&lt;'),
      buttons: [{text: 'OK', value: true}]});
    Web.notice('No message is sent in Test in Web.');
  }
  SendMessageDirect() { this.SendMessage(); }
});

Web.define('Sharing', class extends WebComponent {
  async $share(data, text) {
    try {
      if (navigator.share && (!data.files || navigator.canShare?.(data))) {
        await navigator.share(data);
        return;
      }
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
    this.CopyToClipboard(text);
    Web.toast('Copied, so you can paste it where you want to share it.');
  }
  ShareMessage(message) { this.$share({text: message}, message); }
  ShareFile(name) { this.ShareFileWithMessage(name, ''); }
  async ShareFileWithMessage(name, message) {
    const url = Web.asset(name);
    if (!url) {
      Web.error(this, 'ShareFile', 2001, `The file ${name} could not be found`);
      return;
    }
    const blob = await (await fetch(url)).blob();
    const files = [new File([blob], name.split('/').pop(), {type: blob.type})];
    this.$share({files, text: message || undefined}, message || name);
  }
  CopyToClipboard(text) {
    navigator.clipboard?.writeText(text).catch(() => Web.toast('The browser did not allow copying.'));
  }
});

/** Translation services need the app's own key, which the phone app gets from MIT. */
for (const type of ['Translator', 'YandexTranslate']) {
  Web.define(type, class extends WebComponent {
    RequestTranslation() {
      Web.notice(type + ' does not work in Test in Web, because its service needs a key.');
      setTimeout(() => this.$fire('GotTranslation', '503', ''), 0);
    }
  });
}

// ---------------------------------------------------------------------------------------
// Data science

const numbers = (list) => list.map(Number);
const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;

/** Straight line of best fit: y = slope x + start. */
function fitLine(xs, ys) {
  const mx = mean(xs), my = mean(ys);
  const sxx = xs.reduce((sum, x) => sum + (x - mx) ** 2, 0);
  const syy = ys.reduce((sum, y) => sum + (y - my) ** 2, 0);
  const sxy = xs.reduce((sum, x, i) => sum + (x - mx) * (ys[i] - my), 0);
  const slope = sxx ? sxy / sxx : 0;
  return {slope, start: my - slope * mx, correlation: sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0};
}

Web.define('Regression', class extends WebComponent {
  CalculateLineOfBestFitValue(xList, yList, value) {
    const xs = numbers(xList), ys = numbers(yList);
    if (!xs.length || xs.length !== ys.length || [...xs, ...ys].some(Number.isNaN)) {
      throw new Error('The two lists must have the same number of numbers.');
    }
    const {slope, start, correlation} = fitLine(xs, ys);
    const results = new Map([['slope', slope], ['Yintercept', start],
      ['correlation coefficient', correlation],
      ['predictions', xs.map((x) => slope * x + start)]]);
    const key = {slope: 'slope', yintercept: 'Yintercept',
      correlationcoefficient: 'correlation coefficient', corrcoef: 'correlation coefficient',
      predictions: 'predictions'}[value.toLowerCase().replace(/[^a-z]/g, '')];
    return key ? results.get(key) : results;
  }
});

Web.define('AnomalyDetection', class extends WebComponent {
  /** Values further from the mean than threshold standard deviations, as [position, value]. */
  DetectAnomalies(list, threshold) {
    const data = numbers(list), middle = mean(data);
    const spread = Math.sqrt(data.reduce((sum, x) => sum + (x - middle) ** 2, 0) / data.length);
    return data.map((x, i) => [i + 1, x]).filter(([, x]) => Math.abs((x - middle) / spread) > threshold);
  }
  DetectAnomaliesInChartData(chartData, threshold) {
    const entries = chartData.GetAllEntries().map(numbers);
    return this.DetectAnomalies(entries.map(([, y]) => y), threshold).map(([i]) => entries[i - 1]);
  }
  CleanData(anomaly, xList, yList) {
    const at = Number(anomaly[0]) - 1;
    if (xList.length !== yList.length) throw new Error('The two lists must have the same length.');
    return xList.map((x, i) => [Number(x), Number(yList[i])]).filter((pair, i) => i !== at);
  }
});

/** Uses a model that was trained in AI Studio. The engine is in lib/aimodel. */
Web.define('TrainedModel', class extends WebComponent {
  $changed(name, file) {
    if (name !== 'Model') return;
    this.$values.ModelType = '';
    this.$values.ClassNames = [];
    const model = this.$model = file ? this.$load(file) : null;
    if (!model) return;
    model.then(({mode, labels}) => {
      if (model !== this.$model) return;  // Another model was chosen in the meantime.
      this.$values.ModelType = mode;
      this.$values.ClassNames = labels;
      this.$fire('ModelReady');
    }, (e) => {
      if (model === this.$model) this.$fail('Model', e);
    });
  }
  async $load(file) {
    // The first model can load before the screen is complete.
    while (!this.$ready) await new Promise((done) => setTimeout(done, 20));
    const engine = await aiModelEngine();
    return engine.open(await readAsset(file), async (name) => {
      const response = await fetch(`aimodel/${name}`);
      if (!response.ok) throw new Error('A part of AppLab is missing: ' + name);
      return response.arrayBuffer();
    });
  }
  ClassifyPicture(picture) { this.$classify('ClassifyPicture', picture, false); }
  ClassifySound(sound) { this.$classify('ClassifySound', sound, true); }
  async $classify(method, file, sound) {
    try {
      if (!this.$model) throw new Error('Choose a model in the Model property first.');
      const [model, bytes] = await Promise.all([this.$model, readAsset(file)]);
      const engine = await aiModelEngine();
      engine.checkInput(model, sound);
      const scores = engine.percentages(await model.classify(new Blob([bytes])));
      const best = scores.indexOf(Math.max(...scores));
      this.$fire('GotClassification', file, model.labels[best], scores[best],
          new Map(model.labels.map((label, i) => [label, scores[i]])));
    } catch (e) {
      this.$fail(method, e);
    }
  }
  $fail(method, error) {
    if (Web.components.has(this)) Web.error(this, method, 4701, error.message);
  }
});

let aiModelScript;
/** Loads the engine when the first model needs it, because it is large. */
function aiModelEngine() {
  return aiModelScript ??= new Promise((done, fail) => {
    const script = document.createElement('script');
    script.src = 'aimodel/aimodel.js';
    script.onload = () => done(window.AIModel);
    script.onerror = () => {
      aiModelScript = undefined;
      fail(new Error('A part of AppLab is missing: aimodel.js'));
    };
    document.head.append(script);
  });
}

async function readAsset(name) {
  const url = Web.asset(name);
  const response = url && await fetch(url).catch(() => null);
  if (!response?.ok) throw new Error('The file could not be found.');
  return response.arrayBuffer();
}
