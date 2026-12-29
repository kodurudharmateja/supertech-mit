// Copyright 2026 Supertech
// Released under the Apache License, Version 2.0
// http://www.apache.org/licenses/LICENSE-2.0

/** Map and chart components. See core.js. Maps are drawn by Leaflet. */
'use strict';

// ---------------------------------------------------------------------------------------
// Maps

const TILES = {
  1: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png', '© OpenStreetMap contributors', 19],
  2: ['https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}',
    'USGS', 16],
  3: ['https://basemap.nationalmap.gov/arcgis/rest/services/USGSTopo/MapServer/tile/{z}/{y}/{x}',
    'USGS', 16],
};
const EARTH = 6378137;

/** Distance between two [latitude, longitude] points, in meters. */
function metersBetween([lat1, lng1], [lat2, lng2]) {
  const turn = Math.PI / 180;
  const a = Math.sin((lat2 - lat1) * turn / 2) ** 2
      + Math.cos(lat1 * turn) * Math.cos(lat2 * turn) * Math.sin((lng2 - lng1) * turn / 2) ** 2;
  return 2 * EARTH * Math.asin(Math.min(1, Math.sqrt(a)));
}

const readPoints = (text) => {
  if (!text || !text.trim()) return [];
  return /^\s*\[/.test(text) ? JSON.parse(text) : Web.csvTable(text).map(numbers);
};

/** Creates features from GeoJSON or from descriptions, inside map or collection. */
const featureHolder = {
  $addFeature(type, properties) {
    const feature = new Web.classes[type](this);
    Object.assign(feature, properties);
    feature.$ready = true;
    feature.$start();
    return feature;
  },
  FeatureFromDescription(description) {
    const d = new Map(description.map(([key, value]) => [String(key).toLowerCase(), value]));
    const type = {point: 'Marker', marker: 'Marker', linestring: 'LineString', polygon: 'Polygon',
      circle: 'Circle', rectangle: 'Rectangle'}[String(d.get('type')).toLowerCase()];
    if (!type) return 'Unknown feature type: ' + d.get('type');
    // GeoJSON lists the longitude first.
    const flip = ([lng, lat]) => [Number(lat), Number(lng)];
    const at = d.get('coordinates') || [];
    const properties = {};
    if (type === 'Marker') {
      const [lat, lng] = flip(at);
      Object.assign(properties, {Latitude: lat, Longitude: lng});
    } else if (type === 'LineString') {
      properties.Points = at.map(flip);
    } else if (type === 'Polygon') {
      properties.Points = at[0].map(flip);
    }
    const names = {description: 'Description', fill: 'FillColor', 'fill-opacity': 'FillOpacity',
      stroke: 'StrokeColor', 'stroke-width': 'StrokeWidth', 'stroke-opacity': 'StrokeOpacity',
      title: 'Title', name: 'Title', draggable: 'Draggable', infobox: 'EnableInfobox',
      visible: 'Visible', image: 'ImageAsset', radius: 'Radius'};
    for (const [key, value] of d) {
      if (names[key]) properties[names[key]] = /^(fill|stroke)$/.test(key) ? cssToArgb(value) : value;
    }
    return this.$addFeature(type, properties);
  },
  $loadGeoJson(json) {
    const features = json.type === 'FeatureCollection' ? json.features : [json];
    return features.map(({geometry, properties}) => this.FeatureFromDescription([
      ['type', geometry.type], ['coordinates', geometry.coordinates],
      ...Object.entries(properties || {}).filter(([key]) => !['type', 'coordinates'].includes(key))]))
        .filter((feature) => feature instanceof WebComponent);
  },
  async LoadFromURL(url) {
    let status = -1;
    try {
      const response = await Web.fetch(url);
      status = response.status;
      if (!response.ok) throw new Error('The server answered with ' + status);
      const json = await response.json();
      const list = json.features.map(({type, geometry, properties}) => [['type', geometry.type],
        ['coordinates', geometry.coordinates],
        ...Object.entries(Web.unpack(JSON.stringify(properties || {})))
            .filter(([, value]) => value !== null && typeof value !== 'object')]);
      this.$fire('GotFeatures', url, list);
    } catch (e) {
      this.$fire('LoadError', url, status, e.message);
    }
  },
};

/** Reads a CSS color as an Android color number. */
function cssToArgb(value) {
  if (typeof value === 'number') return value;
  const g = Web.make('canvas', '', {width: 1, height: 1}).getContext('2d');
  g.fillStyle = String(value).replace(/^&H../i, '#');
  g.fillRect(0, 0, 1, 1);
  const [red, green, blue] = g.getImageData(0, 0, 1, 1).data;
  return Web.argb(red, green, blue);
}

class MapComponent extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('div', 'web-map'));
    this.$isVertical = true;
    this.$map = L.map(this.$el, {zoomControl: false, attributionControl: true})
        .setView([42.359144, -71.093612], 13);
    this.$map.attributionControl.setPrefix('');
    this.$zoomButtons = L.control.zoom();
    this.$scale = null;
    this.$tiles();
    const observer = new ResizeObserver(() => this.$map.invalidateSize());
    observer.observe(this.$el);
    this.$cleanup.push(() => { observer.disconnect(); this.$map.remove(); });
    this.$map.on('click', (e) => this.$fire('TapAtPoint', e.latlng.lat, e.latlng.lng));
    this.$map.on('dblclick', (e) => this.$fire('DoubleTapAtPoint', e.latlng.lat, e.latlng.lng));
    this.$map.on('contextmenu', (e) => this.$fire('LongPressAtPoint', e.latlng.lat, e.latlng.lng));
    this.$map.on('moveend', () => this.$fire('BoundsChange'));
    this.$map.on('zoomend', () => this.$fire('ZoomChange'));
  }
  $start() {
    this.$map.invalidateSize();
    setTimeout(() => this.$fire('Ready'), 100);
  }
  $addChild() {}
  $resized() { this.$map?.invalidateSize(); }
  $tiles() {
    const {MapType, CustomUrl} = this.$values;
    const [url, attribution, maxNativeZoom] = TILES[MapType] || [CustomUrl, '', 19];
    this.$layer?.remove();
    this.$layer = L.tileLayer(url, {attribution, maxNativeZoom, maxZoom: 20}).addTo(this.$map);
  }
  $changed(name, value) {
    const map = this.$map;
    if (name === 'MapType' || name === 'CustomUrl') this.$tiles();
    if (name === 'EnablePan') map.dragging[value ? 'enable' : 'disable']();
    if (name === 'EnableZoom') {
      for (const way of ['scrollWheelZoom', 'touchZoom', 'doubleClickZoom']) {
        map[way]?.[value ? 'enable' : 'disable']();
      }
    }
    if (name === 'ShowZoom') value ? this.$zoomButtons.addTo(map) : this.$zoomButtons.remove();
    if (name === 'ShowScale' || name === 'ScaleUnits') {
      this.$scale?.remove();
      this.$scale = this.$values.ShowScale ? L.control.scale({
        metric: this.$values.ScaleUnits !== 2, imperial: this.$values.ScaleUnits === 2}).addTo(map) : null;
    }
    if (name === 'ShowUser') {
      this.$user?.remove();
      this.$user = null;
      if (value) map.locate({watch: true});
      else map.stopLocate();
      map.off('locationfound').on('locationfound', ({latlng}) => {
        this.$userAt = latlng;
        this.$user = this.$user?.setLatLng(latlng)
            || L.circleMarker(latlng, {radius: 7, color: '#fff', fillColor: '#4285f4', fillOpacity: 1}).addTo(map);
      });
    }
  }
  set CenterFromString(text) {
    const [lat, lng] = text.split(',').map(Number);
    if (Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
      this.$map.setView([lat, lng], this.$map.getZoom(), {animate: false});
    } else {
      this.$fire('InvalidPoint', `Latitude ${lat} or longitude ${lng} is out of range.`);
    }
  }
  get Latitude() { return this.$map.getCenter().lat; }
  get Longitude() { return this.$map.getCenter().lng; }
  get UserLatitude() { return this.$userAt?.lat ?? -999; }
  get UserLongitude() { return this.$userAt?.lng ?? -999; }
  get ZoomLevel() { return this.$map.getZoom(); }
  set ZoomLevel(value) { this.$map.setZoom(value, {animate: false}); }
  get BoundingBox() {
    const box = this.$map.getBounds();
    return [[box.getNorth(), box.getWest()], [box.getSouth(), box.getEast()]];
  }
  set BoundingBox(box) { this.$map.fitBounds(box.map(numbers), {animate: false}); }
  get Features() { return allFeatures(this); }
  set Features(list) {
    for (const feature of allFeatures(this)) if (!list.includes(feature)) feature.$remove();
    for (const feature of list) feature.$show();
  }
  PanTo(latitude, longitude, zoom) { this.$map.setView([latitude, longitude], zoom, {animate: true}); }
  CreateMarker(latitude, longitude) {
    return this.$addFeature('Marker', {Latitude: latitude, Longitude: longitude});
  }
  Save(name) { this.FeatureFile(name); }
  FeatureFile(name) {
    Web.files.write(name, JSON.stringify({type: 'FeatureCollection',
      features: allFeatures(this).map((feature) => feature.$geoJson())}));
  }
}
Object.assign(MapComponent.prototype, featureHolder);

const allFeatures = (holder) => holder.$children.flatMap((child) =>
  child instanceof FeatureComponent ? (child.$removed ? [] : [child]) : allFeatures(child));

class FeatureCollectionComponent extends WebComponent {
  constructor(container) {
    super(container);
    this.$container.$children.push(this);
    this.$mapOwner = container.$mapOwner || container;
  }
  $addChild() {}
  get Visible() { return this.$values.Visible !== false; }
  set Visible(value) {
    this.$values.Visible = value;
    for (const feature of this.$children) feature.$draw();
  }
  get Features() { return allFeatures(this); }
  set Features(list) { for (const f of allFeatures(this)) if (!list.includes(f)) f.$remove(); }
  set FeaturesFromGeoJSON(text) { if (text) this.$loadGeoJson(JSON.parse(text)); }
  set Source(name) {
    this.$values.Source = name;
    const text = name && readText('//' + name);
    if (text) this.$loadGeoJson(JSON.parse(text));
  }
}
Object.assign(FeatureCollectionComponent.prototype, featureHolder);

class FeatureComponent extends WebComponent {
  constructor(container) {
    super(container);
    container.$children.push(this);
    this.$mapOwner = container.$mapOwner || container;
    this.$shape = null;
  }
  $start() { this.$draw(); }
  $changed() { if (this.$ready) this.$draw(); }
  get $map() { return this.$mapOwner.$map; }
  get Type() { return this.$type; }

  $style() {
    const v = this.$values;
    return {color: Web.color(v.StrokeColor, '#000'), weight: v.StrokeWidth, opacity: v.StrokeOpacity,
      fill: 'FillColor' in v, fillColor: Web.color(v.FillColor, '#f00'), fillOpacity: v.FillOpacity,
      bubblingMouseEvents: false};
  }
  $draw() {
    const open = this.$shape?.isPopupOpen?.();
    this.$shape?.remove();
    this.$shape = null;
    const holder = this.$container;
    if (this.$removed || this.$values.Visible === false || holder.$type === 'FeatureCollection'
        && !holder.Visible) return;
    this.$shape = this.$create();
    if (!this.$shape) return;
    this.$shape.addTo(this.$map);
    this.$shape.on('click', (e) => { this.$tell('Click', 'FeatureClick'); L.DomEvent.stop(e); });
    this.$shape.on('contextmenu', (e) => { this.$tell('LongClick', 'FeatureLongClick'); L.DomEvent.stop(e); });
    const {Title, Description, EnableInfobox} = this.$values;
    if (EnableInfobox || this.$infobox) {
      const box = Web.make('div');
      box.append(Web.make('b', '', {textContent: Title}), Web.make('div', '', {textContent: Description}));
      this.$shape.bindPopup(box);
      if (open) this.$shape.openPopup();
    }
    if (this.$values.Draggable) this.$makeDraggable();
  }
  $tell(event, mapEvent) {
    this.$fire(event);
    if (this.$container !== this.$mapOwner) this.$container.$fire(mapEvent, this);
    this.$mapOwner.$fire(mapEvent, this);
  }
  $makeDraggable() {
    this.$shape.on('mousedown', (e) => {
      const map = this.$map;
      let last = e.latlng, moved = false;
      map.dragging.disable();
      const move = ({latlng}) => {
        if (!moved) this.$tell('StartDrag', 'FeatureStartDrag');
        moved = true;
        this.$moveBy(latlng.lat - last.lat, latlng.lng - last.lng);
        last = latlng;
        this.$place();
        this.$tell('Drag', 'FeatureDrag');
      };
      map.on('mousemove', move);
      const end = () => {
        map.off('mousemove', move);
        if (this.$mapOwner.EnablePan) map.dragging.enable();
        if (moved) this.$tell('StopDrag', 'FeatureStopDrag');
      };
      window.addEventListener('pointerup', end, {once: true});
    });
  }
  $show() { this.$removed = false; this.$draw(); }
  $remove() { this.$removed = true; this.$draw(); }
  ShowInfobox() { this.$infobox = true; this.$draw(); this.$shape?.openPopup(); }
  HideInfobox() { this.$shape?.closePopup(); }

  /** The corners that distances are measured to. */
  $points() { return [this.$middle()]; }
  $middle() {
    const points = this.$points();
    return [mean(points.map((p) => p[0])), mean(points.map((p) => p[1]))];
  }
  $distance(point) {
    const points = this.$points();
    if (this.$closed && inside(point, points)) return 0;
    if (points.length < 2) return metersBetween(points[0], point);
    // Close to the point the earth is flat enough to measure on a plane.
    const scale = Math.cos(point[0] * Math.PI / 180), meters = EARTH * Math.PI / 180;
    const flat = points.map(([lat, lng]) =>
      [(lng - point[1]) * scale * meters, (lat - point[0]) * meters]);
    let best = Infinity;
    for (let i = 0; i < flat.length - (this.$closed ? 0 : 1); i++) {
      const [x1, y1] = flat[i], [x2, y2] = flat[(i + 1) % flat.length];
      const dx = x2 - x1, dy = y2 - y1;
      const t = Math.min(1, Math.max(0, -(x1 * dx + y1 * dy) / (dx * dx + dy * dy || 1)));
      best = Math.min(best, Math.hypot(x1 + t * dx, y1 + t * dy));
    }
    return best;
  }
  DistanceToPoint(latitude, longitude, centroid = false) {
    return centroid ? metersBetween(this.$middle(), [latitude, longitude])
        : this.$distance([latitude, longitude]);
  }
  DistanceToFeature(feature, centroids) {
    if (!(feature instanceof FeatureComponent)) return -1;
    if (centroids) return metersBetween(this.$middle(), feature.$middle());
    return Math.min(...this.$points().map((p) => feature.$distance(p)),
        ...feature.$points().map((p) => this.$distance(p)));
  }
  $geoJson() {
    const flip = ([lat, lng]) => [lng, lat], points = this.$points().map(flip);
    const geometry = this.$closed ? {type: 'Polygon', coordinates: [[...points, points[0]]]}
        : points.length > 1 ? {type: 'LineString', coordinates: points}
        : {type: 'Point', coordinates: points[0]};
    return {type: 'Feature', geometry, properties: {title: this.Title, description: this.Description}};
  }
}

function inside([lat, lng], points) {
  let result = false;
  points.forEach(([y1, x1], i) => {
    const [y2, x2] = points[(i + 1) % points.length];
    if (y1 > lat !== y2 > lat && lng < (x2 - x1) * (lat - y1) / (y2 - y1) + x1) result = !result;
  });
  return result;
}

const PIN = 'M10 0C4.5 0 0 4.5 0 10c0 7.5 10 20 10 20s10-12.5 10-20C20 4.5 15.5 0 10 0z';

class PointFeature extends FeatureComponent {
  $middle() { return [Number(this.$values.Latitude), Number(this.$values.Longitude)]; }
  $moveBy(lat, lng) { this.$values.Latitude += lat; this.$values.Longitude += lng; }
  $place() { this.$shape.setLatLng(this.$middle()); }
  SetLocation(latitude, longitude) {
    Object.assign(this.$values, {Latitude: latitude, Longitude: longitude});
    this.$draw();
  }
}

Web.define('Map', MapComponent);
Web.define('FeatureCollection', FeatureCollectionComponent);

Web.define('Marker', class extends PointFeature {
  $create() {
    const v = this.$values, url = Web.asset(v.ImageAsset);
    const w = v.Width > 0 ? v.Width : url ? 30 : 20, h = v.Height > 0 ? v.Height : 30;
    // Anchors: horizontal 1 left, 3 center, 2 right; vertical 1 top, 2 center, 3 bottom.
    const x = {1: 0, 2: w}[v.AnchorHorizontal] ?? w / 2, y = {1: 0, 2: h / 2}[v.AnchorVertical] ?? h;
    const html = url ? `<img src="${url}" alt="" width="${w}" height="${h}">`
        : `<svg width="${w}" height="${h}" viewBox="-1 -1 22 32"><path d="${PIN}" `
          + `fill="${Web.color(v.FillColor, '#f00')}" fill-opacity="${Number(v.FillOpacity)}" `
          + `stroke="${Web.color(v.StrokeColor, '#000')}" stroke-width="${Number(v.StrokeWidth)}" `
          + `stroke-opacity="${Number(v.StrokeOpacity)}"/></svg>`;
    return L.marker(this.$middle(), {title: v.Title, keyboard: true,
      icon: L.divIcon({className: 'web-marker', html, iconSize: [w, h], iconAnchor: [x, y],
        popupAnchor: [w / 2 - x, -y]})});
  }
  get Width() { return this.$values.Width; }
  set Width(value) { this.$values.Width = value; this.$changed(); }
  get Height() { return this.$values.Height; }
  set Height(value) { this.$values.Height = value; this.$changed(); }
  BearingToPoint(latitude, longitude) {
    const turn = Math.PI / 180, [lat1, lng1] = this.$middle().map((n) => n * turn);
    const lat2 = latitude * turn, dLng = longitude * turn - lng1;
    const angle = Math.atan2(Math.sin(dLng) * Math.cos(lat2),
        Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng));
    return (angle / turn + 360) % 360;
  }
  BearingToFeature(feature) { return this.BearingToPoint(...feature.$middle()); }
});

Web.define('Circle', class extends PointFeature {
  $create() { return L.circle(this.$middle(), {...this.$style(), radius: this.$values.Radius || 0}); }
  $distance(point) { return Math.max(0, metersBetween(this.$middle(), point) - this.$values.Radius); }
});

Web.define('Rectangle', class extends FeatureComponent {
  get $closed() { return true; }
  $points() {
    const v = this.$values;
    return [[v.NorthLatitude, v.WestLongitude], [v.NorthLatitude, v.EastLongitude],
      [v.SouthLatitude, v.EastLongitude], [v.SouthLatitude, v.WestLongitude]];
  }
  $create() { return L.polygon(this.$points(), this.$style()); }
  $place() { this.$shape.setLatLngs(this.$points()); }
  $moveBy(lat, lng) {
    const v = this.$values;
    v.NorthLatitude += lat;
    v.SouthLatitude += lat;
    v.EastLongitude += lng;
    v.WestLongitude += lng;
  }
  Bounds() {
    const [northWest, , southEast] = this.$points();
    return [northWest, southEast];
  }
  Center() { return this.$middle(); }
  SetCenter(latitude, longitude) {
    const [lat, lng] = this.$middle();
    this.$moveBy(latitude - lat, longitude - lng);
    this.$draw();
  }
});

class PathFeature extends FeatureComponent {
  constructor(container) {
    super(container);
    this.$values.Points = [];
    this.$values.HolePoints = [];
  }
  $points() { return this.$values.Points.length ? this.$values.Points : [[0, 0]]; }
  set Points(list) {
    this.$values.Points = list.map(numbers);
    this.$changed();
  }
  set PointsFromString(text) {
    const points = readPoints(text);
    this.Points = Array.isArray(points[0]?.[0]) ? points[0] : points;
  }
  $place() { this.$shape.setLatLngs(this.$corners()); }
  $moveBy(lat, lng) {
    const move = (list) => list.map(([a, b]) => [a + lat, b + lng]);
    this.$values.Points = move(this.$values.Points);
    this.$values.HolePoints = this.$values.HolePoints.map(move);
  }
}
Web.define('LineString', class extends PathFeature {
  $corners() { return this.$values.Points; }
  $create() {
    return this.$values.Points.length > 1
        ? L.polyline(this.$corners(), {...this.$style(), fill: false}) : null;
  }
});
Web.define('Polygon', class extends PathFeature {
  get $closed() { return true; }
  $corners() { return [this.$values.Points, ...this.$values.HolePoints]; }
  $create() { return this.$values.Points.length > 2 ? L.polygon(this.$corners(), this.$style()) : null; }
  set HolePoints(list) {
    this.$values.HolePoints = !list.length ? [] : Array.isArray(list[0]?.[0])
        ? list.map((hole) => hole.map(numbers)) : [list.map(numbers)];
    this.$changed();
  }
  set HolePointsFromString(text) { this.HolePoints = readPoints(text); }
  Centroid() { return this.$middle(); }
});

Web.define('Navigation', class extends WebComponent {
  constructor(container) {
    super(container);
    this.$values.ResponseContent = new Map();
  }
  set StartLocation(feature) { [this.StartLatitude, this.StartLongitude] = feature.$middle(); }
  set EndLocation(feature) { [this.EndLatitude, this.EndLongitude] = feature.$middle(); }
  async RequestDirections() {
    const v = this.$values;
    if (!v.ApiKey) {
      Web.error(this, 'RequestDirections', 4001, 'Navigation needs an OpenRouteService API key.');
      return;
    }
    try {
      const response = await Web.fetch('https://api.openrouteservice.org/v2/directions/'
          + `${encodeURIComponent(v.TransportationMethod)}/geojson/`, {method: 'POST',
        headers: [['Content-Type', 'application/json'], ['Authorization', v.ApiKey]],
        body: JSON.stringify({language: v.Language, coordinates: [
          [v.StartLongitude, v.StartLatitude], [v.EndLongitude, v.EndLatitude]]})});
      if (!response.ok) throw new Error('The server answered with ' + response.status);
      const json = await response.json(), [route] = json.features;
      v.ResponseContent = Web.fromJson(json, true);
      const {distance, duration} = route.properties.summary;
      this.$fire('GotDirections', route.properties.segments.flatMap((s) => s.steps.map((x) => x.instruction)),
          route.geometry.coordinates.map(([lng, lat]) => [lat, lng]), distance, duration);
    } catch (e) {
      Web.error(this, 'RequestDirections', 4002, 'Unable to get directions: ' + e.message);
    }
  }
});

// ---------------------------------------------------------------------------------------
// Charts

const CHART = {LINE: 0, SCATTER: 1, AREA: 2, BAR: 3, PIE: 4};

/** Round numbers between low and high for the lines of a grid. */
function gridSteps(low, high, count) {
  const rough = (high - low) / count || 1, power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].map((n) => n * power).find((n) => n >= rough);
  const steps = [];
  for (let n = Math.ceil(low / step); n * step <= high + step / 1e6; n++) {
    steps.push(Number((n * step).toPrecision(12)));
  }
  return steps;
}

Web.define('Chart', class extends VisibleWebComponent {
  constructor(container) {
    super(container, Web.make('div', 'web-chart'));
    this.$isVertical = true;
    this.$values.Labels = [];
    this.$canvas = Web.make('canvas');
    this.$canvas.setAttribute('role', 'img');
    this.$el.append(this.$canvas);
    this.$range = {};
    this.$spots = [];
    const observer = new ResizeObserver(() => this.$redraw());
    observer.observe(this.$el);
    this.$cleanup.push(() => observer.disconnect());
    this.$canvas.onclick = (e) => this.$tap(e);
  }
  $addChild() {}
  $changed() { this.$redraw(); }
  $resized() { this.$redraw(); }
  set LabelsFromString(text) { this.Labels = Web.csvRow(text); }
  SetDomain(low, high) { Object.assign(this.$range, {x1: low, x2: high}); this.$redraw(); }
  SetRange(low, high) { Object.assign(this.$range, {y1: low, y2: high}); this.$redraw(); }
  ExtendDomainToInclude(x) {
    const {x1, x2} = this.$limits();
    this.SetDomain(Math.min(x1, x), Math.max(x2, x));
  }
  ExtendRangeToInclude(y) {
    const {y1, y2} = this.$limits();
    this.SetRange(Math.min(y1, y), Math.max(y2, y));
  }
  ResetAxes() { this.$range = {}; this.$redraw(); }

  get $series() { return this.$children.filter((child) => child.$type === 'ChartData2D'); }
  $limits() {
    const v = this.$values, points = this.$series.flatMap((s) => s.$points);
    const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
    const type = Number(v.Type), bars = type === CHART.BAR;
    if (v.XFromZero) xs.push(0);
    if (v.YFromZero || bars || type === CHART.AREA) ys.push(0);
    let x1 = xs.length ? Math.min(...xs) : 0, x2 = xs.length ? Math.max(...xs) : 10;
    let y1 = ys.length ? Math.min(...ys) : 0, y2 = ys.length ? Math.max(...ys) : 10;
    if (bars) { x1 -= 0.5; x2 += 0.5; }
    if (x1 === x2) { x1 -= 1; x2 += 1; }
    if (y1 === y2) { y1 -= 1; y2 += 1; }
    const pad = (y2 - y1) * 0.08;
    if (ys.length) {
      if (y2 !== 0) y2 += pad;
      if (y1 !== 0) y1 -= pad;
    }
    return {x1, x2, y1, y2, ...this.$range};
  }

  $redraw() {
    if (this.$waiting) return;
    this.$waiting = requestAnimationFrame(() => { this.$waiting = 0; this.$paint(); });
  }
  $paint() {
    const w = this.$el.clientWidth, h = this.$el.clientHeight, ratio = window.devicePixelRatio || 1;
    if (!w || !h) return;
    const v = this.$values, g = this.$canvas.getContext('2d'), type = Number(v.Type);
    Object.assign(this.$canvas, {width: w * ratio, height: h * ratio});
    g.scale(ratio, ratio);
    g.fillStyle = Web.color(v.BackgroundColor, 'transparent');
    g.fillRect(0, 0, w, h);
    const ink = Web.color(v.AxesTextColor, '#222');
    g.font = '11px Roboto, sans-serif';
    this.$spots = [];
    this.$canvas.setAttribute('aria-label', v.Description || 'Chart');

    const bottom = this.$paintLegend(g, w, h, ink, type);
    if (type === CHART.PIE) {
      this.$paintPie(g, w, bottom);
      return;
    }
    const {x1, x2, y1, y2} = this.$limits();
    const rows = gridSteps(y1, y2, Math.max(2, Math.floor(bottom / 40)));
    const left = 10 + Math.max(...rows.map((n) => g.measureText(yailNumberToString(n)).width), 8);
    const box = {left, right: w - 10, top: 8, bottom: bottom - 18};
    const X = (x) => box.left + (x - x1) / (x2 - x1) * (box.right - box.left);
    const Y = (y) => box.bottom - (y - y1) / (y2 - y1) * (box.bottom - box.top);
    g.fillStyle = ink;
    g.lineWidth = 1;
    g.strokeStyle = 'rgba(128, 128, 128, 0.35)';
    const line = (ax, ay, bx, by) => {
      g.beginPath();
      g.moveTo(ax, ay);
      g.lineTo(bx, by);
      g.stroke();
    };
    g.textAlign = 'right';
    g.textBaseline = 'middle';
    for (const n of rows) {
      g.fillText(yailNumberToString(n), box.left - 5, Y(n));
      if (v.GridEnabled) line(box.left, Y(n), box.right, Y(n));
    }
    g.textAlign = 'center';
    g.textBaseline = 'top';
    let steps = gridSteps(x1, x2, Math.max(2, Math.floor((box.right - box.left) / 50)));
    if (v.Labels.length || type === CHART.BAR) steps = steps.filter(Number.isInteger);
    for (const n of steps) {
      g.fillText(v.Labels.length ? Web.text(v.Labels[n - 1] ?? '') : yailNumberToString(n), X(n), box.bottom + 4);
      if (v.GridEnabled && type !== CHART.BAR) line(X(n), box.top, X(n), box.bottom);
    }
    g.strokeStyle = ink;
    line(box.left, box.top, box.left, box.bottom);
    line(box.left, box.bottom, box.right, box.bottom);

    g.save();
    g.beginPath();
    g.rect(box.left, box.top - 6, box.right - box.left + 6, box.bottom - box.top + 6);
    g.clip();
    const series = this.$series;
    series.forEach((data, i) => {
      if (type === CHART.BAR) this.$paintBars(g, data, i, series.length, X, Y);
      else this.$paintLine(g, data, type, X, Y);
    });
    for (const child of this.$children) child.$paintTrend?.(g, X, Y, x1, x2, box.left);
    g.restore();
  }
  $paintLegend(g, w, h, ink, type) {
    if (!this.$values.LegendEnabled) return h - 4;
    const names = type === CHART.PIE
        ? this.$series.flatMap((s) => s.$entries.map(([x], i) => [Web.text(x), s.$color(i)]))
        : this.$series.map((s) => [s.Label || 'Data', s.$color(0)]);
    let x = 10, y = h - 8;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    for (const [name, color] of names) {
      const width = 24 + g.measureText(name).width;
      if (x > 10 && x + width > w) { x = 10; y -= 15; }
      g.fillStyle = color;
      g.fillRect(x, y - 4, 9, 9);
      g.fillStyle = ink;
      g.fillText(name, x + 13, y);
      x += width;
    }
    return names.length ? y - 8 : h - 4;
  }
  $paintLine(g, data, type, X, Y) {
    const points = data.$points.map(([x, y], i) => ({x, y, i, px: X(x), py: Y(y)}));
    if (type !== CHART.SCATTER) points.sort((a, b) => a.x - b.x);
    this.$spots.push(...points.map((p) => ({...p, data})));
    g.strokeStyle = g.fillStyle = data.$color(0);
    if (type !== CHART.SCATTER && points.length) {
      const curved = Number(data.LineType) === 1, stepped = Number(data.LineType) === 2;
      g.lineWidth = 2;
      g.beginPath();
      points.forEach((p, i) => {
        const before = points[i - 1];
        if (!before) g.moveTo(p.px, p.py);
        else if (stepped) { g.lineTo(p.px, before.py); g.lineTo(p.px, p.py); }
        else if (curved) {
          const middle = (before.px + p.px) / 2;
          g.bezierCurveTo(middle, before.py, middle, p.py, p.px, p.py);
        } else g.lineTo(p.px, p.py);
      });
      g.stroke();
      if (type === CHART.AREA) {
        g.lineTo(points[points.length - 1].px, Y(0));
        g.lineTo(points[0].px, Y(0));
        g.globalAlpha = 0.35;
        g.fill();
        g.globalAlpha = 1;
      }
    }
    for (const p of points) this.$paintPoint(g, p, data, type);
  }
  $paintPoint(g, {px, py, i}, data, type) {
    const size = type === CHART.SCATTER ? 5 : 3;
    g.fillStyle = g.strokeStyle = data.$color(i);
    g.lineWidth = 2;
    g.beginPath();
    switch (type === CHART.SCATTER ? Number(data.PointShape) : 0) {
      case 1: g.rect(px - size, py - size, 2 * size, 2 * size); g.fill(); break;
      case 2:
        g.moveTo(px, py - size);
        g.lineTo(px + size, py + size);
        g.lineTo(px - size, py + size);
        g.fill();
        break;
      case 3:
        g.moveTo(px - size, py);
        g.lineTo(px + size, py);
        g.moveTo(px, py - size);
        g.lineTo(px, py + size);
        g.stroke();
        break;
      case 4:
        g.moveTo(px - size, py - size);
        g.lineTo(px + size, py + size);
        g.moveTo(px + size, py - size);
        g.lineTo(px - size, py + size);
        g.stroke();
        break;
      default: g.arc(px, py, size, 0, 2 * Math.PI); g.fill();
    }
  }
  $paintBars(g, data, index, count, X, Y) {
    const slot = (X(1) - X(0)) * 0.8, width = slot / count;
    data.$points.forEach(([x, y], i) => {
      const left = X(x) - slot / 2 + index * width;
      g.fillStyle = data.$color(i);
      g.fillRect(left, Math.min(Y(y), Y(0)), Math.max(width - 1, 1), Math.abs(Y(y) - Y(0)));
      this.$spots.push({x, y, i, data, px: left + width / 2, py: Y(y), rect: [left, width, Y(y), Y(0)]});
    });
  }
  $paintPie(g, w, h) {
    const series = this.$series, x = w / 2, y = h / 2, full = Math.max(Math.min(w, h) / 2 - 8, 5);
    const hole = full * (1 - Math.min(Math.max(this.$values.PieRadius ?? 100, 0), 100) / 100);
    series.forEach((data, ring) => {
      const outer = full - (full - hole) * ring / series.length;
      const inner = full - (full - hole) * (ring + 1) / series.length;
      const total = data.$entries.reduce((sum, [, n]) => sum + Math.abs(Number(n)), 0) || 1;
      let angle = -Math.PI / 2;
      data.$entries.forEach(([name, n], i) => {
        const next = angle + Math.abs(Number(n)) / total * 2 * Math.PI, middle = (angle + next) / 2;
        g.beginPath();
        g.arc(x, y, outer, angle, next);
        g.arc(x, y, inner, next, angle, true);
        g.closePath();
        g.fillStyle = data.$color(i);
        g.fill();
        g.strokeStyle = '#fff';
        g.lineWidth = 1;
        g.stroke();
        g.fillStyle = Web.color(data.DataLabelColor, '#000');
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        const at = (inner + outer) / 2;
        if (next - angle > 0.25) g.fillText(Web.text(Number(n)), x + at * Math.cos(middle), y + at * Math.sin(middle));
        this.$spots.push({x: Web.text(name), y: Number(n), i, data, slice: [x, y, inner, outer, angle, next]});
        angle = next;
      });
    });
  }
  $tap({offsetX, offsetY}) {
    let best = null, distance = 20;
    for (const spot of this.$spots) {
      let d = Infinity;
      if (spot.slice) {
        const [x, y, inner, outer, from, to] = spot.slice, r = Math.hypot(offsetX - x, offsetY - y);
        let angle = Math.atan2(offsetY - y, offsetX - x);
        if (angle < -Math.PI / 2) angle += 2 * Math.PI;
        if (r >= inner && r <= outer && angle >= from && angle < to) d = 0;
      } else if (spot.rect) {
        const [left, width, a, b] = spot.rect;
        if (offsetX >= left && offsetX <= left + width && offsetY >= Math.min(a, b) - 4
            && offsetY <= Math.max(a, b) + 4) d = 0;
      } else {
        d = Math.hypot(offsetX - spot.px, offsetY - spot.py);
      }
      if (d < distance) [best, distance] = [spot, d];
    }
    if (!best) return;
    this.$fire('EntryClick', best.data, best.x, best.y);
    best.data.$fire('EntryClick', best.x, best.y);
  }
});

const DEFAULT_SERIES = ['#3f51b5', '#e53935', '#43a047', '#fb8c00', '#8e24aa', '#00897b'];

Web.define('ChartData2D', class extends WebComponent {
  constructor(chart) {
    super(chart);
    chart.$children.push(this);
    this.$values.Colors = [];
    this.$entries = [];
    this.$marked = new Map();
  }
  $start() { this.$followSource(); }
  $changed(name) {
    if (/^(Source|DataSourceKey|DataFile|Spreadsheet|Web)/.test(name) && this.$ready) this.$followSource();
    this.$container.$redraw();
  }
  $color(i) {
    const {Colors, Color} = this.$values;
    if (this.$marked.has(i)) return Web.color(this.$marked.get(i), '#000');
    if (Colors.length) return Web.color(Colors[i % Colors.length], '#000');
    // The slices of a pie need different colors to be told apart.
    return Number(this.$container.Type) === CHART.PIE
        ? DEFAULT_SERIES[i % DEFAULT_SERIES.length] : Web.color(Color, '#000');
  }
  /** The entries as numbers. Text on the x axis counts 1, 2, 3 and so on. */
  get $points() {
    return this.$entries.map(([x, y], i) => [Number.isNaN(Number(x)) || x === '' ? i + 1 : Number(x), Number(y)])
        .filter(([, y]) => !Number.isNaN(y));
  }
  $setEntries(entries) {
    this.$entries = entries;
    this.$update();
  }
  $update() {
    this.$marked.clear();
    this.$container.$redraw();
    for (const child of this.$container.$children) child.$refit?.(this);
  }
  set ElementsFromPairs(text) {
    const values = Web.csvRow(text), entries = [];
    for (let i = 0; i + 1 < values.length; i += 2) entries.push([values[i], values[i + 1]]);
    if (entries.length) this.$setEntries(entries);
  }
  AddEntry(x, y) { this.$entries.push([x, y]); this.$update(); }
  $find(x, y) {
    return this.$entries.findIndex(([a, b]) => String(a) === String(x) && Number(b) === Number(y));
  }
  RemoveEntry(x, y) {
    const at = this.$find(x, y);
    if (at >= 0) this.$entries.splice(at, 1);
    this.$update();
  }
  DoesEntryExist(x, y) { return this.$find(x, y) >= 0; }
  Clear() { this.$setEntries([]); }
  GetAllEntries() { return this.$entries.map((entry) => [...entry]); }
  GetEntriesWithXValue(x) { return this.GetAllEntries().filter((e) => String(e[0]) === String(x)); }
  GetEntriesWithYValue(y) { return this.GetAllEntries().filter((e) => Number(e[1]) === Number(y)); }
  HighlightDataPoints(points, color) {
    for (const [x, y] of points) {
      const at = this.$find(x, y);
      if (at >= 0) this.$marked.set(at, color);
    }
    this.$container.$redraw();
  }
  ImportFromList(list) {
    this.$setEntries([...this.$entries, ...list.map((item, i) => Array.isArray(item) ? item.slice(0, 2) : [i + 1, item])]);
  }
  ImportFromTinyDB(db, tag) {
    const value = db.GetValue(tag, []);
    this.ImportFromList(value instanceof Map ? [...value] : [value].flat(0).flatMap((v) => Array.isArray(v) ? v : [v]));
  }
  ImportFromCloudDB(db, tag) {
    const value = db.$read?.(tag);
    if (Array.isArray(value)) this.ImportFromList(value);
  }
  $importColumns(xs, ys) {
    const size = Math.max(xs.length, ys.length);
    this.$setEntries(Array.from({length: size}, (_, i) => [xs.length ? xs[i] ?? '' : i + 1, ys.length ? ys[i] ?? '' : i + 1]));
  }
  ImportFromDataFile(file, x, y) { this.$importColumns(file.$column(x), file.$column(y)); }
  ImportFromSpreadsheet(sheet, x, y, useHeaders) {
    const [head = [], ...rest] = sheet.$rows || [];
    const column = (name) => {
      const at = useHeaders ? head.indexOf(name)
          : [...String(name).toUpperCase()].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;
      return at < 0 ? [] : (useHeaders ? rest : sheet.$rows || []).map((row) => row[at] ?? '');
    };
    this.$importColumns(column(x), column(y));
  }
  async ImportFromWeb(web, x, y) {
    try {
      const response = await Web.fetch(web.Url), text = await response.text();
      const [head = [], ...rows] = Web.csvTable(text);
      const column = (name) => head.includes(name) ? rows.map((row) => row[head.indexOf(name)] ?? '') : [];
      this.$importColumns(column(x), column(y));
    } catch (e) {
      Web.error(this, 'ImportFromWeb', 1101, 'Unable to get the chart data: ' + e.message);
    }
  }
  ChangeDataSource(source, key) {
    this.$values.Source = source;
    this.$values.DataSourceKey = key;
    this.$followSource(key);
  }
  RemoveDataSource() { this.$values.Source = null; }
  $followSource(key) {
    const v = this.$values, source = v.Source;
    if (!(source instanceof WebComponent)) return;
    const columns = String(key || '').split(',');
    if (source.$type === 'TinyDB') this.$reload(() => this.ImportFromTinyDB(source, v.DataSourceKey));
    if (source.$type === 'CloudDB') this.$reload(() => this.ImportFromCloudDB(source, v.DataSourceKey));
    if (source.$type === 'DataFile') {
      this.ImportFromDataFile(source, v.DataFileXColumn || columns[0], v.DataFileYColumn || columns[1] || '');
    }
    if (source.$type === 'Spreadsheet') {
      this.ImportFromSpreadsheet(source, v.SpreadsheetXColumn || columns[0],
          v.SpreadsheetYColumn || columns[1] || '', !!v.SpreadsheetUseHeaders);
    }
    if (source.$type === 'Web') this.ImportFromWeb(source, v.WebXColumn || columns[0], v.WebYColumn || columns[1] || '');
  }
  $reload(load) { this.$entries = []; load(); }
});

/** Called when a DataFile or Spreadsheet has new data. */
Web.dataChanged = function(source) {
  for (const component of Web.components) {
    if (component.$type === 'ChartData2D' && component.$values.Source === source) component.$followSource();
  }
};

/** Solves for a, b and c in y = a x² + b x + c. */
function fitQuadratic(xs, ys) {
  const s = (n, m = 0) => xs.reduce((sum, x, i) => sum + x ** n * ys[i] ** m, 0);
  const rows = [[s(4), s(3), s(2), s(2, 1)], [s(3), s(2), s(1), s(1, 1)], [s(2), s(1), xs.length, s(0, 1)]];
  for (let i = 0; i < 3; i++) {
    const best = [0, 1, 2].slice(i).reduce((a, b) => Math.abs(rows[b][i]) > Math.abs(rows[a][i]) ? b : a);
    [rows[i], rows[best]] = [rows[best], rows[i]];
    if (Math.abs(rows[i][i]) < 1e-12) return [0, 0, 0];
    for (let j = 0; j < 3; j++) {
      if (j === i) continue;
      const by = rows[j][i] / rows[i][i];
      rows[j] = rows[j].map((n, k) => n - by * rows[i][k]);
    }
  }
  return rows.map((row, i) => row[3] / row[i]);
}

Web.define('Trendline', class extends WebComponent {
  constructor(chart) {
    super(chart);
    chart.$children.push(this);
    this.$fit = null;
    for (const name of ['CorrelationCoefficient', 'ExponentialBase', 'ExponentialCoefficient',
      'LinearCoefficient', 'LogarithmCoefficient', 'LogarithmConstant', 'QuadraticCoefficient',
      'RSquared', 'YIntercept', 'XIntercepts']) this.$values[name] = NaN;
    Object.assign(this.$values, {Predictions: [], Results: new Map()});
  }
  $start() { this.$refit(this.$values.ChartData); }
  $changed() { if (this.$ready) this.$refit(this.$values.ChartData); }
  DisconnectFromChartData() {
    this.$values.ChartData = null;
    this.$fit = null;
    this.$container.$redraw();
  }
  $refit(data) {
    const v = this.$values;
    if (!data || data !== v.ChartData) return;
    this.$fit = null;
    const model = String(v.Model);
    const points = data.$points.filter(([x, y]) => model === 'Logarithmic' ? x > 0 : model === 'Exponential' ? y > 0 : true);
    const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
    if (xs.length < 2) return;
    const results = {};
    if (model === 'Quadratic') {
      const [a, b, c] = fitQuadratic(xs, ys), root = Math.sqrt(b * b - 4 * a * c);
      this.$fit = (x) => a * x * x + b * x + c;
      Object.assign(results, {QuadraticCoefficient: a, LinearCoefficient: b, YIntercept: c,
        XIntercepts: Number.isNaN(root) || !a ? NaN : root ? [(-b - root) / 2 / a, (-b + root) / 2 / a] : -b / 2 / a});
    } else if (model === 'Exponential') {
      const {slope, start} = fitLine(xs, ys.map(Math.log)), a = Math.exp(start), b = Math.exp(slope);
      this.$fit = (x) => a * b ** x;
      Object.assign(results, {ExponentialCoefficient: a, ExponentialBase: b, YIntercept: a});
    } else if (model === 'Logarithmic') {
      const {slope, start} = fitLine(xs.map(Math.log), ys);
      this.$fit = (x) => start + slope * Math.log(x);
      Object.assign(results, {LogarithmConstant: start, LogarithmCoefficient: slope,
        XIntercepts: Math.exp(-start / slope)});
    } else {
      const {slope, start, correlation} = fitLine(xs, ys);
      this.$fit = (x) => slope * x + start;
      Object.assign(results, {LinearCoefficient: slope, YIntercept: start,
        CorrelationCoefficient: correlation, XIntercepts: slope ? -start / slope : NaN});
    }
    const middle = mean(ys), total = ys.reduce((sum, y) => sum + (y - middle) ** 2, 0);
    results.RSquared = total ? 1 - ys.reduce((sum, y, i) => sum + (y - this.$fit(xs[i])) ** 2, 0) / total : 1;
    results.Predictions = xs.map(this.$fit);
    Object.assign(v, results);
    v.Results = new Map([['slope', results.LinearCoefficient], ['Yintercept', results.YIntercept],
      ['correlation coefficient', results.CorrelationCoefficient], ['r^2', results.RSquared],
      ['x^2', results.QuadraticCoefficient], ['a', results.ExponentialCoefficient ?? results.LogarithmConstant],
      ['b', results.ExponentialBase ?? results.LogarithmCoefficient], ['Xintercepts', results.XIntercepts],
      ['predictions', results.Predictions]].filter(([, value]) => value !== undefined));
    this.$container.$redraw();
    this.$fire('Updated', v.Results);
  }
  GetResultValue(name) {
    return this.$values.Results.get(name) ?? this.$values[name] ?? NaN;
  }
  $paintTrend(g, X, Y, x1, x2) {
    const v = this.$values, data = v.ChartData;
    if (!this.$fit || !v.Visible) return;
    const xs = data.$points.map((p) => p[0]);
    const from = v.Extend ? x1 : Math.min(...xs), to = v.Extend ? x2 : Math.max(...xs);
    g.strokeStyle = Web.color(v.Color, data.$color(0));
    g.lineWidth = Math.max(Number(v.StrokeWidth) || 1, 1);
    g.setLineDash({2: [8, 5], 3: [2, 3]}[Number(v.StrokeStyle)] || []);
    g.beginPath();
    for (let i = 0; i <= 80; i++) {
      const x = from + (to - from) * i / 80, y = this.$fit(x);
      if (Number.isFinite(y)) g.lineTo(X(x), Y(y));
    }
    g.stroke();
    g.setLineDash([]);
  }
});
