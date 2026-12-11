window.GlobeEngine = (function () {
  const R = 100;
  const DEG = Math.PI / 180;
  const CAMERA_MIN_Z = 112;
  const CAMERA_MAX_Z = 560;
  const CAMERA_HOME_Z = 320;
  const WORLD_ATLAS_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json';

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function visualScaleForCameraZ(z, options = {}) {
    const currentZ = Number(z) || CAMERA_HOME_Z;
    const close = clamp((CAMERA_HOME_Z - currentZ) / (CAMERA_HOME_Z - CAMERA_MIN_Z), 0, 1);
    const far = clamp((currentZ - CAMERA_HOME_Z) / (CAMERA_MAX_Z - CAMERA_HOME_Z), 0, 1);
    const closeBoost = Number.isFinite(Number(options.closeBoost)) ? Number(options.closeBoost) : 1.05;
    const farShrink = Number.isFinite(Number(options.farShrink)) ? Number(options.farShrink) : 0.5;
    const minFactor = Number.isFinite(Number(options.minFactor)) ? Number(options.minFactor) : 0.42;
    const maxFactor = Number.isFinite(Number(options.maxFactor)) ? Number(options.maxFactor) : 2.05;
    return clamp(1 + close * closeBoost - far * farShrink, minFactor, maxFactor);
  }

  const COMPACT_MARKER_ZOOM = {
    minFactor: 0.62,
    maxFactor: 3.35,
    farShrink: 0.22,
    closeBoost: 2.35,
  };

  function compactMarkerSize(value = 0.5) {
    return clamp(Number(value) || 0.5, 0.36, 0.71);
  }

  function compactLogMarkerSize(value, fallback = 0.5) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric) || numeric <= 0) return compactMarkerSize(fallback);
    return compactMarkerSize(0.36 + Math.log10(numeric + 10) * 0.065);
  }

  function isTodayUtc(ts) {
    const d = new Date(Number(ts) || Date.now());
    const now = new Date();
    return d.getUTCFullYear() === now.getUTCFullYear()
      && d.getUTCMonth() === now.getUTCMonth()
      && d.getUTCDate() === now.getUTCDate();
  }


  function wrapLon(lon) {
    return ((lon + 540) % 360) - 180;
  }

  function offsetLatLon(lat, lon, distDeg, angle) {
    const dlat = distDeg * Math.cos(angle);
    const dlon = distDeg * Math.sin(angle) / Math.max(0.2, Math.cos(lat * DEG));
    return {
      lat: clamp(lat + dlat, -85, 85),
      lon: wrapLon(lon + dlon),
    };
  }

  function latLonToVec3(lat, lon, r = R) {
    const phi = (90 - lat) * DEG;
    const theta = (lon + 180) * DEG;
    return new THREE.Vector3(
      -r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta)
    );
  }

  function routePosition(flight) {
    const explicitHeading = Number(flight.heading);
    if (Number.isFinite(Number(flight.lat)) && Number.isFinite(Number(flight.lon))) {
      return {
        lat: Number(flight.lat),
        lon: Number(flight.lon),
        heading: Number.isFinite(explicitHeading) ? explicitHeading : null,
        live: true,
      };
    }

    if (!flight.origin || !flight.dest) return null;

    const progress = Number.isFinite(Number(flight.progress)) ? Number(flight.progress) : 0;
    const t = ((progress % 1) + 1) % 1;
    const dLat = Number(flight.dest.lat) - Number(flight.origin.lat);
    const dLon = Number(flight.dest.lon) - Number(flight.origin.lon);
    const heading = (Math.atan2(dLon, dLat) / DEG + 360) % 360;
    return {
      lat: Number(flight.origin.lat) + (Number(flight.dest.lat) - Number(flight.origin.lat)) * t,
      lon: Number(flight.origin.lon) + (Number(flight.dest.lon) - Number(flight.origin.lon)) * t,
      heading,
      live: false,
      progress: t,
    };
  }

  function offsetLatLonByHeading(lat, lon, headingDeg, distanceDeg = 0.42) {
    const heading = Number(headingDeg) * DEG;
    if (!Number.isFinite(heading)) return { lat, lon };
    const nextLat = Math.max(-89.5, Math.min(89.5, Number(lat) + Math.cos(heading) * distanceDeg));
    const lonScale = Math.max(0.25, Math.cos(Number(lat) * DEG));
    let nextLon = Number(lon) + (Math.sin(heading) * distanceDeg) / lonScale;
    if (nextLon > 180) nextLon -= 360;
    if (nextLon < -180) nextLon += 360;
    return { lat: nextLat, lon: nextLon };
  }

  function normalizePolygonForFill(poly) {
    const lons = poly.map(p => Number(p[1]));
    const min = Math.min(...lons);
    const max = Math.max(...lons);
    const crossesDateLine = max - min > 180;

    return {
      crossesDateLine,
      points: poly.map(([lat, lon]) => [
        Number(lat),
        crossesDateLine && Number(lon) < 0 ? Number(lon) + 360 : Number(lon),
      ]),
    };
  }

  function pointInPolygon(lat, lon, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const yi = poly[i][0];
      const xi = poly[i][1];
      const yj = poly[j][0];
      const xj = poly[j][1];
      const intersects = ((yi > lat) !== (yj > lat)) &&
        (lon < ((xj - xi) * (lat - yi)) / (yj - yi || 0.000001) + xi);
      if (intersects) inside = !inside;
    }
    return inside;
  }

  function pushSphereQuad(vertices, lat, lon, step, radius) {
    const pad = step * 0.48;
    const corners = [
      latLonToVec3(lat - pad, lon - pad, radius),
      latLonToVec3(lat - pad, lon + pad, radius),
      latLonToVec3(lat + pad, lon + pad, radius),
      latLonToVec3(lat + pad, lon - pad, radius),
    ];
    [0, 1, 2, 0, 2, 3].forEach(i => {
      vertices.push(corners[i].x, corners[i].y, corners[i].z);
    });
  }

  function featureCollectionToRings(collection) {
    const rings = [];
    (collection?.features || []).forEach(feature => {
      const geometry = feature.geometry;
      if (!geometry) return;

      const polygons = geometry.type === 'Polygon'
        ? [geometry.coordinates]
        : geometry.type === 'MultiPolygon'
          ? geometry.coordinates
          : [];

      polygons.forEach(polygon => {
        const outer = polygon[0];
        if (!outer || outer.length < 4) return;
        rings.push({
          name: feature.properties?.name || feature.properties?.name_long || 'land',
          iso: feature.properties?.iso_a3 || feature.properties?.adm0_a3 || feature.id,
          points: outer.map(([lon, lat]) => [lat, lon]),
        });
      });
    });
    return rings;
  }

  function localCoastlineRings() {
    return Object.entries(window.COASTLINES || {}).map(([name, points]) => ({ name, points }));
  }

  function angularDistance(a, b) {
    const av = latLonToVec3(Number(a[0]), Number(a[1]), 1).normalize();
    const bv = latLonToVec3(Number(b[0]), Number(b[1]), 1).normalize();
    return av.angleTo(bv);
  }

  function splitLandLineSegments(poly, maxRadians = 0.62) {
    const segments = [];
    let segment = [];

    (poly || []).forEach(point => {
      if (
        segment.length &&
        (!Number.isFinite(Number(point[0])) ||
          !Number.isFinite(Number(point[1])) ||
          angularDistance(segment[segment.length - 1], point) > maxRadians)
      ) {
        if (segment.length > 1) segments.push(segment);
        segment = [];
      }
      if (Number.isFinite(Number(point[0])) && Number.isFinite(Number(point[1]))) {
        segment.push(point);
      }
    });

    if (segment.length > 1) segments.push(segment);
    return segments;
  }

  function ringsToFeatureLike(rings) {
    return (rings || []).map(({ name, points }) => ({
      name,
      coordinates: [points.map(([lat, lon]) => [Number(lon), Number(lat)])],
    }));
  }

  function drawRingOnTexture(ctx, ring, width, height, stroke = false) {
    const coords = ring.coordinates?.[0] || [];
    if (coords.length < 3) return;
    const points = [];
    let previousX = null;

    coords.forEach(([lon, lat], index) => {
      const x = ((Number(lon) + 180) / 360) * width;
      let unwrappedX = x;
      const y = ((90 - Number(lat)) / 180) * height;
      if (previousX !== null) {
        while (unwrappedX - previousX > width * 0.5) unwrappedX -= width;
        while (previousX - unwrappedX > width * 0.5) unwrappedX += width;
      }
      points.push([unwrappedX, y]);
      previousX = unwrappedX;
    });

    [-width, 0, width].forEach(offset => {
      ctx.beginPath();
      ctx.moveTo(points[0][0] + offset, points[0][1]);
      points.slice(1).forEach(([x, y]) => ctx.lineTo(x + offset, y));
      ctx.closePath();
      ctx.fill();
      if (stroke) ctx.stroke();
    });
  }

  function buildFilledRingMesh(ring, color, opacity, kind, data, radius = R * 1.019) {
    const poly = ring.points || [];
    if (poly.length < 3) return null;
    const normalized = normalizePolygonForFill(poly);
    const lats = normalized.points.map(p => p[0]);
    const lons = normalized.points.map(p => p[1]);
    const minLat = Math.max(-82, Math.floor(Math.min(...lats)));
    const maxLat = Math.min(84, Math.ceil(Math.max(...lats)));
    const minLon = Math.floor(Math.min(...lons));
    const maxLon = Math.ceil(Math.max(...lons));
    const step = Math.max(1.5, Math.min(4, Math.max(maxLat - minLat, maxLon - minLon) / 20));
    const vertices = [];

    for (let lat = minLat; lat <= maxLat; lat += step) {
      for (let lon = minLon; lon <= maxLon; lon += step) {
        if (!pointInPolygon(lat, lon, normalized.points)) continue;
        const renderLon = normalized.crossesDateLine && lon > 180 ? lon - 360 : lon;
        pushSphereQuad(vertices, lat, renderLon, step, radius);
      }
    }
    if (!vertices.length) return null;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthTest: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.renderOrder = 2;
    mesh.userData = { layer: 'diplomacy', kind, data };
    return mesh;
  }

  function buildLatLonPatchMesh(bounds, color, opacity, kind, data, radius = R * 1.021) {
    const [southRaw, westRaw, northRaw, eastRaw] = bounds || [];
    const south = Number(southRaw);
    const west = Number(westRaw);
    const north = Number(northRaw);
    const east = Number(eastRaw);
    if (![south, west, north, east].every(Number.isFinite)) return null;

    const latSpan = Math.max(0.4, Math.abs(north - south));
    const lonSpan = Math.max(0.4, Math.abs(east - west));
    const step = Math.max(0.6, Math.min(3, Math.max(latSpan, lonSpan) / 6));
    const vertices = [];

    for (let lat = Math.min(south, north); lat < Math.max(south, north); lat += step) {
      for (let lon = Math.min(west, east); lon < Math.max(west, east); lon += step) {
        const lat2 = Math.min(lat + step, Math.max(south, north));
        const lon2 = Math.min(lon + step, Math.max(west, east));
        const corners = [
          latLonToVec3(lat, lon, radius),
          latLonToVec3(lat, lon2, radius),
          latLonToVec3(lat2, lon2, radius),
          latLonToVec3(lat2, lon, radius),
        ];
        [0, 1, 2, 0, 2, 3].forEach(i => vertices.push(corners[i].x, corners[i].y, corners[i].z));
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthTest: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.renderOrder = 2;
    mesh.userData = { layer: 'conflicts', kind, data };
    return mesh;
  }

  function makeMarkerTexture(kind, color, options = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 64, 64);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    if (kind === 'quake') {
      const rings = Math.max(1, Math.min(8, Math.floor(Number(options.rings || 1))));
      ctx.strokeStyle = color;
      for (let i = 1; i <= rings; i++) {
        ctx.globalAlpha = 1 - (i - 1) * 0.08;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(32, 32, 5 + i * 4.2, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (kind === 'spiral') {
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let i = 0; i < 90; i++) {
        const t = i / 89;
        const angle = t * Math.PI * 5.2;
        const radius = 3 + t * 24;
        const x = 32 + Math.cos(angle) * radius;
        const y = 32 + Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(32, 32, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'flight') {
      ctx.shadowColor = color;
      ctx.shadowBlur = 5;
      ctx.beginPath();
      ctx.moveTo(32, 9);
      ctx.lineTo(49, 51);
      ctx.lineTo(32, 42);
      ctx.lineTo(15, 51);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255,255,255,0.78)';
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (kind === 'selection') {
      ctx.strokeStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 5;
      ctx.strokeRect(7, 7, 50, 50);
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = color;
      ctx.fillRect(10, 10, 44, 44);
      ctx.globalAlpha = 1;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.62;
      ctx.beginPath();
      ctx.moveTo(32, 5);
      ctx.lineTo(32, 18);
      ctx.moveTo(32, 46);
      ctx.lineTo(32, 59);
      ctx.moveTo(5, 32);
      ctx.lineTo(18, 32);
      ctx.moveTo(46, 32);
      ctx.lineTo(59, 32);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    } else if (kind === 'vessel') {
      ctx.beginPath();
      ctx.moveTo(32, 7);
      ctx.bezierCurveTo(49, 12, 54, 26, 47, 46);
      ctx.bezierCurveTo(40, 55, 24, 55, 17, 46);
      ctx.bezierCurveTo(10, 26, 15, 12, 32, 7);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(32, 12);
      ctx.lineTo(32, 49);
      ctx.stroke();
    } else if (kind === 'news' || kind === 'diplomacy' || kind === 'militaryBase' || kind === 'militaryShip' || kind === 'dataCenter') {
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.arc(32, 32, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.92;
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(32, 32, 25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = color;
      ctx.font = 'bold 36px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      const label = kind === 'news' ? 'N' : kind === 'diplomacy' ? 'D' : kind === 'militaryShip' ? 'm' : kind === 'dataCenter' ? 'C' : 'M';
      ctx.fillText(label, 32, 34);
      ctx.shadowBlur = 0;
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }

  function makeGlowTexture(color) {
    const canvas = document.createElement('canvas');
    canvas.width = 96;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');
    const glow = ctx.createRadialGradient(48, 48, 1, 48, 48, 42);
    glow.addColorStop(0, '#ffffff');
    glow.addColorStop(0.16, color);
    glow.addColorStop(0.48, color);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 96, 96);
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }

  function pointOnVectorPath(points, progress) {
    if (!points || points.length < 2) return null;
    const scaled = (((Number(progress) || 0) % 1 + 1) % 1) * (points.length - 1);
    const index = Math.min(points.length - 2, Math.floor(scaled));
    return points[index].clone().lerp(points[index + 1], scaled - index);
  }

  function makeTextTexture(lines, color = '#cfe2ff') {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = 'bold 18px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(2, 10, 18, 0.62)';
    ctx.fillRect(0, 9, canvas.width, 78);
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.55;
    ctx.strokeRect(1, 10, canvas.width - 2, 76);
    ctx.globalAlpha = 1;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 7;
    ctx.fillText(String(lines[0] || '').toUpperCase(), 14, 34);
    ctx.font = '15px Arial, sans-serif';
    ctx.shadowBlur = 4;
    ctx.fillText(String(lines[1] || '').toUpperCase(), 14, 62);
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }

  function interpolatePath(path, progress, dir = 1) {
    if (!path || path.length < 2) return null;
    const segments = [];
    let total = 0;

    for (let i = 0; i < path.length - 1; i++) {
      const a = path[i];
      const b = path[i + 1];
      const length = Math.hypot(Number(b[0]) - Number(a[0]), Number(b[1]) - Number(a[1]));
      segments.push({ a, b, length });
      total += length;
    }

    let target = (((progress % 1) + 1) % 1) * total;
    if (dir < 0) target = total - target;

    for (const segment of segments) {
      if (target > segment.length) {
        target -= segment.length;
        continue;
      }
      const t = segment.length ? target / segment.length : 0;
      const lat = Number(segment.a[0]) + (Number(segment.b[0]) - Number(segment.a[0])) * t;
      const lon = Number(segment.a[1]) + (Number(segment.b[1]) - Number(segment.a[1])) * t;
      const heading = Math.atan2(Number(segment.b[1]) - Number(segment.a[1]), Number(segment.b[0]) - Number(segment.a[0]));
      return { lat, lon, heading };
    }

    const last = path[path.length - 1];
    return { lat: Number(last[0]), lon: Number(last[1]), heading: 0 };
  }

  function isMilitaryVessel(vessel) {
    const text = [vessel?.type, vessel?.function, vessel?.country, vessel?.name, vessel?.id]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return /\b(military|naval|navy|carrier|patrol|surface group|task group)\b/.test(text);
  }

  function makeMaterial(color, opacity = 1) {
    return new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthTest: true,
      depthWrite: false,
    });
  }

  function GlobeEngine(container, theme) {
    this.container = container;
    this.theme = theme;
    this.currentZ = CAMERA_HOME_Z;
    this.rotationY = 0.3;
    this.rotationX = 0.15;
    this.autoSpin = true;
    this.layerGroups = {};
    this.layerOpacity = {};
    this.pickables = [];
    this.flightObjects = [];
    this.vesselObjects = [];
    this.pulseLines = [];
    this.cyberPackets = [];
    this.zoomAdaptiveObjects = [];
    this.maxFlightMarkers = 5000;
    this.maxTrackedObjects = 5000;
    this.markerMaterials = {};
    this.markerTextures = {};
    this.surfaceTexture = null;
    this.selectedDiplomacyCode = null;
    this.focusAnim = null;
    this.pickHandler = null;
    this.lastLiveData = window.MOCK_DATA || {};
    this.mapLandRings = localCoastlineRings();
    this.mapCountryRings = [];
    this._init();
  }

  GlobeEngine.prototype._init = function () {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, w / h, 1, 10000);
    this.camera.position.set(0, 0, this.currentZ);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.container.appendChild(this.renderer.domElement);

    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.selectionGroup = new THREE.Group();
    this.root.add(this.selectionGroup);

    this._buildGlow();
    this._buildCore();
    this._buildGrid();
    this._buildLandmasses();
    this._ensureLayerGroups();
    this._setupControls();
    this._setupResize();
    this._loadMapSource();
    this._animate();
  };

  GlobeEngine.prototype._ensureLayerGroups = function () {
    ['diplomacy', 'geographic', 'climate', 'news', 'logistics', 'flights', 'cyber', 'military', 'conflicts', 'dataCenters']
      .forEach(id => {
        if (!this.layerGroups[id]) {
          const group = new THREE.Group();
          group.visible = false;
          this.layerGroups[id] = group;
          this.root.add(group);
        }
      });
    this.flightGroup = this.layerGroups.flights;
  };

  GlobeEngine.prototype._buildGlow = function () {
    this.glowMesh = new THREE.Mesh(
      new THREE.SphereGeometry(R * 1.08, 64, 64),
      new THREE.MeshBasicMaterial({
        color: this.theme.glow || '#1a4d8f',
        transparent: true,
        opacity: 0.12,
        side: THREE.BackSide,
      })
    );
    this.scene.add(this.glowMesh);
  };

  GlobeEngine.prototype._buildCore = function () {
    this.surfaceTexture = this._makeSurfaceTexture();
    this.depthMaskMesh = new THREE.Mesh(
      new THREE.SphereGeometry(R, 64, 64),
      new THREE.MeshBasicMaterial({
        colorWrite: false,
        depthTest: true,
        depthWrite: true,
      })
    );
    this.depthMaskMesh.renderOrder = -1;
    this.root.add(this.depthMaskMesh);

    this.coreMesh = new THREE.Mesh(
      new THREE.SphereGeometry(R, 64, 64),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        map: this.surfaceTexture,
        transparent: false,
        opacity: 1,
        depthTest: true,
        depthWrite: true,
      })
    );
    this.coreMesh.renderOrder = 0;
    this.root.add(this.coreMesh);
  };

  GlobeEngine.prototype._buildGrid = function () {
    this.grid = new THREE.Group();
    const mat = new THREE.LineBasicMaterial({
      color: this.theme.grid || '#1e4f86',
      transparent: true,
      opacity: 0.36,
      depthTest: true,
      depthWrite: false,
    });

    for (let lat = -60; lat <= 60; lat += 30) {
      const pts = [];
      for (let lon = -180; lon <= 180; lon += 4) pts.push(latLonToVec3(lat, lon, R * 1.004));
      this.grid.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
    }

    for (let lon = -180; lon < 180; lon += 30) {
      const pts = [];
      for (let lat = -85; lat <= 85; lat += 4) pts.push(latLonToVec3(lat, lon, R * 1.004));
      this.grid.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
    }

    this.root.add(this.grid);
  };

  GlobeEngine.prototype._loadMapSource = async function () {
    if (!window.topojson) return;
    try {
      const world = await fetch(WORLD_ATLAS_URL).then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      });
      const land = window.topojson.feature(world, world.objects.land);
      const countries = window.topojson.feature(world, world.objects.countries);
      this.mapLandRings = featureCollectionToRings(land);
      this.mapCountryRings = featureCollectionToRings(countries);

      this.root.remove(this.depthMaskMesh);
      this.root.remove(this.coreMesh);
      this.root.remove(this.landmasses);
      this._buildCore();
      this._buildLandmasses();
      this.updateLiveData(this.lastLiveData);
    } catch (error) {
      console.warn('Natural Earth map source unavailable; using local coastline fallback.', error);
    }
  };

  GlobeEngine.prototype._buildLandmasses = function () {
    this.landmasses = new THREE.Group();
    const coastMat = new THREE.LineBasicMaterial({
      color: this.theme.land || '#5ea9ff',
      transparent: true,
      opacity: 0.95,
      depthTest: true,
      depthWrite: false,
    });
    const shelfMat = new THREE.LineBasicMaterial({
      color: this.theme.gridStrong || this.theme.land || '#5ea9ff',
      transparent: true,
      opacity: 0.25,
      depthTest: true,
      depthWrite: false,
    });

    (this.mapLandRings || localCoastlineRings()).forEach(({ name, points: poly }) => {
      splitLandLineSegments(poly).forEach(segment => {
        const shouldClose = segment.length > 2 && angularDistance(segment[0], segment[segment.length - 1]) < 0.08;
        const pts = segment.map(([lat, lon]) => latLonToVec3(lat, lon, R * 1.012));
        if (shouldClose) pts.push(pts[0].clone());
        this.landmasses.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), coastMat));

        const shelfPts = segment.map(([lat, lon]) => latLonToVec3(lat, lon, R * 1.018));
        if (shouldClose) shelfPts.push(shelfPts[0].clone());
        this.landmasses.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(shelfPts), shelfMat));
      });
    });

    this.root.add(this.landmasses);
  };

  GlobeEngine.prototype._makeSurfaceTexture = function () {
    const width = 2048;
    const height = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    const ocean = this.theme.surfaceWater || this.theme.core || '#031222';
    const land = this.theme.surfaceLand || this.theme.landFill || '#536d78';
    const coast = this.theme.land || this.theme.gridStrong || '#8bd3ff';
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = land;

    ringsToFeatureLike(this.mapLandRings || localCoastlineRings()).forEach(ring => {
      drawRingOnTexture(ctx, ring, width, height, false);
    });

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  };

  GlobeEngine.prototype._disposeObjectResources = function (obj) {
    obj.traverse(child => {
      if (child.userData?.preserveResources) return;
      child.geometry?.dispose?.();
      if (Array.isArray(child.material)) {
        child.material.forEach(mat => mat?.dispose?.());
      } else {
        child.material?.dispose?.();
      }
    });
  };

  GlobeEngine.prototype._clearGroup = function (id) {
    const group = this.layerGroups[id];
    if (!group) return;
    this._disposeObjectResources(group);
    group.clear();
    if (id === 'cyber') {
      this.pulseLines = [];
      this.cyberPackets = [];
    }
    this.pickables = this.pickables.filter(p => p.userData.layer !== id);
    this.zoomAdaptiveObjects = (this.zoomAdaptiveObjects || []).filter(p => p.userData?.layer !== id);
    if (this._pointSlots) this._resetPointSlots(id);
  };

  GlobeEngine.prototype._getMarkerMaterial = function (kind, color, opacity = 1) {
    const key = `${kind}:${color}`;
    if (!this.markerMaterials[key]) {
      this.markerMaterials[key] = new THREE.SpriteMaterial({
        map: makeMarkerTexture(kind, color),
        color: 0xffffff,
        transparent: true,
        opacity,
        depthTest: true,
        depthWrite: false,
      });
    } else {
      this.markerMaterials[key].opacity = opacity;
    }
    return this.markerMaterials[key];
  };

  GlobeEngine.prototype.clearSelectionHighlight = function () {
    if (!this.selectionGroup) return;
    this._disposeObjectResources(this.selectionGroup);
    this.selectionGroup.clear();
  };

  GlobeEngine.prototype.highlightPoint = function (lat, lon, color = '#ffffff') {
    if (!Number.isFinite(Number(lat)) || !Number.isFinite(Number(lon))) return;
    this.clearSelectionHighlight();
    const key = `selection:${color}`;
    if (!this.markerTextures[key]) this.markerTextures[key] = makeMarkerTexture('selection', color);
    const material = new THREE.SpriteMaterial({
      map: this.markerTextures[key],
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      depthTest: true,
      depthWrite: false,
    });
    const marker = new THREE.Sprite(material);
    marker.position.copy(latLonToVec3(Number(lat), Number(lon), R + 3.2));
    marker.scale.set(9.0, 9.0, 1);
    marker.renderOrder = 7;
    marker.userData = { kind: 'selection-highlight', pulse: 0, baseScale: 9.0 };
    this.selectionGroup.add(marker);
  };

  GlobeEngine.prototype._makeFlightMaterial = function (color, opacity = 1, heading = 0) {
    const key = `flight:${color}`;
    if (!this.markerTextures[key]) this.markerTextures[key] = makeMarkerTexture('flight', color);
    return new THREE.SpriteMaterial({
      map: this.markerTextures[key],
      color: 0xffffff,
      transparent: true,
      opacity,
      depthTest: true,
      depthWrite: false,
      rotation: -Number(heading || 0) * DEG,
    });
  };

  GlobeEngine.prototype._getFlightPickGeometry = function () {
    if (!this.flightPickGeometry) this.flightPickGeometry = new THREE.SphereGeometry(0.46, 6, 6);
    return this.flightPickGeometry;
  };

  GlobeEngine.prototype._getFlightPickMaterial = function () {
    if (!this.flightPickMaterial) {
      this.flightPickMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.01,
        colorWrite: false,
        depthTest: true,
        depthWrite: false,
      });
    }
    return this.flightPickMaterial;
  };

  GlobeEngine.prototype._getQuakeMaterial = function (color, rings, opacity = 1) {
    const key = `quake:${color}:${rings}`;
    if (!this.markerMaterials[key]) {
      this.markerMaterials[key] = new THREE.SpriteMaterial({
        map: makeMarkerTexture('quake', color, { rings }),
        color: 0xffffff,
        transparent: true,
        opacity,
        depthTest: true,
        depthWrite: false,
      });
    } else {
      this.markerMaterials[key].opacity = opacity;
    }
    return this.markerMaterials[key];
  };


  GlobeEngine.prototype._resetPointSlots = function (layer) {
    if (!this._pointSlots) this._pointSlots = Object.create(null);
    this._pointSlots[layer] = new Set();
  };

  GlobeEngine.prototype._deconflictLatLon = function (layer, lat, lon, minSepDeg) {
    const sep = Number.isFinite(minSepDeg) && minSepDeg > 0 ? minSepDeg : 0.62;
    if (!this._pointSlots) this._pointSlots = Object.create(null);
    if (!this._pointSlots[layer]) this._pointSlots[layer] = new Set();
    const slots = this._pointSlots[layer];
    const slotKey = (la, lo) => `${Math.round(la / sep)}:${Math.round(lo / sep)}`;
    const la0 = Number(lat);
    const lo0 = Number(lon);
    let key = slotKey(la0, lo0);
    if (!slots.has(key)) {
      slots.add(key);
      return { lat: la0, lon: lo0 };
    }
    for (let i = 1; i <= 96; i++) {
      const ang = i * 2.399963229728653;
      const rad = sep * Math.sqrt(i);
      const p = offsetLatLon(la0, lo0, rad, ang);
      key = slotKey(p.lat, p.lon);
      if (!slots.has(key)) {
        slots.add(key);
        return p;
      }
    }
    slots.add(key);
    return { lat: la0, lon: lo0 };
  };

  GlobeEngine.prototype._addSpritePoint = function (layer, lat, lon, material, width, height, kind, data, radius = R + 1.4) {
    if (!Number.isFinite(Number(lat)) || !Number.isFinite(Number(lon))) return null;
    const size = Math.max(Number(width) || 0.5, Number(height) || 0.5);
    const minSep = Math.max(0.62, (size * 1.45 / R) * (180 / Math.PI));
    const placed = this._deconflictLatLon(layer, Number(lat), Number(lon), minSep);
    const mesh = new THREE.Sprite(material);
    mesh.position.copy(latLonToVec3(placed.lat, placed.lon, radius));
    mesh.scale.set(width, height, 1);
    mesh.renderOrder = 2;
    mesh.userData = { layer, kind, data, preserveResources: true, trueLat: Number(lat), trueLon: Number(lon) };
    this.layerGroups[layer].add(mesh);
    this.pickables.push(mesh);
    this.registerZoomAdaptiveObject?.(mesh, {
      baseX: width,
      baseY: height,
      ...COMPACT_MARKER_ZOOM,
    });
    return mesh;
  };

  GlobeEngine.prototype._addTextLabel = function (layer, lat, lon, lines, color, width = 12, height = 4.5) {
    if (!Number.isFinite(Number(lat)) || !Number.isFinite(Number(lon))) return null;
    const texture = makeTextTexture(lines, color);
    const material = new THREE.SpriteMaterial({
      map: texture,
      color: 0xffffff,
      transparent: true,
      opacity: this.layerOpacity[layer] ?? 1,
      depthTest: true,
      depthWrite: false,
    });
    const mesh = new THREE.Sprite(material);
    mesh.position.copy(latLonToVec3(Number(lat) + 1.1, Number(lon) + 1.6, R + 2.6));
    mesh.scale.set(width, height, 1);
    mesh.renderOrder = 4;
    mesh.userData = { layer, kind: 'label' };
    this.layerGroups[layer].add(mesh);
    return mesh;
  };

  GlobeEngine.prototype._addPoint = function (layer, lat, lon, color, size, kind, data) {
    if (!Number.isFinite(Number(lat)) || !Number.isFinite(Number(lon))) return null;
    const markerSize = Number(size) || 0.4;
    const minSep = Math.max(0.45, (markerSize * 2.6 / R) * (180 / Math.PI));
    const placed = this._deconflictLatLon(layer, Number(lat), Number(lon), minSep);
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(size, 10, 10),
      makeMaterial(color, this.layerOpacity[layer] ?? 1)
    );
    mesh.position.copy(latLonToVec3(placed.lat, placed.lon, R + 1.4));
    mesh.renderOrder = 2;
    mesh.userData = { layer, kind, data };
    this.layerGroups[layer].add(mesh);
    this.pickables.push(mesh);
    this.registerZoomAdaptiveObject?.(mesh, {
      baseX: 1,
      baseY: 1,
      baseZ: 1,
      ...COMPACT_MARKER_ZOOM,
    });
    return mesh;
  };

  GlobeEngine.prototype._addLine = function (layer, coords, color, opacity = 0.7) {
    const pts = coords
      .filter(p => Number.isFinite(Number(p[0])) && Number.isFinite(Number(p[1])))
      .map(([lat, lon]) => latLonToVec3(Number(lat), Number(lon), R + 1.1));
    if (pts.length < 2) return;
    this.layerGroups[layer].add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthTest: true, depthWrite: false })
    ));
  };

  GlobeEngine.prototype._addArc = function (layer, origin, target, color, opacity = 0.34) {
    if (!origin || !target) return;
    if (!Number.isFinite(Number(origin.lat)) || !Number.isFinite(Number(origin.lon))) return;
    if (!Number.isFinite(Number(target.lat)) || !Number.isFinite(Number(target.lon))) return;

    const start = latLonToVec3(Number(origin.lat), Number(origin.lon), 1).normalize();
    const end = latLonToVec3(Number(target.lat), Number(target.lon), 1).normalize();
    const distance = start.angleTo(end);
    const lift = Math.max(8, Math.min(28, distance * 16));
    const pts = [];

    for (let i = 0; i <= 32; i++) {
      const t = i / 32;
      const eased = Math.sin(Math.PI * t);
      const v = start.clone().lerp(end, t).normalize();
      pts.push(v.multiplyScalar(R + 1.8 + eased * lift));
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(pts);
    const material = layer === 'cyber'
      ? new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: Math.max(0.1, Math.min(0.32, opacity * 0.56)),
        depthTest: true,
        depthWrite: false,
      })
      : new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthTest: true, depthWrite: false });
    const line = new THREE.Line(geometry, material);
    if (layer === 'cyber') {
      line.userData.flowSpeed = 16 + Math.random() * 7;
      this.pulseLines.push(line);
      const packetTextureKey = `cyber-packet:${color}`;
      if (!this.markerTextures[packetTextureKey]) this.markerTextures[packetTextureKey] = makeGlowTexture(color);
      for (let i = 0; i < 2; i++) {
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
          map: this.markerTextures[packetTextureKey],
          color: 0xffffff,
          transparent: true,
          opacity: 0.66,
          depthTest: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }));
        sprite.scale.set(0.5, 0.5, 1);
        sprite.renderOrder = 12;
        sprite.position.copy(pointOnVectorPath(pts, i / 2) || pts[0]);
        sprite.userData = { layer: 'cyber', kind: 'cyber-packet', baseScale: 0.5 };
        this.layerGroups.cyber.add(sprite);
        this.cyberPackets.push({
          sprite,
          points: pts,
          progress: i / 2 + Math.random() * 0.08,
          speed: 0.14 + Math.random() * 0.08,
          phase: Math.random() * Math.PI * 2,
          baseScale: 0.5,
        });
      }
    }
    line.renderOrder = 3;
    this.layerGroups[layer].add(line);
  };

  GlobeEngine.prototype._renderDiplomacy = function (countries) {
    const selected = countries.find(c => c.code === this.selectedDiplomacyCode);
    const allies = new Set(selected?.allies || []);
    const adversaries = new Set(selected?.adversaries || []);
    const selectedBlocs = new Set(selected?.blocs || []);
    const natoHub = { lat: 50.88, lon: 4.42, name: 'NATO HQ' };
    const bricsHub = { lat: 28.61, lon: 77.21, name: 'BRICS 2026 Presidency' };
    const shouldShowNato = selected && selectedBlocs.has('NATO');
    const shouldShowBrics = selected && selectedBlocs.has('BRICS');
    const natoMembers = (countries || []).filter(c => (c.blocs || []).includes('NATO'));
    const bricsMembers = (countries || []).filter(c => (c.blocs || []).includes('BRICS'));

    if (shouldShowNato) {
      natoMembers.forEach(country => {
        const origin = selected && selectedBlocs.has('NATO') ? selected : natoHub;
        if (origin.code !== country.code) this._addArc('diplomacy', origin, country, '#5aa8ff', 0.24);
      });
    }
    if (shouldShowBrics) {
      bricsMembers.forEach(country => {
        const origin = selected && selectedBlocs.has('BRICS') ? selected : bricsHub;
        if (origin.code !== country.code) this._addArc('diplomacy', origin, country, '#f5b142', 0.28);
      });
    }

    (countries || []).forEach(country => {
      const rings = (this.mapCountryRings || []).filter(ring => ring.iso === country.code);
      rings.forEach(ring => {
        const pickMesh = buildFilledRingMesh(ring, '#ffffff', 0.001, 'diplomacy', country, R * 1.024);
        if (pickMesh) {
          pickMesh.material.colorWrite = false;
          this.layerGroups.diplomacy.add(pickMesh);
          this.pickables.push(pickMesh);
        }
      });

      let color = '#7a94b8';
      let fillColor = null;
      let size = 0.5;
      if (country.code === selected?.code) {
        color = '#7bd6a8';
        fillColor = '#1fbf75';
        size = 0.71;
      } else if (allies.has(country.code)) {
        color = '#7bd6a8';
        fillColor = '#1fbf75';
        size = 0.62;
      } else if (adversaries.has(country.code)) {
        color = '#ff3040';
        fillColor = '#ff3040';
        size = 0.62;
      } else if (!selected && (country.blocs || []).includes('NATO')) {
        color = '#5aa8ff';
        fillColor = '#1f74bf';
        size = 0.56;
      } else if (!selected && (country.blocs || []).includes('BRICS')) {
        color = '#f5b142';
        fillColor = '#b36b18';
        size = 0.56;
      }

      if (fillColor) {
        rings.forEach(ring => {
          const fill = buildFilledRingMesh(ring, fillColor, country.code === selected?.code ? 0.5 : selected ? 0.36 : 0.22, 'diplomacy', country, R * 1.021);
          if (fill) this.layerGroups.diplomacy.add(fill);
        });
      }

      const material = this._getMarkerMaterial('diplomacy', color, this.layerOpacity.diplomacy ?? 1);
      const point = this._addSpritePoint('diplomacy', country.lat, country.lon, material, size, size, 'diplomacy', country);
      if (point && selected && (allies.has(country.code) || adversaries.has(country.code))) {
        this._addArc('diplomacy', selected, country, color, 0.3);
      }
    });
  };

  GlobeEngine.prototype._addTrailSegment = function (layer, a, b, color, opacity) {
    const group = this.layerGroups[layer];
    if (!group) return null;
    const pts = [
      latLonToVec3(Number(a.lat), Number(a.lon), R + 1.2),
      latLonToVec3(Number(b.lat), Number(b.lon), R + 1.2),
    ];
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthTest: true, depthWrite: false })
    );
    group.add(line);
    return line;
  };

  GlobeEngine.prototype._rebuildTrail = function (layer, obj, color) {
    if (!obj.trailGroup) {
      obj.trailGroup = new THREE.Group();
      this.layerGroups[layer].add(obj.trailGroup);
    }
    obj.trailGroup.children.forEach(child => {
      child.geometry?.dispose?.();
      child.material?.dispose?.();
    });
    obj.trailGroup.clear();
    for (let i = 1; i < obj.trail.length; i++) {
      const opacity = (i / obj.trail.length) * 0.45;
      const pts = [
        latLonToVec3(obj.trail[i - 1].lat, obj.trail[i - 1].lon, R + 1.15),
        latLonToVec3(obj.trail[i].lat, obj.trail[i].lon, R + 1.15),
      ];
      obj.trailGroup.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthTest: true, depthWrite: false })
      ));
    }
  };

  GlobeEngine.prototype.buildAll = function () {
    this.updateLiveData({ ...(window.MOCK_DATA || {}), diplomacy: window.DIPLOMACY_DATA || [] });
  };

  GlobeEngine.prototype.updateLiveData = function (data) {
    this.lastLiveData = data || {};
    this._ensureLayerGroups();
    this.vesselObjects = [];
    ['diplomacy', 'geographic', 'climate', 'news', 'logistics', 'cyber', 'military', 'conflicts', 'dataCenters'].forEach(id => this._clearGroup(id));

    (this.mapCountryRings || []).forEach(country => {
      this._addLine('geographic', country.points, this.theme.gridStrong || this.theme.land || '#5ea9ff', 0.18);
    });
    this._renderDiplomacy(data.diplomacy || window.DIPLOMACY_DATA || []);

    (data.CITIES || []).forEach(c => {
      const size = compactLogMarkerSize(Number(c.pop || 1), 0.42);
      this._addPoint('geographic', c.lat, c.lon, this.theme.city || '#ffffff', size, 'city', c);
    });

    (data.ports || []).forEach((p, i) => {
      const major = i < 240;
      this._addPoint('logistics', p.lat, p.lon, major ? '#3fb8ff' : '#168cff', major ? 0.14 : 0.12, 'port', p);
    });

    (data.news || []).slice(0, 120).forEach(n => {
      const color = isTodayUtc(n.ts) ? '#e03535' : '#f5d142';
      const material = this._getMarkerMaterial('news', color, this.layerOpacity.news ?? 1);
      const marker = this._addSpritePoint('news', n.lat, n.lon, material, 0.58, 0.58, 'news', n);
      if (marker) marker.userData.pulse = 0.18 + Math.random() * Math.PI * 2;
    });

    (data.dataCenters || []).forEach(dc => {
      const power = Number(dc.powerMw);
      const color = Number.isFinite(power) && power >= 200 ? '#5bd7ff' : Number.isFinite(power) ? '#73ff9a' : '#d9e4ef';
      const size = Number.isFinite(power)
        ? compactLogMarkerSize(power, 0.5)
        : 0.5;
      const material = this._getMarkerMaterial('dataCenter', color, this.layerOpacity.dataCenters ?? 1);
      const marker = this._addSpritePoint('dataCenters', dc.lat, dc.lon, material, size, size, 'dataCenter', dc);
      if (marker && Number.isFinite(power) && power >= 100) marker.userData.pulse = Math.random() * Math.PI * 2;
      if (Number.isFinite(power) && power >= 200) {
        this._addTextLabel('dataCenters', dc.lat, dc.lon, [dc.operator || dc.owner, `${Math.round(power)}MW`], color, 13, 4.2);
      }
    });

    (data.earthquakes || []).forEach(q => {
      const mag = Number(q.mag || 1);
      const rings = Math.max(1, Math.min(8, Math.floor(mag)));
      const size = compactMarkerSize(0.36 + rings * 0.045);
      const color = Number(q.mag || 0) >= 5 ? '#ff7050' : '#f5b142';
      const material = this._getQuakeMaterial(color, rings, this.layerOpacity.climate ?? 1);
      this._addSpritePoint('climate', q.lat, q.lon, material, size, size, 'earthquake', q);
    });

    (data.weather || []).forEach(w => {
      this._addPoint('climate', w.lat, w.lon, this.theme.storm || '#a38bff', 0.46, 'weather', w);
    });

    (data.storms || []).forEach(s => {
      const material = this._getMarkerMaterial('spiral', this.theme.stormHi || '#d85cff', this.layerOpacity.climate ?? 1);
      this._addSpritePoint('climate', s.lat, s.lon, material, 0.58, 0.58, 'storm', s);
    });

    (data.vessels || []).filter(v => !isMilitaryVessel(v)).slice(0, this.maxTrackedObjects).forEach(v => {
      const lane = (data.SHIPPING || [])[v.lane];
      const pos = interpolatePath(lane, Number(v.progress || 0), Number(v.dir || 1));
      if (!pos) return;
      const color = v.type === 'oil' ? (this.theme.oil || '#f5a742') : v.type === 'lng' ? (this.theme.lng || '#9ad4ff') : (this.theme.container || '#7bd6a8');
      const mesh = new THREE.Sprite(this._getMarkerMaterial('vessel', color, this.layerOpacity.logistics ?? 1));
      mesh.position.copy(latLonToVec3(Number(pos.lat), Number(pos.lon), R + 1.35));
      mesh.scale.set(0.46, 0.78, 1);
      mesh.renderOrder = 2;
      mesh.userData = { layer: 'logistics', kind: 'vessel', data: v, preserveResources: true };
      this.layerGroups.logistics.add(mesh);
      this.pickables.push(mesh);
      this.registerZoomAdaptiveObject?.(mesh, {
        baseX: 0.46,
        baseY: 0.78,
        ...COMPACT_MARKER_ZOOM,
      });
      this.vesselObjects.push({
        mesh,
        data: v,
        lane,
        progress: Number(v.progress || 0),
        speed: Number(v.speed || 0.00025),
        dir: Number(v.dir || 1),
        trail: [{ lat: pos.lat, lon: pos.lon }],
        trailGroup: null,
        trailElapsed: 0,
        color,
      });
    });

    const cyberEvents = (data.kasperskyCyber?.length ? data.kasperskyCyber : data.cyber || []).slice(0, Math.min(this.maxTrackedObjects || 180, 180));
    cyberEvents.forEach(c => {
      const origin = c.origin || c.source;
      const target = c.target || c;
      if (!origin || !target) return;
      this._addArc('cyber', origin, target, c.color || '#ff5c2e', 0.3);
      this._addPoint('cyber', origin.lat, origin.lon, c.color || '#ff5c2e', 0.36, 'cyber', c);
      this._addPoint('cyber', target.lat, target.lon, c.color || '#ff5c2e', 0.42, 'cyber', c);
    });

    (data.militaryBases || []).slice(0, this.maxTrackedObjects).forEach(base => {
      const material = this._getMarkerMaterial('militaryBase', '#7bd6a8', this.layerOpacity.military ?? 1);
      this._addSpritePoint('military', base.lat, base.lon, material, 0.58, 0.58, 'military', base);
      this._addTextLabel('military', base.lat, base.lon, [base.country, base.function], '#7bd6a8', 13.5, 5);
    });

    (data.militaryFlights || []).slice(0, Math.min(this.maxTrackedObjects, 1000)).forEach(f => {
      const initial = routePosition(f);
      if (!initial) return;
      const heading = Number.isFinite(Number(initial.heading)) ? Number(initial.heading)
        : Number.isFinite(Number(f.heading)) ? Number(f.heading)
        : 0;
      const material = this._makeFlightMaterial('#9ad4ff', this.layerOpacity.military ?? 1, heading);
      const marker = this._addSpritePoint('military', initial.lat, initial.lon, material, 0.46, 0.46, 'flight', f);
      if (marker) marker.userData.militaryFlight = true;
    });

    const militaryShips = [
      ...(data.militaryShips || []),
      ...(data.vessels || []).filter(isMilitaryVessel),
    ].slice(0, this.maxTrackedObjects);
    militaryShips.forEach(ship => {
      let lat = Number(ship.lat);
      let lon = Number(ship.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
        const pos = interpolatePath((data.SHIPPING || [])[ship.lane], Number(ship.progress || 0), Number(ship.dir || 1));
        if (!pos) return;
        lat = pos.lat;
        lon = pos.lon;
      }
      const material = this._getMarkerMaterial('militaryShip', '#9ad4ff', this.layerOpacity.military ?? 1);
      this._addSpritePoint('military', lat, lon, material, 0.5, 0.5, 'military', ship);
      this._addTextLabel('military', lat, lon, [ship.country, ship.function || ship.type], '#9ad4ff', 11, 4.2);
    });

    (data.conflicts || []).forEach(c => {
      const patch = buildLatLonPatchMesh(c.bbox, '#ff4d3d', 0.5, 'conflict', c);
      if (patch) {
        this.layerGroups.conflicts.add(patch);
        this.pickables.push(patch);
      }
    });

    (data.conflictEvents || []).forEach(c => {
      const level = Math.max(0.25, Number(c.level || 0.35));
      const span = Math.max(0.8, Math.min(2.2, 0.7 + level * 1.6));
      const patch = buildLatLonPatchMesh(
        [Number(c.lat) - span, Number(c.lon) - span, Number(c.lat) + span, Number(c.lon) + span],
        '#ff4d3d',
        0.5,
        'conflict',
        c
      );
      if (patch) {
        this.layerGroups.conflicts.add(patch);
        this.pickables.push(patch);
      }
    });
  };

  GlobeEngine.prototype.updateFlights = function (flights) {
    this._clearGroup('flights');
    this.flightObjects = [];
    const color = this.theme.flight || '#ffd96e';

    (flights || []).slice(0, Math.min(this.maxFlightMarkers, this.maxTrackedObjects)).forEach(f => {
      const initial = routePosition(f);
      if (!initial) return;
      const size = initial.live ? 0.5 : 0.42;
      const heading = Number.isFinite(Number(initial.heading)) ? Number(initial.heading)
        : Number.isFinite(Number(f.heading)) ? Number(f.heading)
        : Math.random() * 360;
      const markerMaterial = this._makeFlightMaterial(color, this.layerOpacity.flights ?? 1, heading);
      const mesh = new THREE.Sprite(markerMaterial);
      mesh.position.copy(latLonToVec3(Number(initial.lat), Number(initial.lon), R + 1.4));
      mesh.scale.set(size, size, 1);
      mesh.renderOrder = 2;
      mesh.userData = { layer: 'flights', kind: 'flight-marker', data: f };
      this.layerGroups.flights.add(mesh);
      this.registerZoomAdaptiveObject?.(mesh, {
        baseX: size,
        baseY: size,
        ...COMPACT_MARKER_ZOOM,
      });
      const head = offsetLatLonByHeading(initial.lat, initial.lon, heading, initial.live ? 0.40 : 0.34);
      const pickHead = new THREE.Mesh(this._getFlightPickGeometry(), this._getFlightPickMaterial());
      pickHead.position.copy(latLonToVec3(head.lat, head.lon, R + 1.72));
      pickHead.userData = { layer: 'flights', kind: 'flight', data: f, pickHead: true, preserveResources: true };
      this.layerGroups.flights.add(pickHead);
      this.pickables.push(pickHead);
      this.flightObjects.push({
        mesh,
        pickHead,
        data: f,
        lat: initial.lat,
        lon: initial.lon,
        progress: initial.progress ?? Number(f.progress || 0),
        hasRoute: !initial.live && !!(f.origin && f.dest),
        routeSpeed: Number(f.speed || 0.0008),
        velocity: Number(f.velocity || 200),
        heading,
        trail: [{ lat: initial.lat, lon: initial.lon }],
        trailGroup: null,
        trailElapsed: 0,
      });
    });
  };

  GlobeEngine.prototype.setLayerVisible = function (id, visible) {
    if (this.layerGroups[id]) this.layerGroups[id].visible = visible;
  };

  GlobeEngine.prototype.setLayerOpacity = function (id, opacity) {
    this.layerOpacity[id] = opacity;
    const group = this.layerGroups[id];
    if (!group) return;
    group.traverse(obj => {
      if (obj.material) {
        obj.material.transparent = true;
        obj.material.opacity = opacity;
      }
    });
  };

  GlobeEngine.prototype.visualScaleForZoom = function (options = {}) {
    return visualScaleForCameraZ(this.currentZ, options);
  };

  GlobeEngine.prototype.registerZoomAdaptiveObject = function (object, options = {}) {
    if (!object) return object;
    const baseX = Number.isFinite(Number(options.baseX)) ? Number(options.baseX) : object.scale?.x || 1;
    const baseY = Number.isFinite(Number(options.baseY)) ? Number(options.baseY) : object.scale?.y || baseX;
    const baseZ = Number.isFinite(Number(options.baseZ)) ? Number(options.baseZ) : object.scale?.z || 1;
    object.userData = {
      ...(object.userData || {}),
      zoomAdaptive: true,
      zoomBaseX: baseX,
      zoomBaseY: baseY,
      zoomBaseZ: baseZ,
      zoomScaleOptions: {
        minFactor: options.minFactor,
        maxFactor: options.maxFactor,
        farShrink: options.farShrink,
        closeBoost: options.closeBoost,
      },
    };
    if (!this.zoomAdaptiveObjects) this.zoomAdaptiveObjects = [];
    if (!this.zoomAdaptiveObjects.includes(object)) this.zoomAdaptiveObjects.push(object);
    return object;
  };

  GlobeEngine.prototype._updateZoomAdaptiveObjects = function () {
    if (!this.zoomAdaptiveObjects?.length) return;
    this.zoomAdaptiveObjects = this.zoomAdaptiveObjects.filter(object => object?.parent && object.userData?.zoomAdaptive);
    this.zoomAdaptiveObjects.forEach(object => {
      const options = object.userData.zoomScaleOptions || {};
      const pulse = Number.isFinite(Number(object.userData.zoomPulse)) ? Number(object.userData.zoomPulse) : 1;
      const factor = this.visualScaleForZoom(options) * pulse;
      object.scale.set(
        (object.userData.zoomBaseX || 1) * factor,
        (object.userData.zoomBaseY || object.userData.zoomBaseX || 1) * factor,
        (object.userData.zoomBaseZ || 1) * (object.isSprite ? 1 : factor)
      );
    });
  };

  GlobeEngine.prototype.setGridVisible = function (visible) {
    if (this.grid) this.grid.visible = visible;
  };

  GlobeEngine.prototype.selectDiplomacyCountry = function (code) {
    this.selectedDiplomacyCode = code;
    this._clearGroup('diplomacy');
    this._renderDiplomacy(this.lastLiveData.diplomacy || window.DIPLOMACY_DATA || []);
  };

  GlobeEngine.prototype.zoomBy = function (factor) {
    this.currentZ = Math.max(CAMERA_MIN_Z, Math.min(CAMERA_MAX_Z, this.currentZ * factor));
    this.camera.position.z = this.currentZ;
  };

  GlobeEngine.prototype.focusOn = function (lat, lon, zoom = 190) {
    const targetLat = Math.max(-78, Math.min(78, Number(lat)));
    const targetLon = Number(lon);
    if (!Number.isFinite(targetLat) || !Number.isFinite(targetLon)) return;
    const targetX = Math.max(-1.25, Math.min(1.25, -targetLat * DEG));
    const desiredY = (-90 - targetLon) * DEG;
    const deltaY = Math.atan2(Math.sin(desiredY - this.rotationY), Math.cos(desiredY - this.rotationY));
    this.focusAnim = {
      sx: this.rotationX,
      sy: this.rotationY,
      sz: this.currentZ,
      tx: targetX,
      ty: this.rotationY + deltaY,
      tz: Math.max(CAMERA_MIN_Z, Math.min(360, Number(zoom) || 190)),
      start: performance.now(),
      duration: 720,
    };
    this.autoSpin = false;
  };

  GlobeEngine.prototype.resetView = function () {
    this.rotationY = 0.3;
    this.rotationX = 0.15;
    this.currentZ = CAMERA_HOME_Z;
    this.camera.position.z = this.currentZ;
    this.focusAnim = null;
  };

  GlobeEngine.prototype.onPick = function (handler) {
    this.pickHandler = handler;
  };

  GlobeEngine.prototype._setupControls = function () {
    const dom = this.renderer.domElement;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let drag = null;

    dom.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
    });

    window.addEventListener('pointerup', e => {
      if (drag?.id !== e.pointerId) return;
      const { moved } = drag;
      drag = null;
      if (moved || !this.pickHandler) return;

      const rect = dom.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right ||
          e.clientY < rect.top || e.clientY > rect.bottom) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, this.camera);
      const visiblePickables = this.pickables.filter(p => p.visible && this.layerGroups[p.userData.layer]?.visible);
      const hit = raycaster.intersectObjects(visiblePickables, false)[0];
      if (hit?.object?.userData) {
        this.pickHandler({
          kind: hit.object.userData.kind,
          data: hit.object.userData.data,
        });
      }
    });

    const cancelDrag = e => {
      if (drag?.id === e.pointerId) drag = null;
    };
    window.addEventListener('pointercancel', cancelDrag);
    dom.addEventListener('lostpointercapture', cancelDrag);

    dom.addEventListener('pointermove', e => {
      if (drag?.id !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (!drag.moved) {
        if (Math.hypot(dx, dy) < (e.pointerType === 'touch' ? 8 : 3)) return;
        drag.moved = true;
        this.autoSpin = false;
        dom.setPointerCapture(e.pointerId);
      }
      drag.x = e.clientX;
      drag.y = e.clientY;
      this.rotationY += dx * 0.005;
      this.rotationX = Math.max(-1.25, Math.min(1.25, this.rotationX + dy * 0.005));
    });

    dom.addEventListener('wheel', e => {
      e.preventDefault();
      this.zoomBy(e.deltaY < 0 ? 0.9 : 1.1);
    }, { passive: false });
  };

  GlobeEngine.prototype._setupResize = function () {
    window.addEventListener('resize', () => {
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });
  };

  GlobeEngine.prototype._animate = function () {
    const clock = new THREE.Clock();
    const tick = () => {
      const dt = clock.getDelta();

      if (this.autoSpin && !this.focusAnim) this.rotationY += dt * 0.05;
      if (this.focusAnim) {
        const t = Math.min(1, (performance.now() - this.focusAnim.start) / this.focusAnim.duration);
        const eased = t * t * (3 - 2 * t);
        this.rotationX = this.focusAnim.sx + (this.focusAnim.tx - this.focusAnim.sx) * eased;
        this.rotationY = this.focusAnim.sy + (this.focusAnim.ty - this.focusAnim.sy) * eased;
        this.currentZ = this.focusAnim.sz + (this.focusAnim.tz - this.focusAnim.sz) * eased;
        this.camera.position.z = this.currentZ;
        if (t >= 1) this.focusAnim = null;
      }
      this.root.rotation.y = this.rotationY;
      this.root.rotation.x = this.rotationX;

      this.pulseLines.forEach(line => {
        if (line.material) line.material.dashOffset = (line.material.dashOffset || 0) - dt * (line.userData.flowSpeed || 18);
      });

      this.cyberPackets.forEach(packet => {
        packet.progress = (packet.progress + dt * packet.speed) % 1;
        const point = pointOnVectorPath(packet.points, packet.progress);
        if (point) packet.sprite.position.copy(point);
        const pulse = 1 + Math.sin(performance.now() * 0.01 + packet.phase) * 0.24;
        const base = packet.baseScale || packet.sprite.userData?.baseScale || 0.5;
        const zoomScale = this.visualScaleForZoom(COMPACT_MARKER_ZOOM);
        packet.sprite.scale.set(base * zoomScale * pulse, base * zoomScale * pulse, 1);
        if (packet.sprite.material) packet.sprite.material.opacity = 0.42 + Math.max(0, pulse - 1) * 0.32;
      });

      if (this.selectionGroup?.children.length) {
        this.selectionGroup.children.forEach(marker => {
          marker.userData.pulse = (marker.userData.pulse || 0) + dt * 4.4;
          const base = marker.userData.baseScale || 6.4;
          const scale = base * (1 + Math.sin(marker.userData.pulse) * 0.14);
          marker.scale.set(scale, scale, 1);
          if (marker.material) marker.material.opacity = 0.78 + Math.max(0, Math.sin(marker.userData.pulse)) * 0.22;
        });
      }

      if (this.layerGroups.news?.visible) {
        this.layerGroups.news.children.forEach(marker => {
          if (marker.userData?.kind !== 'news') return;
          marker.userData.pulse = (marker.userData.pulse || 0) + dt * 3.4;
          marker.userData.zoomPulse = 1 + Math.sin(marker.userData.pulse) * 0.12;
        });
      }

      if (this.layerGroups.diplomacy?.visible) {
        this.layerGroups.diplomacy.children.forEach(marker => {
          if (marker.userData?.kind !== 'diplomacy' || !marker.isSprite) return;
          marker.material.rotation = -this.root.rotation.y * 0.12;
        });
      }

      this.flightObjects.forEach(f => {
        if (f.hasRoute) {
          f.progress = (f.progress + f.routeSpeed * dt * 16) % 1;
          f.data.progress = f.progress;
          const next = routePosition(f.data);
          if (!next) return;
          f.lat = next.lat;
          f.lon = next.lon;
          if (Number.isFinite(Number(next.heading))) f.heading = Number(next.heading);
        } else {
          const speed = f.velocity * dt * 0.00005;
          f.lat += Math.cos(f.heading * DEG) * speed;
          f.lon += Math.sin(f.heading * DEG) * speed;
          if (f.lon > 180) f.lon -= 360;
          if (f.lon < -180) f.lon += 360;
        }
        f.mesh.position.copy(latLonToVec3(f.lat, f.lon, R + 1.4));
        if (f.mesh.material) f.mesh.material.rotation = -Number(f.heading || 0) * DEG;
        if (f.pickHead) {
          const head = offsetLatLonByHeading(f.lat, f.lon, f.heading, 0.5);
          f.pickHead.position.copy(latLonToVec3(head.lat, head.lon, R + 1.72));
        }
        f.trailElapsed += dt;
        if (f.trailElapsed > 0.18) {
          f.trailElapsed = 0;
          f.trail.push({ lat: f.lat, lon: f.lon });
          if (f.trail.length > 10) f.trail.shift();
          this._rebuildTrail('flights', f, this.theme.flightLine || this.theme.flight || '#ffd96e');
        }
      });

      this.vesselObjects.forEach(v => {
        v.progress = (v.progress + v.speed * dt * 0.05) % 1;
        v.data.progress = v.progress;
        const next = interpolatePath(v.lane, v.progress, v.dir);
        if (!next) return;
        v.mesh.position.copy(latLonToVec3(next.lat, next.lon, R + 1.35));
        v.trailElapsed += dt;
        if (v.trailElapsed > 2.5) {
          v.trailElapsed = 0;
          v.trail.push({ lat: next.lat, lon: next.lon });
          if (v.trail.length > 8) v.trail.shift();
          this._rebuildTrail('logistics', v, v.color);
        }
      });

      this._updateZoomAdaptiveObjects();

      this.renderer.render(this.scene, this.camera);
      requestAnimationFrame(tick);
    };

    tick();
  };

  return {
    create: (el, theme) => new GlobeEngine(el, theme),
  };
})();
