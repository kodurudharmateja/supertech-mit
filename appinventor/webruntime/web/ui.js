// Copyright 2026 Supertech
// Released under the Apache License, Version 2.0
// http://www.apache.org/licenses/LICENSE-2.0

/** User interface and layout components. See core.js. */
'use strict';

// ---------------------------------------------------------------------------------------
// Buttons, and the pickers that look like buttons

class ButtonComponent extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('button', 'web-button plain', {type: 'button'}));
    const el = this.$el;
    let timer = 0, long = false;
    el.addEventListener('pointerdown', () => {
      long = false;
      this.$fire('TouchDown');
      timer = setTimeout(() => {
        long = Web.hasHandler(this, 'LongClick');
        if (long) this.$fire('LongClick');
      }, 500);
    });
    for (const type of ['pointerup', 'pointercancel', 'pointerleave']) {
      el.addEventListener(type, () => clearTimeout(timer));
    }
    el.addEventListener('pointerup', () => this.$fire('TouchUp'));
    el.addEventListener('click', () => { if (!long) this.$click(); });
    el.addEventListener('focus', () => this.$fire('GotFocus'));
    el.addEventListener('blur', () => this.$fire('LostFocus'));
    this.$style();
  }
  $click() { this.$fire('Click'); }
  $changed() { this.$style(); }
  $style() {
    const v = this.$values, el = this.$el;
    el.textContent = v.Text || '';
    Web.styleText(this, el, {background: '#d6d7d7', color: '#000'});
    el.disabled = !v.Enabled;
    el.style.borderRadius = {1: '10px', 2: '0', 3: '50%'}[v.Shape] || '';
    el.classList.toggle('plain', !v.Shape && !v.Image && !Number(v.BackgroundColor));
    el.classList.toggle('feedback', !!v.ShowFeedback);
  }
}
Web.define('Button', ButtonComponent);

class PickerComponent extends ButtonComponent {
  $click() { this.Open(); }
  Open() {
    this.$fire('BeforePicking');
    // Lets the blocks in BeforePicking set the choices first.
    setTimeout(() => this.$open(), 60);
  }
}

class ListPickerComponent extends PickerComponent {
  constructor(container) {
    super(container);
    this.$values.Elements = [];
    this.$values.SelectionIndex = 0;
  }
  set Elements(list) {
    this.$values.Elements = list.map(Web.text);
    this.$values.SelectionIndex = 0;
    this.$values.Selection = '';
  }
  set ElementsFromString(text) { this.Elements = Web.csvRow(text); }
  set Selection(value) {
    this.$values.Selection = Web.text(value);
    this.$values.SelectionIndex = this.$values.Elements.indexOf(this.$values.Selection) + 1;
  }
  set SelectionIndex(index) {
    const {Elements} = this.$values;
    const valid = index >= 1 && index <= Elements.length;
    this.$values.SelectionIndex = valid ? index : 0;
    this.$values.Selection = valid ? Elements[index - 1] : '';
  }
  $open() {
    const v = this.$values;
    const body = Web.make('div', 'web-dialog-list');
    body.style.background = Web.color(v.ItemBackgroundColor, '#000');
    body.style.color = Web.color(v.ItemTextColor, '#fff');
    let close = null;
    const draw = (filter) => {
      body.replaceChildren(...v.Elements.map((text, i) => {
        const row = Web.make('div', 'web-item', {textContent: text, tabIndex: 0});
        row.hidden = !text.toLowerCase().includes(filter);
        if (row.hidden) row.style.display = 'none';
        row.onclick = () => {
          close();
          this.SelectionIndex = i + 1;
          this.$fire('AfterPicking');
        };
        row.onkeydown = (e) => { if (e.key === 'Enter') row.click(); };
        return row;
      }));
    };
    draw('');
    const wrap = Web.make('div', 'web-list');
    if (v.ShowFilterBar) {
      wrap.append(Web.make('input', '', {type: 'search', placeholder: 'Search list...',
        oninput: (e) => draw(e.target.value.toLowerCase())}));
    }
    wrap.append(body);
    close = Web.dialog({title: v.Title, body: wrap, cancelable: true, wide: true,
      buttons: [{text: 'Cancel', value: null}]});
  }
}
Web.define('ListPicker', ListPickerComponent);

class ImagePickerComponent extends PickerComponent {
  $open() {
    Web.chooseFile('image/*', async (file) => {
      if (!file) return;
      this.$values.Selection = await blobToBase64(file);
      this.$fire('AfterPicking');
    });
  }
}
Web.define('ImagePicker', ImagePickerComponent);

class FilePickerComponent extends PickerComponent {
  $open() {
    Web.chooseFile(this.$values.MimeType === '*/*' ? '' : this.$values.MimeType, async (file) => {
      if (!file) return;
      Web.files.memory.set(file.name, await blobToBase64(file));
      this.$values.Selection = file.name;
      this.$fire('AfterPicking');
    });
  }
}
Web.define('FilePicker', FilePickerComponent);

/** Browsers cannot read the contacts of a phone, so the person types one in. */
class ContactPickerComponent extends PickerComponent {
  $open() {
    const body = Web.make('div');
    const inputs = ['Name', 'Phone number', 'Email'].map((placeholder) => Web.make('input', '',
        {placeholder, ariaLabel: placeholder}));
    body.append(...inputs);
    Web.dialog({title: 'Example contact', body, cancelable: true,
      message: 'A browser cannot open your contacts. Enter one to test with.',
      buttons: [{text: 'Cancel', value: null}, {text: 'OK', value: true}],
      done: (ok) => {
        if (!ok) return;
        const [name, phone, email] = inputs.map((input) => input.value);
        Object.assign(this.$values, {ContactName: name, PhoneNumber: phone, EmailAddress: email,
          PhoneNumberList: phone ? [phone] : [], EmailAddressList: email ? [email] : []});
        this.$fire('AfterPicking');
      }});
  }
}
Web.define('ContactPicker', ContactPickerComponent);
Web.define('PhoneNumberPicker', class extends ContactPickerComponent {});

const two = (n) => String(n).padStart(2, '0');

class DatePickerComponent extends ButtonComponent {
  constructor(container) {
    super(container);
    this.$date = new Date();
    this.$date.setHours(0, 0, 0, 0);
    this.$shown = null;
  }
  get Year() { return this.$date.getFullYear(); }
  get Month() { return this.$date.getMonth() + 1; }
  get MonthInText() { return this.$date.toLocaleString([], {month: 'long'}); }
  get Day() { return this.$date.getDate(); }
  get Instant() { return new Instant(this.$date.getTime()); }
  SetDateToDisplay(year, month, day) {
    const date = new Date(year, month - 1, day);
    date.setFullYear(year);
    if (date.getMonth() !== month - 1 || date.getDate() !== day) {
      Web.error(this, 'SetDateToDisplay', 2401, 'An invalid date was passed to the DatePicker.');
      return;
    }
    this.$shown = date;
  }
  SetDateToDisplayFromInstant(instant) { this.$shown = new Date(instant.ms); }
  $click() { this.LaunchPicker(); }
  LaunchPicker() {
    const shown = this.$shown || this.$date;
    this.$shown = null;
    const input = Web.make('input', '', {type: 'date', ariaLabel: 'Date'});
    input.value = `${String(shown.getFullYear()).padStart(4, '0')}-${two(shown.getMonth() + 1)}-`
        + two(shown.getDate());
    Web.dialog({title: 'Pick a date', body: input, cancelable: true,
      buttons: [{text: 'Cancel', value: null}, {text: 'OK', value: true}],
      done: (ok) => {
        if (!ok || !input.value) return;
        const [year, month, day] = input.value.split('-').map(Number);
        this.$date = new Date(year, month - 1, day);
        this.$fire('AfterDateSet');
      }});
  }
}
Web.define('DatePicker', DatePickerComponent);

class TimePickerComponent extends ButtonComponent {
  constructor(container) {
    super(container);
    this.$date = new Date();
    this.$shown = null;
  }
  get Hour() { return this.$date.getHours(); }
  get Minute() { return this.$date.getMinutes(); }
  get Instant() { return new Instant(this.$date.getTime()); }
  SetTimeToDisplay(hour, minute) {
    if (!(hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59)) {
      Web.error(this, 'SetTimeToDisplay', 2301, 'The hour must be 0 to 23 and the minute 0 to 59.');
      return;
    }
    this.$shown = [hour, minute];
  }
  SetTimeToDisplayFromInstant(instant) {
    this.$shown = [instant.date.getHours(), instant.date.getMinutes()];
  }
  $click() { this.LaunchPicker(); }
  LaunchPicker() {
    const [hour, minute] = this.$shown || [this.Hour, this.Minute];
    this.$shown = null;
    const input = Web.make('input', '', {type: 'time', value: `${two(hour)}:${two(minute)}`,
      ariaLabel: 'Time'});
    Web.dialog({title: 'Pick a time', body: input, cancelable: true,
      buttons: [{text: 'Cancel', value: null}, {text: 'OK', value: true}],
      done: (ok) => {
        if (!ok || !input.value) return;
        const [h, m] = input.value.split(':').map(Number);
        this.$date = new Date();
        this.$date.setHours(h, m, 0, 0);
        this.$fire('AfterTimeSet');
      }});
  }
}
Web.define('TimePicker', TimePickerComponent);

// ---------------------------------------------------------------------------------------
// Text

class LabelComponent extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('div', 'web-label'));
    this.$changed();
  }
  get HTMLContent() { return this.$values.HTMLFormat ? this.$el.innerHTML : this.$values.Text; }
  $changed() {
    const v = this.$values;
    if (v.HTMLFormat) this.$el.innerHTML = Web.cleanHtml(v.Text);
    else this.$el.textContent = v.Text;
    this.$el.classList.toggle('margins', !!v.HasMargins);
    Web.styleText(this, this.$el, {color: '#000'});
  }
}
Web.define('Label', LabelComponent);

class TextBoxComponent extends VisibleWebComponent {
  constructor(container, el = Web.make('input', '', {type: 'text'})) {
    super(container, Web.make('div', 'web-text-box'));
    this.$setInput(el);
    this.$changed();
  }
  $setInput(input) {
    const old = this.$input;
    input.className = 'web-text';
    input.style.width = '100%';
    input.style.height = '100%';
    input.style.boxSizing = 'border-box';
    if (old) input.value = old.value;
    this.$input = input;
    this.$el.replaceChildren(input);
    this.$applySize();
    input.oninput = () => {
      if (this.$values.NumbersOnly) {
        const clean = input.value.replace(/[^0-9.\-]/g, '');
        if (clean !== input.value) input.value = clean;
      }
      this.$fire('TextChanged');
    };
    input.onfocus = () => this.$fire('GotFocus');
    input.onblur = () => this.$fire('LostFocus');
  }
  $applySize() {
    super.$applySize();
    if (this.$size.Width === AUTOMATIC) this.$el.style.width = '160px';
  }
  get Text() { return this.$input.value; }
  set Text(value) {
    value = Web.text(value);
    if (this.$input.value === value) return;
    this.$input.value = value;
    this.$fire('TextChanged');
  }
  set MultiLine(value) {
    this.$values.MultiLine = value;
    const area = this.$input.tagName === 'TEXTAREA';
    if (value !== area) {
      this.$setInput(value ? Web.make('textarea', '', {rows: 2})
          : Web.make('input', '', {type: 'text'}));
      this.$changed();
    }
  }
  $changed() {
    const v = this.$values, input = this.$input;
    Web.styleText(this, input, {color: '#000', background: 'transparent'});
    input.placeholder = v.Hint || '';
    input.style.setProperty('--hint', Web.color(v.HintColor, '#888'));
    input.disabled = !v.Enabled;
    input.readOnly = !!v.ReadOnly;
    input.inputMode = v.NumbersOnly ? 'decimal' : '';
  }
  HideKeyboard() { this.$input.blur(); }
  RequestFocus() { this.$input.focus(); }
  MoveCursorTo(position) { this.$input.setSelectionRange(position - 1, position - 1); }
  MoveCursorToStart() { this.MoveCursorTo(1); }
  MoveCursorToEnd() { this.MoveCursorTo(this.$input.value.length + 1); }
}
Web.define('TextBox', TextBoxComponent);

Web.define('PasswordTextBox', class extends TextBoxComponent {
  constructor(container) {
    super(container, Web.make('input', '', {type: 'password', autocomplete: 'off'}));
  }
  get PasswordVisible() { return this.$input.type === 'text'; }
  set PasswordVisible(value) { this.$input.type = value ? 'text' : 'password'; }
});

Web.define('EmailPicker', class extends TextBoxComponent {
  constructor(container) {
    super(container, Web.make('input', '', {type: 'email', autocomplete: 'email'}));
  }
});

// ---------------------------------------------------------------------------------------
// Check boxes, switches and sliders

class ToggleComponent extends VisibleWebComponent {
  constructor(container, input, ...rest) {
    super(container, Web.make('label', 'web-check'));
    this.$input = input;
    this.$label = Web.make('span');
    this.$input.onchange = () => {
      this.$draw();
      this.$fire('Changed');
    };
    this.$input.onfocus = () => this.$fire('GotFocus');
    this.$input.onblur = () => this.$fire('LostFocus');
    this.$addParts(rest);
    this.$changed();
  }
  $set(value) {
    if (this.$input.checked === value) return;
    this.$input.checked = value;
    this.$draw();
    this.$fire('Changed');
  }
  $changed() {
    this.$label.textContent = this.$values.Text;
    this.$input.disabled = !this.$values.Enabled;
    this.$el.classList.toggle('off', !this.$values.Enabled);
    Web.styleText(this, this.$el, {color: '#000'});
    this.$draw();
  }
  $draw() {}
}

Web.define('CheckBox', class extends ToggleComponent {
  constructor(container) { super(container, Web.make('input', '', {type: 'checkbox'})); }
  $addParts() { this.$el.append(this.$input, this.$label); }
  get Checked() { return this.$input.checked; }
  set Checked(value) { this.$set(value); }
});

Web.define('Switch', class extends ToggleComponent {
  constructor(container) {
    super(container, Web.make('input', 'web-switch-input', {type: 'checkbox'}),
        Web.make('span', 'web-switch-track'), Web.make('span', 'web-switch-thumb'));
  }
  $addParts([track, thumb]) {
    this.$track = track;
    this.$thumb = thumb;
    this.$input.setAttribute('role', 'switch');
    track.append(thumb);
    this.$el.append(this.$label, this.$input, track);
  }
  get On() { return this.$input.checked; }
  set On(value) { this.$set(value); }
  $draw() {
    const v = this.$values, on = this.$input.checked;
    this.$track.style.background = Web.color(on ? v.TrackColorActive : v.TrackColorInactive, '#888');
    this.$thumb.style.background = Web.color(on ? v.ThumbColorActive : v.ThumbColorInactive, '#fff');
    this.$thumb.style.left = on ? '16px' : '0';
  }
});

Web.define('Slider', class extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('div', 'web-slider'));
    this.$input = Web.make('input', '', {type: 'range', ariaLabel: 'Slider'});
    this.$el.append(this.$input);
    this.$input.oninput = () => {
      this.$values.ThumbPosition = Number(this.$input.value);
      this.$draw();
      this.$fire('PositionChanged', this.$values.ThumbPosition);
    };
    this.$input.onpointerdown = () => this.$fire('TouchDown');
    this.$input.onpointerup = () => this.$fire('TouchUp');
    this.$draw();
  }
  set MinValue(value) {
    const v = this.$values;
    v.MinValue = value;
    v.MaxValue = Math.max(value, v.MaxValue);
    this.ThumbPosition = v.ThumbPosition;
  }
  set MaxValue(value) {
    const v = this.$values;
    v.MaxValue = value;
    v.MinValue = Math.min(value, v.MinValue);
    this.ThumbPosition = v.ThumbPosition;
  }
  set ThumbPosition(value) {
    const v = this.$values, old = v.ThumbPosition;
    v.ThumbPosition = Math.min(Math.max(value, v.MinValue), v.MaxValue);
    this.$draw();
    if (old !== v.ThumbPosition) this.$fire('PositionChanged', v.ThumbPosition);
  }
  $changed() { this.$draw(); }
  $draw() {
    const v = this.$values, range = v.MaxValue - v.MinValue || 1, style = this.$el.style;
    Object.assign(this.$input, {min: v.MinValue, max: v.MaxValue,
      step: range / (v.NumberOfSteps || 100), value: v.ThumbPosition});
    style.setProperty('--at', (v.ThumbPosition - v.MinValue) / range * 100 + '%');
    style.setProperty('--left', Web.color(v.ColorLeft, '#ffc800'));
    style.setProperty('--right', Web.color(v.ColorRight, '#888'));
    style.setProperty('--thumb', Web.color(v.ThumbColor, '#444'));
    this.$el.classList.toggle('no-thumb', v.ThumbEnabled === false);
  }
});

Web.define('Spinner', class extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('select', 'web-spinner', {ariaLabel: 'Spinner'}));
    this.$values.Elements = [];
    this.$el.onchange = () => this.$fire('AfterSelecting', this.Selection);
    this.$el.onpointerdown = () => this.$fire('TouchDown');
    this.$el.onpointerup = () => this.$fire('TouchUp');
    this.$changed();
  }
  set Elements(list) {
    const index = this.$el.selectedIndex;
    this.$values.Elements = list.map(Web.text);
    this.$el.replaceChildren(...this.$values.Elements.map((text) => new Option(text, text)));
    if (list.length) this.$el.selectedIndex = Math.min(Math.max(index, 0), list.length - 1);
  }
  set ElementsFromString(text) { this.Elements = Web.csvRow(text); }
  get Selection() { return this.$values.Elements[this.$el.selectedIndex] ?? ''; }
  set Selection(value) { this.$el.selectedIndex = this.$values.Elements.indexOf(Web.text(value)); }
  get SelectionIndex() { return this.$el.selectedIndex + 1; }
  set SelectionIndex(index) { this.$el.selectedIndex = index - 1; }
  $changed() {
    Web.styleText(this, this.$el, {background: '#d6d7d7', color: '#000'});
    this.$el.disabled = !this.$values.Enabled;
    this.$el.title = this.$values.Prompt || '';
  }
  DisplayDropdown() {
    try {
      this.$el.showPicker();
    } catch (e) {
      this.$el.focus();  // A browser opens the list only right after a click.
    }
  }
});

// ---------------------------------------------------------------------------------------
// Pictures, progress and web pages

Web.define('Image', class extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('img', 'web-image empty', {alt: ''}));
    this.$el.onclick = () => { if (this.$values.Clickable) this.$fire('Click'); };
    this.$el.onerror = () => this.$el.classList.add('empty');
  }
  set AlternateText(value) { this.$el.alt = value; }
  set Animation(value) { this.$values.Animation = value; Web.animate(this.$el, value); }
  $changed(name) {
    const v = this.$values, el = this.$el;
    if (name === 'Picture') {
      const url = Web.asset(v.Picture);
      el.classList.toggle('empty', !url);
      if (url) el.src = url;
      else el.removeAttribute('src');
    }
    el.classList.toggle('stretch', !!v.ScalePictureToFit || v.Scaling === 1);
    el.style.transform = v.RotationAngle ? `rotate(${v.RotationAngle}deg)` : '';
    el.style.cursor = v.Clickable ? 'pointer' : '';
  }
  ResetAnimation() { this.$el.src = this.$el.src; }
});

/** The animations of the Image component, such as ScrollRightSlow. */
Web.animate = function(el, name) {
  const match = /^Scroll(Left|Right)(Slow|Fast)?$/.exec(String(name));
  if (!match) return;
  const width = Web.phone().clientWidth * (match[1] === 'Left' ? 1 : -1);
  el.animate([{transform: `translateX(${width}px)`}, {transform: `translateX(${-width}px)`}],
      {duration: {Slow: 8000, Fast: 1000}[match[2]] || 4000});
};

Web.define('CircularProgress', class extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('div', 'web-circle'));
    this.$changed();
  }
  $changed() { this.$el.style.setProperty('--color', Web.color(this.$values.Color, '#3f51b5')); }
});

Web.define('LinearProgress', class extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('div', 'web-bar'));
    this.$bar = Web.make('div');
    this.$el.append(this.$bar);
    this.$changed();
  }
  set Progress(value) {
    const v = this.$values;
    v.Progress = Math.min(Math.max(value, v.Minimum), v.Maximum);
    this.$changed();
    this.$fire('ProgressChanged', v.Progress);
  }
  IncrementProgressBy(value) { this.Progress = (this.$values.Progress || 0) + value; }
  $changed() {
    const v = this.$values;
    this.$el.classList.toggle('moving', !!v.Indeterminate);
    this.$el.style.setProperty('--color',
        Web.color(v.Indeterminate ? v.IndeterminateColor : v.ProgressColor, '#3f51b5'));
    this.$bar.style.width = ((v.Progress || 0) - v.Minimum) / (v.Maximum - v.Minimum || 1) * 100 + '%';
  }
});

Web.define('WebViewer', class extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('iframe', 'web-view', {title: 'Web page'}));
    // Without allow-top-navigation a page cannot replace the emulator itself.
    this.$el.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups');
    this.$history = [];
    this.$at = -1;
    this.$values.WebViewString = '';
    this.$el.addEventListener('load', () => {
      if (this.CurrentUrl) this.$fire('PageLoaded', this.CurrentUrl);
    });
    this.$size = {Width: FILL, Height: FILL};
    this.$applySize();
  }
  get CurrentUrl() { return this.$history[this.$at] || ''; }
  get CurrentPageTitle() {
    try {
      return this.$el.contentDocument.title;
    } catch (e) {
      return '';  // Browsers hide the title of pages from other websites.
    }
  }
  set HomeUrl(url) { this.$values.HomeUrl = url; this.$go(url); }
  $go(url) {
    if (!url) return;
    this.$history.splice(this.$at + 1, Infinity, url);
    this.$at++;
    this.$load();
  }
  $load() {
    const url = this.CurrentUrl;
    this.$fire('BeforePageLoad', url);
    this.$el.removeAttribute('srcdoc');
    if (/^(javascript|vbscript):/i.test(url.trim())) return;
    if (/^(https?):/i.test(url)) {
      this.$el.src = url;
      return;
    }
    const file = Web.asset(url);
    // A page of the app itself gets no access to the emulator page around it.
    this.$el.setAttribute('sandbox', 'allow-scripts allow-forms allow-popups');
    if (/^data:/.test(file)) this.$el.srcdoc = Web.dataUrlToText(file);
  }
  GoToUrl(url) { this.$go(url); }
  GoHome() { this.$go(this.$values.HomeUrl); }
  CanGoBack() { return this.$at > 0; }
  CanGoForward() { return this.$at < this.$history.length - 1; }
  GoBack() { if (this.CanGoBack()) { this.$at--; this.$load(); } }
  GoForward() { if (this.CanGoForward()) { this.$at++; this.$load(); } }
  Reload() { this.$load(); }
  StopLoading() {}
  ClearCaches() {}
  ClearCookies() {}
  ClearLocations() {}
});

// ---------------------------------------------------------------------------------------
// ListView

Web.define('ListView', class extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('div', 'web-list'));
    this.$filter = Web.make('input', '', {type: 'search'});
    this.$filter.oninput = () => this.$draw();
    this.$rows = Web.make('div', 'web-items');
    this.$el.append(this.$filter, this.$rows);
    this.$items = [];
    this.$chosen = [];
    this.$size = {Width: FILL, Height: AUTOMATIC};
    this.$applySize();
    this.$draw();
  }
  /** Turns an element, which may be text or a dictionary, into {main, detail, image}. */
  $item(element) {
    if (!(element instanceof Map)) return {main: Web.text(element), detail: '', image: '', element};
    return {main: Web.text(element.get('Text1')), detail: Web.text(element.get('Text2')),
      image: Web.text(element.get('Image')), element};
  }
  get Elements() { return this.$items.map((item) => item.element); }
  set Elements(list) {
    this.$items = list.map((element) => this.$item(element));
    this.$chosen = [];
    this.$draw();
  }
  set ElementsFromString(text) { this.Elements = Web.csvRow(text); }
  set ListData(text) {
    if (!text) return;
    this.Elements = JSON.parse(text).map((item) => new Map(Object.entries(item)));
  }
  get Selection() { return this.$items[this.SelectionIndex - 1]?.main ?? ''; }
  set Selection(value) {
    this.SelectionIndex = this.$items.findIndex((item) => item.main === Web.text(value)) + 1;
  }
  get SelectionIndex() { return this.$chosen.length ? this.$chosen[this.$chosen.length - 1] + 1 : 0; }
  set SelectionIndex(index) {
    this.$chosen = index >= 1 && index <= this.$items.length ? [index - 1] : [];
    this.$draw();
  }
  get SelectionDetailText() { return this.$items[this.SelectionIndex - 1]?.detail ?? ''; }
  get SelectedItems() { return this.$chosen.map((i) => this.$items[i].element); }
  AddItem(main, detail, image) {
    this.$items.push(this.$item(this.CreateElement(main, detail, image)));
    this.$draw();
  }
  AddItemAtIndex(index, main, detail, image) {
    this.AddItemsAtIndex(index, [this.CreateElement(main, detail, image)]);
  }
  AddItems(list) { this.AddItemsAtIndex(this.$items.length + 1, list); }
  AddItemsAtIndex(index, list) {
    if (index < 1 || index > this.$items.length + 1) {
      Web.error(this, 'AddItemsAtIndex', 4101, `There is no position ${index} in the list.`);
      return;
    }
    this.$items.splice(index - 1, 0, ...list.map((element) => this.$item(element)));
    this.$chosen = [];
    this.$draw();
  }
  RemoveItemAtIndex(index) {
    if (index < 1 || index > this.$items.length) {
      Web.error(this, 'RemoveItemAtIndex', 4101, `There is no position ${index} in the list.`);
      return;
    }
    this.$items.splice(index - 1, 1);
    this.$chosen = [];
    this.$draw();
  }
  Refresh() { this.$draw(); }
  CreateElement(main, detail, image) {
    return new Map([['Text1', main], ['Text2', detail], ['Image', image]]);
  }
  GetMainText(element) { return this.$item(element).main; }
  GetDetailText(element) { return this.$item(element).detail; }
  GetImageName(element) { return this.$item(element).image; }

  $changed() { this.$draw(); }
  $draw() {
    const v = this.$values, layout = Number(v.ListViewLayout) || 0;
    this.$el.style.background = Web.color(v.BackgroundColor, '#000');
    this.$el.classList.toggle('sideways', v.Orientation === 1);
    this.$filter.style.display = v.ShowFilterBar ? '' : 'none';
    this.$filter.placeholder = v.HintText || '';
    const filter = v.ShowFilterBar ? this.$filter.value.toLowerCase() : '';
    this.$rows.replaceChildren();
    this.$items.forEach((item, i) => {
      if (filter && !`${item.main} ${item.detail}`.toLowerCase().includes(filter)) return;
      const chosen = this.$chosen.includes(i);
      // Layouts: 0 main, 1 main+detail, 2 beside, 3 image+main, 4 image+both, 5 image on top.
      const row = Web.make('div', 'web-item' + (layout === 2 ? ' beside' : '')
          + (layout === 5 ? ' stacked' : ''), {tabIndex: 0});
      row.setAttribute('aria-selected', chosen);
      Object.assign(row.style, {
        background: Web.color(chosen ? v.SelectionColor : v.ElementColor),
        borderRadius: (v.ElementCornerRadius || 0) + 'px',
        margin: (v.ElementMarginsWidth || 0) + 'px',
        borderBottom: v.DividerThickness && !v.ElementMarginsWidth
            ? `${v.DividerThickness}px solid ${Web.color(v.DividerColor, '#fff')}` : '',
      });
      if (layout >= 3 && item.image) {
        const image = Web.make('img', '', {src: Web.asset(item.image), alt: ''});
        image.style.width = v.ImageWidth / 2 + 'px';
        image.style.height = v.ImageHeight / 2 + 'px';
        row.append(image);
      }
      const texts = Web.make('div');
      const line = (text, size, color, align, face) => {
        const el = Web.make('div', '', {textContent: text});
        el.style.fontSize = size + 'px';
        el.style.color = Web.color(color, '#fff');
        el.style.textAlign = ['left', 'center', 'right'][align] || '';
        el.style.fontFamily = Web.font(face);
        texts.append(el);
      };
      line(item.main, v.FontSize, v.TextColor, v.TextAlignmentMain, v.FontTypeface);
      if (item.detail && ![0, 3].includes(layout)) {
        line(item.detail, v.FontSizeDetail, v.TextColorDetail, v.TextAlignmentDetail,
            v.FontTypefaceDetail);
      }
      row.append(texts);
      row.onclick = () => {
        if (v.MultiSelect) {
          this.$chosen = chosen ? this.$chosen.filter((n) => n !== i) : [...this.$chosen, i];
        } else {
          this.$chosen = [i];
        }
        this.$draw();
        this.$fire('AfterPicking');
      };
      row.onkeydown = (e) => { if (e.key === 'Enter') row.click(); };
      this.$rows.append(row);
    });
  }
});

// ---------------------------------------------------------------------------------------
// Notifier

Web.define('Notifier', class extends WebComponent {
  $ask({message, title, input, buttons, cancelable, chosen, canceled}) {
    const body = input ? Web.make('input', '', {type: input, ariaLabel: title || message}) : null;
    const list = buttons.map((text) => ({text, value: text}));
    const cancel = {};
    if (cancelable) list.push({text: 'Cancel', value: cancel});
    const close = Web.dialog({title, message, body, buttons: list, cancelable: false,
      done: (value) => value === cancel ? canceled() : chosen(body ? body.value : value)});
    this.$cleanup.push(close);
    if (body) {
      body.onkeydown = (e) => {
        if (e.key === 'Enter') { close(); chosen(body.value); }
      };
    }
  }
  ShowMessageDialog(message, title, buttonText) {
    this.$ask({message, title, buttons: [buttonText], chosen: () => {}});
  }
  ShowChooseDialog(message, title, first, second, cancelable) {
    this.$ask({message, title, buttons: [first, second], cancelable,
      chosen: (choice) => this.$fire('AfterChoosing', choice),
      canceled: () => { this.$fire('ChoosingCanceled'); this.$fire('AfterChoosing', 'Cancel'); }});
  }
  ShowTextDialog(message, title, cancelable, input = 'text') {
    this.$ask({message, title, input, buttons: ['OK'], cancelable,
      chosen: (text) => this.$fire('AfterTextInput', text),
      canceled: () => { this.$fire('TextInputCanceled'); this.$fire('AfterTextInput', 'Cancel'); }});
  }
  ShowPasswordDialog(message, title, cancelable) {
    this.ShowTextDialog(message, title, cancelable, 'password');
  }
  ShowProgressDialog(message, title) {
    this.DismissProgressDialog();
    const body = Web.make('div', 'web-wait');
    const circle = Web.make('div', 'web-circle');
    circle.style.setProperty('--color', '#3f51b5');
    body.append(circle, Web.make('span', '', {textContent: message}));
    this.$closeProgress = Web.dialog({title, body});
    this.$cleanup.push(this.$closeProgress);
  }
  DismissProgressDialog() {
    this.$closeProgress?.();
    this.$closeProgress = null;
  }
  ShowAlert(notice) {
    const v = this.$values;
    Web.toast(notice, {ms: v.NotifierLength ? 3500 : 2000,
      background: Web.color(v.BackgroundColor, '#444'), color: Web.color(v.TextColor, '#fff')});
  }
  LogError(message) { console.error(message); }
  LogWarning(message) { console.warn(message); }
  LogInfo(message) { console.info(message); }
});

// ---------------------------------------------------------------------------------------
// Layouts

class ArrangementComponent extends VisibleWebComponent {
  constructor(container, vertical, scrolls) {
    super(container, Web.make('div', `web-arrangement ${vertical ? 'vertical' : 'horizontal'}`
        + (scrolls ? ' scroll' : '')));
    this.$isVertical = vertical;
    this.$scrolls = scrolls;
    this.$changed();
  }
  $addChild(child) { this.$el.append(child.$el); }
  $resized() {
    for (const child of this.$children) {
      child.$applySize();
      child.$resized();
    }
  }
  $changed() {
    const v = this.$values, s = this.$el.style;
    const across = {1: 'flex-start', 2: 'flex-end', 3: 'center'}[v.AlignHorizontal];
    const down = {1: 'flex-start', 2: 'center', 3: 'flex-end'}[v.AlignVertical];
    // "safe" keeps the start of a long list reachable by scrolling.
    s.justifyContent = 'safe ' + (this.$isVertical ? down : across);
    s.alignItems = this.$isVertical ? across : down;
    s.backgroundColor = Web.color(v.BackgroundColor);
    const image = Web.asset(v.Image);
    s.backgroundImage = image ? `url("${image}")` : '';
  }
}
Web.define('HorizontalArrangement',
    class extends ArrangementComponent { constructor(c) { super(c, false, false); } });
Web.define('VerticalArrangement',
    class extends ArrangementComponent { constructor(c) { super(c, true, false); } });
Web.define('HorizontalScrollArrangement',
    class extends ArrangementComponent { constructor(c) { super(c, false, true); } });
Web.define('VerticalScrollArrangement',
    class extends ArrangementComponent { constructor(c) { super(c, true, true); } });

Web.define('TableArrangement', class extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('div', 'web-table'));
    this.$isVertical = true;
    this.$changed();
  }
  $addChild(child) { this.$el.append(child.$el); }
  $placeChild(child) {
    child.$el.style.gridRow = Number(child.Row) + 1 || '';
    child.$el.style.gridColumn = Number(child.Column) + 1 || '';
  }
  $resized() { for (const child of this.$children) child.$applySize(); }
  $changed() {
    this.$el.style.gridTemplateColumns = `repeat(${this.$values.Columns || 2}, auto)`;
    this.$el.style.gridTemplateRows = `repeat(${this.$values.Rows || 2}, auto)`;
    this.$el.style.justifyContent = this.$el.style.alignContent = 'start';
  }
});

Web.define('AbsoluteArrangement', class extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('div', 'web-absolute'));
    this.$isVertical = true;
    this.$changed();
  }
  $addChild(child) {
    this.$el.append(child.$el);
    this.$placeChild(child);
  }
  $placeChild(child) {
    child.$el.style.left = (Number(child.Left) || 0) + 'px';
    child.$el.style.top = (Number(child.Top) || 0) + 'px';
  }
  $resized() {
    for (const child of this.$children) {
      child.$applySize();
      child.$resized();
    }
  }
  $changed() {
    this.$el.style.backgroundColor = Web.color(this.$values.BackgroundColor);
    const image = Web.asset(this.$values.Image);
    this.$el.style.background = image ? `center / 100% 100% url("${image}")`
        : Web.color(this.$values.BackgroundColor);
  }
});
