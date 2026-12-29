// Copyright 2026 Supertech
// Released under the Apache License, Version 2.0
// http://www.apache.org/licenses/LICENSE-2.0

/** Canvas, Ball and ImageSprite. See core.js. */
'use strict';

const FINGER = 12;           // Half the size of a fingertip, as on Android
const FLING_SPEED = 0.35;    // Pixels per millisecond
const EDGE = {N: 1, NE: 2, E: 3, SE: 4, S: -1, SW: -2, W: -3, NW: -4};

class CanvasComponent extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('div', 'web-canvas'));
    this.$isVertical = true;
    this.$view = Web.make('canvas');  // What is seen
    this.$pen = Web.make('canvas');   // What the app has drawn
    this.$el.append(this.$view);
    this.$picture = null;
    this.$isTouching = null;
    this.$watchTouches();
    const observer = new ResizeObserver(() => this.$fit());
    observer.observe(this.$el);
    this.$cleanup.push(() => observer.disconnect());
    this.$fit();
  }

  // Sprites register themselves here. They have no element of their own.
  $addChild() { this.$redraw(); }

  $fit() {
    const w = Math.max(this.$el.clientWidth, 1), h = Math.max(this.$el.clientHeight, 1);
    if (this.$view.width === w && this.$view.height === h) return;
    const old = Web.make('canvas', '', {width: this.$pen.width, height: this.$pen.height});
    old.getContext('2d').drawImage(this.$pen, 0, 0);
    Object.assign(this.$view, {width: w, height: h});
    Object.assign(this.$pen, {width: w, height: h});
    this.$pen.getContext('2d').drawImage(old, 0, 0);
    this.$paint();
  }
  $resized() { this.$fit(); }
  $changed(name, value) {
    if (name === 'BackgroundImage' || name === 'BackgroundImageinBase64') {
      const url = name === 'BackgroundImage' ? Web.asset(value)
          : value && 'data:image/png;base64,' + value;
      this.$picture = null;
      this.$clearPen();
      if (url) {
        const image = new Image();
        image.onload = () => { this.$picture = image; this.$redraw(); };
        image.src = url;
      }
    } else if (name === 'BackgroundColor') {
      this.$clearPen();
    }
    this.$redraw();
  }
  $clearPen() {
    this.$pen.getContext('2d').clearRect(0, 0, this.$pen.width, this.$pen.height);
  }

  $redraw() {
    if (this.$waiting) return;
    this.$waiting = requestAnimationFrame(() => { this.$waiting = 0; this.$paint(); });
  }
  $paint(sprites = true, target = this.$view) {
    const g = target.getContext('2d'), w = target.width, h = target.height;
    g.clearRect(0, 0, w, h);
    g.fillStyle = Web.color(this.$values.BackgroundColor, '#fff');
    g.fillRect(0, 0, w, h);
    if (this.$picture) g.drawImage(this.$picture, 0, 0, w, h);
    g.drawImage(this.$pen, 0, 0);
    if (sprites) for (const sprite of this.$sprites()) sprite.$paint(g);
    return g;
  }
  /** The visible sprites, from back to front. */
  $sprites() {
    return this.$children.filter((s) => s.Visible).sort((a, b) => a.Z - b.Z);
  }

  // Drawing

  $draw(action) {
    const g = this.$pen.getContext('2d'), v = this.$values;
    g.save();
    g.lineCap = 'butt';
    g.lineWidth = v.LineWidth;
    g.strokeStyle = g.fillStyle = Web.color(v.PaintColor, '#000');
    action(g, v);
    g.restore();
    this.$redraw();
  }
  Clear() { this.$clearPen(); this.$redraw(); }
  DrawPoint(x, y) { this.$draw((g) => g.fillRect(x, y, 1, 1)); }
  DrawCircle(x, y, radius, fill) {
    this.$draw((g) => {
      g.beginPath();
      g.arc(x, y, Math.abs(radius), 0, 2 * Math.PI);
      fill ? g.fill() : g.stroke();
    });
  }
  DrawLine(x1, y1, x2, y2) {
    this.$draw((g) => {
      g.beginPath();
      g.moveTo(x1, y1);
      g.lineTo(x2, y2);
      g.stroke();
    });
  }
  DrawShape(points, fill) {
    if (points.length < 1 || points.some((p) => !Array.isArray(p) || p.length !== 2)) {
      Web.error(this, 'DrawShape', 1004, 'The points must be a list of pairs of numbers.');
      return;
    }
    this.$draw((g) => {
      g.beginPath();
      points.forEach(([x, y], i) => i ? g.lineTo(Number(x), Number(y)) : g.moveTo(Number(x), Number(y)));
      g.closePath();
      fill ? g.fill() : g.stroke();
    });
  }
  DrawArc(left, top, right, bottom, start, sweep, useCenter, fill) {
    this.$draw((g) => {
      const x = (left + right) / 2, y = (top + bottom) / 2, turn = Math.PI / 180;
      const rx = Math.abs(right - left) / 2, ry = Math.abs(bottom - top) / 2;
      g.beginPath();
      if (useCenter) g.moveTo(x, y);
      if (Math.abs(sweep) >= 360) g.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
      else g.ellipse(x, y, rx, ry, 0, start * turn, (start + sweep) * turn, sweep < 0);
      if (useCenter) g.closePath();
      fill ? g.fill() : g.stroke();
    });
  }
  DrawText(text, x, y) { this.DrawTextAtAngle(text, x, y, 0); }
  DrawTextAtAngle(text, x, y, angle) {
    this.$draw((g, v) => {
      g.font = `${v.FontSize}px Roboto, sans-serif`;
      g.textAlign = ['left', 'center', 'right'][v.TextAlignment] || 'center';
      g.translate(x, y);
      g.rotate(-angle * Math.PI / 180);
      g.fillText(text, 0, 0);
    });
  }
  $pixel(x, y, sprites) {
    x = Math.trunc(x);
    y = Math.trunc(y);
    if (x < 0 || y < 0 || x >= this.$view.width || y >= this.$view.height) return 0x00FFFFFF;
    const copy = Web.make('canvas', '', {width: this.$view.width, height: this.$view.height});
    const [r, g, b, a] = this.$paint(sprites, copy).getImageData(x, y, 1, 1).data;
    return Web.argb(r, g, b, a);
  }
  GetPixelColor(x, y) { return this.$pixel(x, y, true); }
  GetBackgroundPixelColor(x, y) { return this.$pixel(x, y, false); }
  SetBackgroundPixelColor(x, y, color) {
    this.$draw((g) => {
      g.clearRect(Math.trunc(x), Math.trunc(y), 1, 1);
      g.fillStyle = Web.color(color, 'transparent');
      g.fillRect(Math.trunc(x), Math.trunc(y), 1, 1);
    });
  }
  Save() { return this.SaveAs(`app_inventor_${Date.now()}.png`); }
  SaveAs(name) {
    const copy = Web.make('canvas', '', {width: this.$view.width, height: this.$view.height});
    this.$paint(true, copy);
    Web.files.write(name, copy.toDataURL(/\.jpe?g$/i.test(name) ? 'image/jpeg' : 'image/png'));
    return name;
  }

  // Touches

  $watchTouches() {
    const at = (e) => {
      const box = this.$el.getBoundingClientRect();
      const x = Math.round(e.clientX - box.left), y = Math.round(e.clientY - box.top);
      return this.$values.ExtendMovesOutsideCanvas ? [x, y]
          : [Math.min(Math.max(0, x), this.Width), Math.min(Math.max(0, y), this.Height)];
    };
    this.$el.addEventListener('pointerdown', (e) => {
      const [x, y] = at(e);
      try {
        this.$el.setPointerCapture(e.pointerId);
      } catch (error) {
        // The touch has already ended.
      }
      const sprites = this.$children.filter((s) => s.Visible && s.Enabled && s.$isAt(x, y, FINGER));
      this.$isTouching = {x, y, lastX: x, lastY: y, sprites, dragged: false,
        trail: [[e.timeStamp, x, y]]};
      for (const sprite of sprites) sprite.$fire('TouchDown', x, y);
      this.$fire('TouchDown', x, y);
    });
    this.$el.addEventListener('pointermove', (e) => {
      const touch = this.$isTouching;
      if (!touch) return;
      const [x, y] = at(e);
      touch.trail.push([e.timeStamp, x, y]);
      if (!touch.dragged && Math.abs(x - touch.x) < this.$values.TapThreshold
          && Math.abs(y - touch.y) < this.$values.TapThreshold) return;
      touch.dragged = true;
      for (const sprite of this.$children) {
        if (!touch.sprites.includes(sprite) && sprite.Visible && sprite.Enabled
            && sprite.$isAt(x, y, FINGER)) touch.sprites.push(sprite);
      }
      let any = false;
      for (const sprite of touch.sprites) {
        if (!sprite.Visible || !sprite.Enabled) continue;
        any = true;
        sprite.$fire('Dragged', touch.x, touch.y, touch.lastX, touch.lastY, x, y);
      }
      this.$fire('Dragged', touch.x, touch.y, touch.lastX, touch.lastY, x, y, any);
      touch.lastX = x;
      touch.lastY = y;
    });
    this.$el.addEventListener('pointerup', (e) => {
      const touch = this.$isTouching;
      if (!touch) return;
      this.$isTouching = null;
      const [x, y] = at(e);
      const live = touch.sprites.filter((s) => s.Visible && s.Enabled);
      if (!touch.dragged) {
        for (const sprite of live) sprite.$fire('Touched', x, y);
        this.$fire('Touched', x, y, live.length > 0);
      } else {
        this.$checkFling(touch, e.timeStamp, x, y);
      }
      for (const sprite of live) sprite.$fire('TouchUp', x, y);
      this.$fire('TouchUp', x, y);
    });
    this.$el.addEventListener('pointercancel', () => { this.$isTouching = null; });
  }
  $checkFling(touch, time, x, y) {
    const from = touch.trail.find(([t]) => time - t <= 100);
    if (!from || time <= from[0]) return;
    const vx = (x - from[1]) / (time - from[0]), vy = (y - from[2]) / (time - from[0]);
    const speed = Math.hypot(vx, vy);
    if (speed < FLING_SPEED) return;
    const heading = -Math.atan2(vy, vx) * 180 / Math.PI;
    const hit = this.$children.filter((s) => s.Visible && s.Enabled && s.$isAt(touch.x, touch.y, FINGER));
    for (const sprite of hit) sprite.$fire('Flung', touch.x, touch.y, speed, heading, vx, vy);
    this.$fire('Flung', touch.x, touch.y, speed, heading, vx, vy, hit.length > 0);
  }
}
Web.define('Canvas', CanvasComponent);

class SpriteComponent extends WebComponent {
  constructor(canvas) {
    super(canvas);
    this.$canvas = canvas;
    this.$touching = new Set();
    canvas.$children.push(this);
    canvas.$addChild(this);
    this.$setTimer();
    this.$cleanup.push(() => this.$stop());
  }
  $setTimer() {
    this.$stop?.();
    this.$stop = this.$every(Math.max(this.$values.Interval, 10), () => this.$step());
  }
  $step() {
    const v = this.$values;
    if (!this.$ready || !v.Enabled || !v.Speed) return;
    const angle = v.Heading * Math.PI / 180;
    v.X += v.Speed * Math.cos(angle);
    v.Y -= v.Speed * Math.sin(angle);
    this.$moved();
  }
  $changed(name) {
    if (name === 'Interval') this.$setTimer();
    if (['X', 'Y', 'Visible', 'Enabled', 'Width', 'Height', 'Radius'].includes(name)) this.$moved();
    this.$canvas.$redraw();
  }
  $moved() {
    this.$canvas.$redraw();
    if (!this.$ready) return;
    const edge = this.$edge();
    if (edge) {
      this.MoveIntoBounds();
      this.$fire('EdgeReached', edge);
    }
    this.$checkCollisions();
  }
  $edge() {
    const {left, top, right, bottom} = this.$bounds();
    const w = this.$canvas.Width, h = this.$canvas.Height;
    if (!w || !h) return 0;
    const name = (top < 0 ? 'N' : bottom > h ? 'S' : '') + (left < 0 ? 'W' : right > w ? 'E' : '');
    return EDGE[name] || 0;
  }
  MoveIntoBounds() {
    const {left, top, right, bottom} = this.$bounds(), v = this.$values;
    const w = this.$canvas.Width, h = this.$canvas.Height;
    if (right - left > w) v.X -= left;
    else v.X += left < 0 ? -left : right > w ? w - right : 0;
    if (bottom - top > h) v.Y -= top;
    else v.Y += top < 0 ? -top : bottom > h ? h - bottom : 0;
    this.$canvas.$redraw();
  }
  $checkCollisions() {
    for (const other of this.$canvas.$children) {
      if (other === this) continue;
      const hit = this.Visible && this.Enabled && other.Visible && other.Enabled
          && this.CollidingWith(other);
      if (hit && !this.$touching.has(other)) {
        this.$touching.add(other);
        other.$touching.add(this);
        this.$fire('CollidedWith', other);
        other.$fire('CollidedWith', this);
      } else if (!hit && this.$touching.has(other)) {
        this.$touching.delete(other);
        other.$touching.delete(this);
        this.$fire('NoLongerCollidingWith', other);
        other.$fire('NoLongerCollidingWith', this);
      }
    }
  }
  CollidingWith(other) {
    if (other === this || !(other instanceof SpriteComponent)) return false;
    return shapesTouch(this.$shape(), other.$shape());
  }
  $isAt(x, y, slack) { return shapesTouch(this.$shape(), {circle: [x, y, slack]}); }
  Bounce(edge) {
    this.MoveIntoBounds();
    const h = (this.$values.Heading % 360 + 360) % 360;
    let turned = null;
    if (edge === EDGE.E && (h < 90 || h > 270) || edge === EDGE.W && h > 90 && h < 270) turned = 180 - h;
    else if (edge === EDGE.N && h > 0 && h < 180 || edge === EDGE.S && h > 180) turned = 360 - h;
    else if (edge === EDGE.NE && h > 0 && h < 90 || edge === EDGE.NW && h > 90 && h < 180
        || edge === EDGE.SW && h > 180 && h < 270 || edge === EDGE.SE && h > 270) turned = 180 + h;
    if (turned !== null) this.Heading = turned;
  }
  MoveTo(x, y) {
    this.$values.X = x;
    this.$values.Y = y;
    this.$moved();
  }
  MoveToPoint([x, y]) { this.MoveTo(Number(x), Number(y)); }
  PointInDirection(x, y) {
    this.Heading = -Math.atan2(y - this.$values.Y, x - this.$values.X) * 180 / Math.PI;
  }
  PointTowards(target) { this.PointInDirection(target.X, target.Y); }
}

/** Shapes are {circle: [x, y, radius]} or {corners: [[x, y], ...]}. */
function shapesTouch(a, b) {
  if (a.circle && b.circle) {
    return Math.hypot(a.circle[0] - b.circle[0], a.circle[1] - b.circle[1])
        <= a.circle[2] + b.circle[2];
  }
  if (a.circle) [a, b] = [b, a];
  const axes = [];
  for (const {corners} of [a, b]) {
    corners?.forEach(([x, y], i) => {
      const [nx, ny] = corners[(i + 1) % corners.length];
      const length = Math.hypot(nx - x, ny - y) || 1;
      axes.push([(ny - y) / length, (x - nx) / length]);
    });
  }
  if (b.circle) {
    const [cx, cy] = b.circle;
    const [px, py] = a.corners.reduce((best, p) =>
        Math.hypot(p[0] - cx, p[1] - cy) < Math.hypot(best[0] - cx, best[1] - cy) ? p : best);
    const length = Math.hypot(px - cx, py - cy);
    if (length) axes.push([(px - cx) / length, (py - cy) / length]);
  }
  const span = (shape, [ax, ay]) => {
    if (shape.circle) {
      const middle = shape.circle[0] * ax + shape.circle[1] * ay;
      return [middle - shape.circle[2], middle + shape.circle[2]];
    }
    const along = shape.corners.map(([x, y]) => x * ax + y * ay);
    return [Math.min(...along), Math.max(...along)];
  };
  return axes.every((axis) => {
    const [a1, a2] = span(a, axis), [b1, b2] = span(b, axis);
    return a1 <= b2 && b1 <= a2;
  });
}

Web.define('Ball', class extends SpriteComponent {
  $center() {
    const {X, Y, Radius, OriginAtCenter} = this.$values;
    return OriginAtCenter ? [X, Y] : [X + Radius, Y + Radius];
  }
  $shape() { return {circle: [...this.$center(), this.$values.Radius]}; }
  $bounds() {
    const [x, y] = this.$center(), r = this.$values.Radius;
    return {left: x - r, top: y - r, right: x + r, bottom: y + r};
  }
  $paint(g) {
    g.fillStyle = Web.color(this.$values.PaintColor, '#000');
    g.beginPath();
    g.arc(...this.$center(), this.$values.Radius, 0, 2 * Math.PI);
    g.fill();
  }
});

Web.define('ImageSprite', class extends SpriteComponent {
  set Picture(name) {
    this.$values.Picture = name;
    this.$image = null;
    const url = Web.asset(name);
    if (url) {
      const image = new Image();
      image.onload = () => { this.$image = image; this.$changed('Width'); };
      image.src = url;
    }
    this.$canvas.$redraw();
  }
  get Width() { return this.$length('Width', 'naturalWidth'); }
  set Width(value) { this.$values.Width = value; this.$changed('Width'); }
  get Height() { return this.$length('Height', 'naturalHeight'); }
  set Height(value) { this.$values.Height = value; this.$changed('Height'); }
  $length(name, natural) {
    const value = this.$values[name];
    if (value > 0) return value;
    if (value === FILL) return this.$canvas[name];
    if (value <= PERCENT) return (PERCENT - value) / 100 * this.$canvas[name];
    return this.$image ? this.$image[natural] : 0;
  }
  set MarkOrigin(text) {
    const [u, v] = String(text).replace(/[()]/g, '').split(',').map(Number);
    this.$values.OriginX = u || 0;
    this.$values.OriginY = v || 0;
    this.$changed('X');
  }
  $corners() {
    const {X, Y, OriginX, OriginY, Rotates, Heading} = this.$values;
    const w = this.Width, h = this.Height, left = -w * OriginX, top = -h * OriginY;
    const angle = Rotates ? -Heading * Math.PI / 180 : 0;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    // Without a chosen origin a picture turns around its middle.
    const [px, py] = OriginX || OriginY ? [0, 0] : [w / 2, h / 2];
    return [[left, top], [left + w, top], [left + w, top + h], [left, top + h]].map(([x, y]) =>
      [X + px + (x - px) * cos - (y - py) * sin, Y + py + (x - px) * sin + (y - py) * cos]);
  }
  $shape() { return {corners: this.$corners()}; }
  $bounds() {
    // As on Android, edges are checked without the rotation.
    const {X, Y, OriginX, OriginY} = this.$values, left = X - this.Width * OriginX,
      top = Y - this.Height * OriginY;
    return {left, top, right: left + this.Width, bottom: top + this.Height};
  }
  $paint(g) {
    if (!this.$image) return;
    const [[x, y], [x2, y2]] = this.$corners();
    g.save();
    g.translate(x, y);
    g.rotate(Math.atan2(y2 - y, x2 - x));
    g.drawImage(this.$image, 0, 0, this.Width, this.Height);
    g.restore();
  }
  ResetAnimation() {}
});
