// Copyright 2026 Supertech
// Released under the Apache License, Version 2.0
// http://www.apache.org/licenses/LICENSE-2.0

/**
 * Components for "Test in Web", written in JavaScript.
 *
 * The compiled emulator (dist/webemu) supplies the screen. This library supplies the
 * components that are put on it. The block runtime reads and writes component properties and
 * calls methods by name, so a component is a class with those names on it.
 *
 * component-info.js lists every property, method and default value from the real components.
 * Whatever a class here does not define itself is filled in from that list: properties store
 * their value, and methods say that they need a real phone.
 */
'use strict';

const Web = {
  classes: {},          // Component type -> class
  components: new Set(), // Everything on the current screen
  info: window.COMPONENT_INFO || {},
};

const AUTOMATIC = -1;
const FILL = -2;
const PERCENT = -1000;
const COLOR_DEFAULT = 0;

// ---------------------------------------------------------------------------------------
// Values

/** A moment in time. Blocks pass it around without looking inside. */
class Instant {
  constructor(ms) { this.ms = ms; }
  get date() { return new Date(this.ms); }
  toString() { return this.date.toString(); }
}

Web.color = function(argb, fallback = '') {
  argb = Number(argb);
  if (argb === COLOR_DEFAULT || Number.isNaN(argb)) return fallback;
  const n = argb >>> 0;
  return `rgba(${n >>> 16 & 255}, ${n >>> 8 & 255}, ${n & 255}, ${(n >>> 24) / 255})`;
};

Web.argb = (r, g, b, a = 255) => (a << 24 | r << 16 | g << 8 | b) | 0;

/** Returns a URL the browser can load for a media file name, or '' if there is none. */
Web.asset = function(name) {
  name = String(name ?? '').trim();
  if (!name) return '';
  if (/^(data|blob|https?):/i.test(name)) return name;
  const short = name.replace(/^file:\/\/\/(android_asset\/)?/, '').replace(/^\/\//, '');
  const file = Web.files.read(short) ?? Web.files.read(name);
  if (file !== undefined) {
    return file.startsWith('data:') ? file
        : 'data:text/plain;charset=utf-8,' + encodeURIComponent(file);
  }
  return AssetFetcher.loadedAssets[short] || AssetFetcher.loadedAssets[decodeURI(short)] || '';
};

Web.dataUrlToText = function(url) {
  const [head, body] = [url.slice(0, url.indexOf(',')), url.slice(url.indexOf(',') + 1)];
  if (!/;base64$/i.test(head)) return decodeURIComponent(body);
  return new TextDecoder().decode(Uint8Array.from(atob(body), (c) => c.charCodeAt(0)));
};

/** Files written by the app. They are kept in this browser. */
Web.files = {
  prefix: 'supertech.file.',
  memory: new Map(),
  key: (name) => String(name).replace(/^\/+/, ''),
  read(name) {
    const key = this.key(name);
    return this.memory.has(key) ? this.memory.get(key)
        : localStorage.getItem(this.prefix + key) ?? undefined;
  },
  write(name, content) {
    const key = this.key(name);
    this.memory.set(key, content);
    try {
      localStorage.setItem(this.prefix + key, content);
    } catch (e) {
      localStorage.removeItem(this.prefix + key);  // Too big to keep: only until it is closed.
    }
  },
  remove(name) {
    const key = this.key(name);
    this.memory.delete(key);
    localStorage.removeItem(this.prefix + key);
  },
  names() {
    const names = new Set(this.memory.keys());
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(this.prefix)) names.add(key.slice(this.prefix.length));
    }
    return [...names].sort();
  },
};

/** Saves lists and dictionaries as text. A dictionary is a Map. */
Web.pack = (value) => JSON.stringify(value, (key, v) => v instanceof Map
    ? {'$map': [...v]} : v instanceof Instant ? {'$instant': v.ms} : v);
Web.unpack = (text) => JSON.parse(text, (key, v) => v && v.$map ? new Map(v.$map)
    : v && v.$instant !== undefined ? new Instant(v.$instant) : v);

/** Turns parsed JSON into block values. Without dictionaries, objects become lists of pairs. */
Web.fromJson = function(value, dictionaries) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return value.map((v) => Web.fromJson(v, dictionaries));
  if (typeof value !== 'object') return value;
  const pairs = Object.entries(value).map(([k, v]) => [k, Web.fromJson(v, dictionaries)]);
  return dictionaries ? new Map(pairs)
      : pairs.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
};
Web.toJson = (value) => JSON.stringify(value, (key, v) => v instanceof Map
    ? Object.fromEntries(v) : v);

Web.text = function(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'number') return yailNumberToString(value);
  return typeof value === 'object' && !(value instanceof Instant) ? Web.toJson(value)
      : String(value);
};

/** Splits "a,b,c" as the designer does. */
Web.csvRow = function(text) {
  if (!text) return [];
  const cells = [];
  let cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += c; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { cells.push(cell.trim()); cell = ''; }
    else cell += c;
  }
  return [...cells, cell.trim()];
};
Web.csvTable = (text) => text.replace(/\r\n?/g, '\n').replace(/\n$/, '').split('\n')
    .map(Web.csvRow);

// ---------------------------------------------------------------------------------------
// Page helpers

Web.make = function(tag, className = '', props = {}) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  return Object.assign(el, props);
};

/** The area of the phone below the status bar. */
Web.phone = () => document.querySelector('.phone-app');
/** The layout that the screen puts its components in. */
Web.root = () => document.querySelector('#activity .ContentView .LinearLayout');

Web.toast = function(message, {ms = 3500, background = '', color = ''} = {}) {
  const box = Web.make('div', 'web-toast', {textContent: message});
  box.style.background = background;
  box.style.color = color;
  box.setAttribute('role', 'status');
  document.querySelectorAll('.web-toast').forEach((old) => old.remove());
  Web.phone().append(box);
  setTimeout(() => box.remove(), ms);
};

const noticesShown = new Set();
/** Tells the person once that something works differently from a real phone. */
Web.notice = function(message) {
  console.warn(message);
  if (!noticesShown.has(message)) {
    noticesShown.add(message);
    Web.toast(message);
  }
};

/**
 * Opens a dialog on the phone. Buttons are {text, value}. Calls done with the value of the
 * button, or with null if it was canceled, and returns a function that closes it.
 */
Web.dialog = function({title = '', message = '', body = null, buttons = [], cancelable = false,
  wide = false, done = () => {}}) {
  const cover = Web.make('div', 'web-dialog-cover');
  const box = Web.make('div', 'web-dialog' + (wide ? ' wide' : ''));
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  let open = true;
  const close = (value, tell = true) => {
    if (!open) return;
    open = false;
    cover.remove();
    if (tell) done(value);
  };
  if (title) {
    const heading = Web.make('h2');
    heading.innerHTML = Web.cleanHtml(title);
    box.append(heading);
  }
  if (message) {
    const text = Web.make('div', 'web-dialog-text');
    text.innerHTML = Web.cleanHtml(message);
    box.append(text);
  }
  if (body) box.append(body);
  if (buttons.length) {
    const row = Web.make('div', 'web-dialog-buttons');
    for (const {text, value} of buttons) {
      row.append(Web.make('button', '', {textContent: text, onclick: () => close(value)}));
    }
    box.append(row);
  }
  if (cancelable) {
    cover.onclick = (e) => { if (e.target === cover) close(null); };
    cover.onkeydown = (e) => { if (e.key === 'Escape') close(null); };
  }
  cover.append(box);
  Web.phone().append(cover);
  (box.querySelector('input, select, button') || box).focus();
  return (tell = false) => close(null, tell);
};

/** Keeps simple formatting tags and drops everything that could run code. */
Web.cleanHtml = function(html) {
  const doc = new DOMParser().parseFromString(String(html).replace(/\n/g, '<br>'), 'text/html');
  doc.querySelectorAll('script, style, iframe, object, embed, link, meta, base, form')
      .forEach((el) => el.remove());
  for (const el of doc.querySelectorAll('*')) {
    for (const {name, value} of [...el.attributes]) {
      if (/^on/i.test(name) || /^\s*(javascript|vbscript|data:text)/i.test(value)) {
        el.removeAttribute(name);
      }
    }
    if (el.tagName === 'A') {
      el.target = '_blank';
      el.rel = 'noopener';
    }
  }
  return doc.body.innerHTML;
};

/** Opens the browser's file chooser. Calls done with a File, or null. */
Web.chooseFile = function(accept, done, capture = '') {
  const input = Web.make('input', '', {type: 'file', accept});
  if (capture) input.setAttribute('capture', capture);
  input.onchange = () => done(input.files[0] || null);
  input.oncancel = () => done(null);
  input.click();
};

// ---------------------------------------------------------------------------------------
// Events

Web.form = () => getReplForm();
Web.formName = function() {
  const form = Web.form();
  return Object.keys(form.environment)
      .find((name) => _scm2host(form.environment[name]) === form) || 'Screen1';
};

Web.nameOf = function(component) {
  const environment = Web.form()?.environment || {};
  if (component.$name && _scm2host(environment[component.$name]) === component) {
    return component.$name;
  }
  for (const name of Object.keys(environment)) {
    if (!name.includes('$') && _scm2host(environment[name]) === component) {
      component.$name = name;
      return name;
    }
  }
  return null;
};

Web.hasHandler = function(component, event) {
  const name = Web.nameOf(component);
  const environment = Web.form().environment;
  return name !== null && (typeof environment[name + '$' + event] === 'function'
      || typeof environment[`any$${component.$type}$${event}`] === 'function');
};

/** Reports a problem the way the phone does: to the Screen's ErrorOccurred event, or on screen. */
Web.error = function(component, functionName, number, message) {
  const environment = Web.form().environment;
  const handler = environment[Web.formName() + '$ErrorOccurred'];
  if (typeof handler === 'function') {
    handler(component, functionName, number, message);
  } else {
    Web.toast(`Error ${number}: ${message}`);
  }
};

// ---------------------------------------------------------------------------------------
// Base classes

class WebComponent {
  constructor(container) {
    this.$container = container instanceof WebComponent ? container : null;
    this.$children = [];
    this.$cleanup = [];
    this.$ready = false;
    this.$values = {};
    for (const [name, [value]] of Object.entries(this.$info.properties)) {
      this.$values[name] = value;
    }
    Web.components.add(this);
  }

  get $type() { return this.constructor.$type; }
  get $info() { return Web.info[this.constructor.$type]; }

  /** Called after a property that this class does not define itself was set. */
  $changed(name, value) {}
  /** Called when all components have been created and their designer properties set. */
  $start() {}

  $fire(event, ...args) {
    if (!this.$ready || !Web.components.has(this)) return false;
    const name = Web.nameOf(this);
    if (name === null) return false;
    const environment = Web.form().environment;
    const own = environment[name + '$' + event];
    const any = environment[`any$${this.$type}$${event}`];
    const handled = typeof own === 'function';
    if (handled) own(...args);
    if (typeof any === 'function') any(this, handled, ...args);
    return handled || typeof any === 'function';
  }

  /** Runs action until the component goes away. */
  $every(ms, action) {
    const timer = setInterval(action, ms);
    const stop = () => clearInterval(timer);
    this.$cleanup.push(stop);
    return stop;
  }
  $listen(target, type, action, options) {
    target.addEventListener(type, action, options);
    this.$cleanup.push(() => target.removeEventListener(type, action, options));
  }
  $dispose() {
    for (const action of this.$cleanup.splice(0)) action();
  }
}

/** A component that can be seen. $el is its element. */
class VisibleWebComponent extends WebComponent {
  constructor(container, el) {
    super(container);
    this.$el = el;
    el.classList.add('web-component');
    this.$size = {Width: AUTOMATIC, Height: AUTOMATIC};
    if (this.$container) {
      this.$container.$children.push(this);
      this.$container.$addChild(this);
    } else {
      Web.root().append(el);
    }
    this.$applySize();
  }

  get $vertical() { return this.$container ? this.$container.$isVertical : true; }

  get Width() { return Math.round(this.$el.offsetWidth); }
  set Width(value) { this.$setSize('Width', value); }
  get Height() { return Math.round(this.$el.offsetHeight); }
  set Height(value) { this.$setSize('Height', value); }
  set WidthPercent(value) { this.$setSize('Width', PERCENT - value); }
  set HeightPercent(value) { this.$setSize('Height', PERCENT - value); }

  $setSize(which, value) {
    value = Number(value);
    if (Number.isNaN(value)) return;
    this.$size[which] = value;
    this.$applySize();
    this.$resized();
  }
  $resized() {}

  $applySize() {
    const style = this.$el.style;
    const phone = Web.phone();
    const screen = {Width: phone.clientWidth, Height: Web.root().clientHeight || phone.clientHeight};
    style.flex = '0 0 auto';
    style.alignSelf = '';
    for (const which of ['Width', 'Height']) {
      const value = this.$size[which];
      const css = which.toLowerCase();
      const along = (which === 'Height') === this.$vertical;  // Is this the parent's direction?
      if (value <= PERCENT) {
        style[css] = (PERCENT - value) * screen[which] / 100 + 'px';
      } else if (value === FILL) {
        const parentAutomatic = this.$container && this.$container.$size
            && this.$container.$size[which] === AUTOMATIC;
        if (parentAutomatic && along) {
          style[css] = '';
        } else if (along && !(this.$container && this.$container.$scrolls)) {
          style.flex = '1 1 0';
          style[css] = '';
          style['min-' + css] = '0';
        } else {
          style.alignSelf = along ? '' : 'stretch';
          style[css] = along ? '100%' : 'auto';
        }
      } else {
        style[css] = value >= 0 ? value + 'px' : '';
      }
    }
  }

  get Visible() { return this.$values.Visible; }
  set Visible(value) {
    this.$values.Visible = value;
    this.$el.classList.toggle('web-gone', !value);
    this.$resized();
  }

  get Left() { return this.$values.Left; }
  set Left(value) {
    this.$values.Left = value;
    this.$container?.$placeChild?.(this);
  }
  get Top() { return this.$values.Top; }
  set Top(value) {
    this.$values.Top = value;
    this.$container?.$placeChild?.(this);
  }
  get Row() { return this.$values.Row; }
  set Row(value) {
    this.$values.Row = value;
    this.$container?.$placeChild?.(this);
  }
  get Column() { return this.$values.Column; }
  set Column(value) {
    this.$values.Column = value;
    this.$container?.$placeChild?.(this);
  }
}

const FONTS = {0: '', 1: 'Roboto, sans-serif', 2: '"Noto Serif", Georgia, serif',
  3: '"Droid Sans Mono", Consolas, monospace'};

/** Applies the font, color and alignment properties that many components share. */
Web.styleText = function(component, el, {background = '', color = ''} = {}) {
  const v = component.$values;
  const s = el.style;
  s.fontSize = (Number(v.FontSize) || 14) + 'px';
  s.fontWeight = v.FontBold ? 'bold' : '';
  s.fontStyle = v.FontItalic ? 'italic' : '';
  s.fontFamily = Web.font(v.FontTypeface);
  s.color = Web.color(v.TextColor, color);
  if ('TextAlignment' in v) s.textAlign = ['left', 'center', 'right'][v.TextAlignment] || '';
  const image = 'Image' in v ? Web.asset(v.Image) : '';
  s.background = image ? `center / 100% 100% no-repeat url("${image}")`
      : Web.color(v.BackgroundColor, background);
};

const loadedFonts = new Map();
Web.font = function(value) {
  if (value in FONTS) return FONTS[value];
  const url = Web.asset(value);
  if (!url) return '';
  if (!loadedFonts.has(url)) {
    const name = 'web-font-' + loadedFonts.size;
    loadedFonts.set(url, name);
    new FontFace(name, `url("${url}")`).load().then((f) => document.fonts.add(f), () => {});
  }
  return loadedFonts.get(url);
};

// ---------------------------------------------------------------------------------------
// Registering components

const RESULTS = {number: 0, text: '', boolean: false, list: [], component: null};

/** Adds a component type. Anything the class leaves out is filled in from component-info.js. */
Web.define = function(type, componentClass) {
  const info = Web.info[type];
  if (!info) return;
  componentClass.$type = type;
  const proto = componentClass.prototype;
  for (const [name, [, propertyType]] of Object.entries(info.properties)) {
    if (name in proto) continue;
    Object.defineProperty(proto, name, {
      configurable: true,
      enumerable: true,
      get() { return this.$values[name]; },
      set(value) {
        this.$values[name] = propertyType === 'number' && typeof value === 'string'
            && value.trim() !== '' && !Number.isNaN(Number(value)) ? Number(value) : value;
        this.$changed(name, this.$values[name]);
      },
    });
  }
  // A class may define only the reading or only the writing half of a property.
  for (const name of Object.keys(info.properties)) {
    let get, set;
    for (let at = proto; at && at !== Object.prototype; at = Object.getPrototypeOf(at)) {
      const found = Object.getOwnPropertyDescriptor(at, name);
      get = get || found?.get;
      set = set || found?.set;
    }
    Object.defineProperty(proto, name, {
      configurable: true,
      enumerable: true,
      get: get || function() { return this.$values[name]; },
      set: set || function(value) { this.$values[name] = value; },
    });
  }
  for (const [name, result] of Object.entries(info.methods)) {
    if (name in proto) continue;
    proto[name] = function() {
      Web.notice(`${type}.${name} needs a real phone. It does nothing in Test in Web.`);
      return result === 'dictionary' ? new Map() : Array.isArray(RESULTS[result]) ? []
          : RESULTS[result];
    };
  }
  Web.classes[type] = componentClass;
};

/** The screens that were opened with "open another screen". */
Web.screens = {stack: [], startValue: '', closed: null};

/** Called by the block runtime for what it cannot do itself. */
class Bridge {
  dictPairs(value) { return value instanceof Map ? [...value] : false; }
  makeDict(keys, values) { return new Map(keys.map((key, i) => [key, values[i]])); }
  same(a, b) { return a === b; }

  openScreen(name, value) {
    Web.screens.stack.push({name: Web.formName(), startValue: Web.screens.startValue});
    Web.screens.startValue = value;
    Web.tellEditor({status: 'OK', type: 'pushScreen', screen: name});
  }
  closeScreen(result) {
    const previous = Web.screens.stack.pop();
    if (!previous) {
      Web.toast('This is the first screen, so there is nothing to go back to.');
      return;
    }
    Web.screens.startValue = previous.startValue;
    Web.screens.closed = {name: Web.formName(), result};
    Web.tellEditor({status: 'OK', type: 'popScreen'});
  }
  startValue() { return Web.screens.startValue; }
  startText() { return Web.text(Web.screens.startValue); }
  closeApplication() {
    Web.clear();
    Web.root().replaceChildren(Web.make('p', 'web-closed', {textContent: 'The app was closed.'}));
  }
}

Web.tellEditor = (message) => window.opener?.postMessage(message, EDITOR_ORIGIN);

Web.clear = function() {
  for (const component of Web.components) component.$dispose();
  Web.components.clear();
  document.querySelectorAll('.web-dialog-cover, .web-toast').forEach((el) => el.remove());
};

/** Connects this library to the compiled emulator. Runs once, before the first screen. */
Web.install = function() {
  const RUNTIME = 'com.google.appinventor.components.runtime.';
  const factory = appinventor.ComponentFactory;
  const original = {typeName: factory.typeName, isSupported: factory.isSupported,
    create: factory.create};
  const short = (type) => type.startsWith(RUNTIME) ? type.slice(RUNTIME.length) : type;

  // Component types without a class of their own still get their properties.
  for (const [type, info] of Object.entries(Web.info)) {
    if (Web.classes[type] || type === 'Form' || original.isSupported(type)) continue;
    Web.define(type, info.visible ? class extends VisibleWebComponent {
      constructor(container) {
        super(container, Web.make('div', 'web-placeholder', {textContent: type}));
      }
    } : class extends WebComponent {});
    Web.classes[type].$standIn = true;
  }

  factory.isSupported = (type) => short(type) in Web.classes || original.isSupported(type);
  factory.typeName = (c) => c instanceof WebComponent ? c.$type : original.typeName(c);
  factory.create = function(container, type) {
    if (type === '$Bridge') return new Bridge();
    const componentClass = Web.classes[short(type)];
    if (componentClass) return new componentClass(container);
    return original.create(container instanceof WebComponent ? Web.form() : container, type);
  };

  // The screen class is published only when the script that is running now has finished.
  queueMicrotask(Web.installScreen);
};

/** Makes the compiled screen look after the components of this library. */
Web.installScreen = function() {
  const wrap = (name, make) => {
    let proto = appinventor.Screen1.prototype;
    while (proto && !Object.prototype.hasOwnProperty.call(proto, name)) {
      proto = Object.getPrototypeOf(proto);
    }
    const old = proto[name];
    proto[name] = function(...args) { return make.call(this, old, args); };
  };
  wrap('clear', function(old, args) {
    Web.clear();
    const result = old.apply(this, args);
    Web.root()?.replaceChildren();
    return result;
  });
  wrap('callInitialize', function(old, args) {
    const component = args[0];
    if (component instanceof WebComponent) {
      component.$ready = true;
      component.$start();
      setTimeout(() => component.$fire('Initialize'), 0);
      return undefined;
    }
    const result = old.apply(this, args);
    const {closed} = Web.screens;
    if (component === this && closed) {
      Web.screens.closed = null;
      setTimeout(() => {
        const handler = this.environment[Web.formName() + '$OtherScreenClosed'];
        if (typeof handler === 'function') handler(closed.name, closed.result);
      }, 300);
    }
    return result;
  });

  // Percent sizes follow the phone when the window changes.
  window.addEventListener('resize', () => {
    for (const component of Web.components) {
      if (component instanceof VisibleWebComponent) {
        component.$applySize();
        component.$resized();
      }
    }
  });
};
