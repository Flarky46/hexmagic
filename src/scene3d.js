// HexMagic 3D Tabletop Renderer (Three.js)
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { COLS, ROWS, P1_TOWER, P2_TOWER, LEYLINES, hexDist, inBoard } from "./engine.js";
import { buildFigure } from "./models.js";
import { gameAudio } from "./audio.js";

const HEX_RADIUS = 1.0;
const HEX_H = 0.24;

export function hexToWorld(c, r) {
  const x = HEX_RADIUS * 1.54 * c;
  const z = HEX_RADIUS * Math.sqrt(3) * 1.03 * (r + 0.5 * (c & 1));
  const centerX = HEX_RADIUS * 1.54 * 3;
  const centerZ = HEX_RADIUS * Math.sqrt(3) * 1.03 * (3 + 0.5); // centre hex (3,3), odd column
  return new THREE.Vector3(x - centerX, 0, z - centerZ);
}

function makeTextSprite(text, bgColor = "#0f172a", borderColor = "#94a3b8", textColor = "#f8fafc", scale = 1.1) {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 104;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 320, 104);

  ctx.fillStyle = bgColor;
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(10, 12, 300, 80, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.font = "800 32px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 160, 53);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(scale * 1.55, scale * 0.5, 1);
  sp.renderOrder = 20;
  return sp;
}

function shadeHex(hex, f) {
  const r = Math.min(255, Math.round(((hex >> 16) & 255) * f));
  const g = Math.min(255, Math.round(((hex >> 8) & 255) * f));
  const b = Math.min(255, Math.round((hex & 255) * f));
  return (r << 16) | (g << 8) | b;
}

function makeGrassTexture(seed = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  let n = seed * 9973 + 17;
  const rnd = () => { n = (n * 16807) % 2147483647; return (n - 1) / 2147483646; };
  ctx.fillStyle = "#527f50";
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 900; i++) {
    const x = rnd() * 128, y = rnd() * 128;
    const g = 120 + Math.floor(rnd() * 80);
    ctx.fillStyle = `rgba(${35 + Math.floor(rnd() * 28)}, ${Math.floor(g * 0.73)}, ${45 + Math.floor(rnd() * 25)}, ${0.25 + rnd() * 0.45})`;
    ctx.fillRect(x, y, 1 + rnd() * 2, 2 + rnd() * 4);
  }
  for (let i = 0; i < 18; i++) {
    ctx.fillStyle = rnd() > 0.5 ? "rgba(190, 164, 100, 0.5)" : "rgba(160, 174, 180, 0.45)";
    ctx.beginPath();
    ctx.arc(rnd() * 128, rnd() * 128, 1.1, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeSkyTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "#10172e");
  g.addColorStop(0.45, "#1d2547");
  g.addColorStop(0.72, "#3b3555");
  g.addColorStop(1, "#293347");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}


let _nightGlowTexture = null;
function nightGlowTexture() {
  if (_nightGlowTexture) return _nightGlowTexture;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,0.9)");
  g.addColorStop(0.25, "rgba(255,255,255,0.48)");
  g.addColorStop(0.6, "rgba(255,255,255,0.13)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  _nightGlowTexture = new THREE.CanvasTexture(c);
  _nightGlowTexture.colorSpace = THREE.SRGBColorSpace;
  return _nightGlowTexture;
}

function addNightGlow(parent, color, size, y = 0.035, opacity = 0.4) {
  const mat = new THREE.MeshBasicMaterial({
    map: nightGlowTexture(), color, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = y;
  mesh.renderOrder = 2;
  parent.add(mesh);
  return mesh;
}

function addGlowSprite(parent, color, size, x, y, z, opacity = 0.7) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({
    map: nightGlowTexture(), color, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  sp.position.set(x, y, z);
  sp.scale.set(size, size, 1);
  sp.renderOrder = 5;
  parent.add(sp);
  return sp;
}

let _spentTexture = null;
let _spentArc = null;
function spentArcGeometry() {
  if (_spentArc) return _spentArc;
  const positions = [];
  for (let i = 0; i < 8; i++) {
    const a0 = i * Math.PI / 4 + 0.10;
    const a1 = (i + 1) * Math.PI / 4 - 0.10;
    const pts = [[0.66, a0], [0.77, a0], [0.77, a1], [0.66, a1]].map(([r, a]) => [Math.cos(a) * r, Math.sin(a) * r, 0]);
    for (const j of [0, 1, 2, 0, 2, 3]) positions.push(...pts[j]);
  }
  _spentArc = new THREE.BufferGeometry();
  _spentArc.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return _spentArc;
}
function spentMarker() {
  if (!_spentTexture) {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 88;
    const x = c.getContext("2d");
    x.fillStyle = "rgba(27,24,32,0.96)";
    x.strokeStyle = "#f3d39a";
    x.lineWidth = 5;
    x.beginPath(); x.roundRect(3, 3, 250, 82, 16); x.fill(); x.stroke();

    // Hourglass icon
    x.save();
    x.translate(39, 44);
    x.fillStyle = "#f3d39a";
    x.strokeStyle = "#f3d39a";
    x.lineWidth = 4;
    x.beginPath();
    x.moveTo(-13, -23); x.lineTo(13, -23); x.lineTo(13, -14);
    x.lineTo(3, 0); x.lineTo(13, 14); x.lineTo(13, 23);
    x.lineTo(-13, 23); x.lineTo(-13, 14); x.lineTo(-3, 0);
    x.lineTo(-13, -14); x.closePath(); x.stroke();
    x.beginPath(); x.moveTo(-8, 19); x.lineTo(0, 5); x.lineTo(8, 19); x.closePath(); x.fill();
    x.restore();

    x.fillStyle = "#fff0cc";
    x.font = "900 43px system-ui, sans-serif";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText("SPENT", 152, 46);
    _spentTexture = new THREE.CanvasTexture(c);
    _spentTexture.colorSpace = THREE.SRGBColorSpace;
  }
  const marker = new THREE.Sprite(new THREE.SpriteMaterial({
    map: _spentTexture, transparent: true, opacity: 0, depthWrite: false, depthTest: false,
  }));
  marker.scale.set(1.22, 0.42, 1);
  marker.renderOrder = 21;
  return marker;
}

const _dieTexCache = new Map();
function getDieFaceTexture(val, tint = "normal") {
  const key = val + ":" + tint;
  if (_dieTexCache.has(key)) return _dieTexCache.get(key);
  const c = document.createElement("canvas");
  c.width = 128; c.height = 128;
  const ctx = c.getContext("2d");
  const bg = tint === "crit" ? "#fef3c7" : (tint === "hit" ? "#dcfce7" : (tint === "miss" ? "#e2e8f0" : "#f8fafc"));
  const border = tint === "crit" ? "#d97706" : (tint === "hit" ? "#16a34a" : (tint === "miss" ? "#64748b" : "#94a3b8"));
  const pip = tint === "crit" ? "#b45309" : (tint === "hit" ? "#15803d" : (tint === "miss" ? "#475569" : "#0f172a"));

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = border;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.roundRect(7, 7, 114, 114, 18);
  ctx.stroke();

  const coords = {
    1: [[64, 64]],
    2: [[36, 36], [92, 92]],
    3: [[36, 36], [64, 64], [92, 92]],
    4: [[36, 36], [92, 36], [36, 92], [92, 92]],
    5: [[36, 36], [92, 36], [64, 64], [36, 92], [92, 92]],
    6: [[36, 32], [92, 32], [36, 64], [92, 64], [36, 96], [92, 96]],
  };
  ctx.fillStyle = pip;
  for (const [px, py] of coords[val] || []) {
    ctx.beginPath();
    ctx.arc(px, py, val === 1 ? 14 : 11, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  _dieTexCache.set(key, tex);
  return tex;
}

// BoxGeometry material order: [+X, -X, +Y, -Y, +Z, -Z] -> faces [3, 4, 1, 6, 2, 5]
const DIE_FACE_ORDER = [3, 4, 1, 6, 2, 5];
function dieQuatForTop(val, yaw = 0) {
  const e = new THREE.Euler(0, 0, 0, "XYZ");
  if (val === 1) e.set(0, 0, 0);
  else if (val === 6) e.set(Math.PI, 0, 0);
  else if (val === 2) e.set(-Math.PI / 2, 0, 0);
  else if (val === 5) e.set(Math.PI / 2, 0, 0);
  else if (val === 3) e.set(0, 0, Math.PI / 2);
  else if (val === 4) e.set(0, 0, -Math.PI / 2);
  const qFace = new THREE.Quaternion().setFromEuler(e);
  const qYaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  return qYaw.multiply(qFace);
}

export class HexScene3D {
  constructor(container, onHexClick) {
    this.container = container;
    this.onHexClick = onHexClick;

    this.scene = new THREE.Scene();
    this.scene.background = makeSkyTexture();
    this.scene.fog = new THREE.Fog(0x293047, 29, 60);

    const w = container.clientWidth || 800;
    const h = container.clientHeight || 600;
    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 120);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.maxPolarAngle = Math.PI * 0.45;
    this.controls.minDistance = 6;
    this.controls.maxDistance = 44;

    this.resetCamera();

    // Lighting
    const hemi = new THREE.HemisphereLight(0xb8c6fa, 0x70647a, 1.85);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xc9d5ff, 1.75);
    key.position.set(8, 18, 10);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 2;
    key.shadow.camera.far = 45;
    key.shadow.camera.left = -12;
    key.shadow.camera.right = 12;
    key.shadow.camera.top = 12;
    key.shadow.camera.bottom = -12;
    this.scene.add(key);

    this.battleFill = new THREE.DirectionalLight(0xffdcb0, 0);
    this.scene.add(this.battleFill, this.battleFill.target);

    const rim = new THREE.DirectionalLight(0x9b83d6, 0.85);
    rim.position.set(-10, 10, -8);
    this.scene.add(rim);

    // Tabletop grass plains surface
    const tableGeo = new THREE.PlaneGeometry(46, 36);
    const tableMat = new THREE.MeshStandardMaterial({ map: makeGrassTexture(7), color: 0x8c9bb0, roughness: 0.95, metalness: 0.0 });
    const table = new THREE.Mesh(tableGeo, tableMat);
    table.rotation.x = -Math.PI / 2;
    table.position.y = -0.18;
    table.receiveShadow = true;
    this.scene.add(table);

    // Groups
    this.hexMeshes = new Map();
    this.hexPickables = [];
    this.unitGroup = new THREE.Group();
    this.stackGroup = new THREE.Group();
    this.vfxGroup = new THREE.Group();
    this.towerGroup = new THREE.Group();
    this.battleDiceGroup = new THREE.Group();
    this.scene.add(this.unitGroup, this.stackGroup, this.vfxGroup, this.towerGroup, this.battleDiceGroup);
    this.leylineRefs = [];
    this.battleCam = { active: false, saved: null, camTween: null, focusMid: null, camSide: null };
    this.battleDice = [];

    this.towerRefs = [null, null];
    this.unitViews = new Map();
    this.ghosts = new Map();
    this.fxTweens = [];
    this.pendingAttacks = new Map();
    this.fxEngine = null;
    this.fxRestoredAt = 0;
    this.fxLayer = document.getElementById("fx-layer");
    if (!this.fxLayer) {
      this.fxLayer = document.createElement("div");
      this.fxLayer.id = "fx-layer";
      document.body.appendChild(this.fxLayer);
    }
    this.vfxParticles = [];
    this.animatedUnits = [];
    this.animatedStack = [];

    this.buildBoard();
    this.buildScenery();
    this.buildTowers();
    this.setupPointer();

    window.addEventListener("resize", () => this.onResize());
    this.clock = new THREE.Clock();
    this.animate();
  }

  // Fit the full 7x5 board + both towers inside the viewport (portrait or landscape)
  isPortraitView() {
    const w = this.container.clientWidth || 800;
    const h = this.container.clientHeight || 600;
    return w / h < 0.92;
  }

  resetCamera() {
    const w = this.container.clientWidth || 800;
    const h = this.container.clientHeight || 600;
    const aspect = w / h;
    const isPortrait = aspect < 0.92;

    if (isPortrait) {
      // Portrait phone view: P1 Tower (3,0, blue) at BOTTOM, Vex Tower (3,6, red) at TOP,
      // Leylines mirrored left & right, flat-top hex tiles. Look along +Z from -Z.
      const fov = 44;
      this.camera.fov = fov;
      this.camera.aspect = aspect;
      this.camera.updateProjectionMatrix();

      const tanHalfFov = Math.tan((fov * Math.PI) / 360);
      const halfX = 5.45;
      const distForWidth = halfX / (tanHalfFov * aspect);
      const distForHeight = 10.5 / tanHalfFov;
      const dist = Math.max(distForWidth, distForHeight, 22) * 1.2;

      const targetZ = 0.0;
      const elev = 1.06;
      this.camera.position.set(
        0,
        Math.sin(elev) * dist,
        targetZ - Math.cos(elev) * dist
      );
      this.controls.target.set(0, 0.2, targetZ);
    } else {
      // Landscape / Desktop view: same north-south orientation (You bottom, Vex top)
      const fov = 42;
      this.camera.fov = fov;
      this.camera.aspect = aspect;
      this.camera.updateProjectionMatrix();

      const tanHalfFov = Math.tan((fov * Math.PI) / 360);
      const halfX = 6.4;
      const distForWidth = halfX / (tanHalfFov * aspect);
      const distForHeight = 10.2 / tanHalfFov;
      const dist = Math.max(distForWidth, distForHeight, 22.0);

      const elev = 0.98;
      const targetZ = -0.35; // keep both towers clear of top toolbar/hint and bottom hand drawer
      this.camera.position.set(
        0,
        Math.sin(elev) * dist,
        targetZ - Math.cos(elev) * dist
      );
      this.controls.target.set(0, 0.2, targetZ);
    }

    this.camera.lookAt(this.controls.target);
    this.controls.update();
  }

  buildBoard() {
    const hexGeo = new THREE.CylinderGeometry(HEX_RADIUS * 0.96, HEX_RADIUS * 0.99, HEX_H, 6);
    hexGeo.rotateY(Math.PI / 6);

    const ringGeo = new THREE.RingGeometry(HEX_RADIUS * 0.72, HEX_RADIUS * 0.88, 6);
    ringGeo.rotateX(-Math.PI / 2);

    // Thin moonlit rims separate adjacent hexes without changing picking.
    const edgeVerts = [];
    const edgePoint = (radius, i) => {
      const angle = i * Math.PI / 3 + Math.PI / 6;
      return [radius * Math.sin(angle), HEX_H / 2 + 0.006, radius * Math.cos(angle)];
    };
    for (let i = 0; i < 6; i++) {
      const a = edgePoint(HEX_RADIUS * 0.955, i);
      const b = edgePoint(HEX_RADIUS * 0.955, i + 1);
      const c = edgePoint(HEX_RADIUS * 0.905, i + 1);
      const d = edgePoint(HEX_RADIUS * 0.905, i);
      edgeVerts.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute("position", new THREE.Float32BufferAttribute(edgeVerts, 3));
    const edgeMat = new THREE.MeshBasicMaterial({
      color: 0xb8c6ce, transparent: true, opacity: 0.52,
      side: THREE.DoubleSide, depthWrite: false,
    });

    for (let c = 0; c < COLS; c++) {
      for (let r = 0; r < ROWS; r++) {
        if (!inBoard(c, r)) continue;
        const pos = hexToWorld(c, r);
        const isLey = LEYLINES.some(l => l.c === c && l.r === r);
        const d1 = hexDist({ c, r }, P1_TOWER);
        const d2 = hexDist({ c, r }, P2_TOWER);

        let baseColor = 0xb5d6a8;
        if (d1 <= 2) baseColor = 0xa5cbb2;
        else if (d2 <= 2) baseColor = 0xc4d5a2;
        if ((c + r) % 2 === 0) baseColor = shadeHex(baseColor, 0.91);
        if (isLey) baseColor = 0x8fd6bd;

        const topMat = new THREE.MeshStandardMaterial({
          map: makeGrassTexture(c * 13 + r * 7 + 3),
          color: baseColor,
          roughness: 0.92,
          metalness: 0.0,
          emissive: new THREE.Color(0x000000),
          emissiveIntensity: 0.45,
        });
        const sideMat = new THREE.MeshStandardMaterial({ color: 0x49382c, roughness: 0.95, metalness: 0.0 });
        const mat = [sideMat, topMat, sideMat];
        const mesh = new THREE.Mesh(hexGeo, mat);
        mesh.position.set(pos.x, 0, pos.z);
        mesh.receiveShadow = true;
        mesh.userData = { c, r, baseColor, isLey, topMat };
        const edge = new THREE.Mesh(edgeGeo, edgeMat);
        edge.raycast = () => {};
        mesh.add(edge);
        this.scene.add(mesh);
        this.hexMeshes.set(`${c},${r}`, mesh);
        this.hexPickables.push(mesh);

        if (isLey) {
          const leyGrp = new THREE.Group();
          leyGrp.position.set(pos.x, HEX_H / 2, pos.z);

          // Glowing rune rim
          const rMat = new THREE.MeshBasicMaterial({ color: 0x2dd4bf, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
          const ring = new THREE.Mesh(ringGeo, rMat);
          ring.position.y = 0.018;
          leyGrp.add(ring);

          // Shimmering mana-well pool disc
          const poolMat = new THREE.MeshBasicMaterial({ color: 0x14b8a6, transparent: true, opacity: 0.34, side: THREE.DoubleSide });
          const pool = new THREE.Mesh(new THREE.CircleGeometry(HEX_RADIUS * 0.72, 6), poolMat);
          pool.rotation.x = -Math.PI / 2;
          pool.rotation.z = Math.PI / 6;
          pool.position.y = 0.014;
          leyGrp.add(pool);

          // Pulse ring that rises when controlled
          const pulseMat = new THREE.MeshBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 0.0, side: THREE.DoubleSide });
          const pulseRing = new THREE.Mesh(new THREE.RingGeometry(HEX_RADIUS * 0.65, HEX_RADIUS * 0.82, 6), pulseMat);
          pulseRing.rotation.x = -Math.PI / 2;
          pulseRing.position.y = 0.03;
          leyGrp.add(pulseRing);

          // 3 small glowing floating mana crystals around the outer rim (leaves center clear for creatures)
          const crystalOrbit = new THREE.Group();
          const crystals = [];
          const cryGeo = new THREE.OctahedronGeometry(0.19, 0);
          for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3 + 0.4;
            const cMat = new THREE.MeshStandardMaterial({
              color: 0x5eead4, emissive: 0x14b8a6, emissiveIntensity: 0.85, roughness: 0.15, metalness: 0.2,
            });
            const cry = new THREE.Mesh(cryGeo, cMat);
            cry.scale.set(0.85, 1.5, 0.85);
            cry.position.set(Math.cos(ang) * 0.74, 0.42, Math.sin(ang) * 0.74);
            crystalOrbit.add(cry);
            crystals.push({ mesh: cry, mat: cMat, phase: k * 2.1 });
          }
          leyGrp.add(crystalOrbit);

          // Always-readable floating "+1 MANA" label
          const label = makeTextSprite("💎 +1 SPARK", "#042f2e", "#2dd4bf", "#ccfbf1", 0.86);
          label.position.set(0, 0.56, -0.78);
          leyGrp.add(label);

          addNightGlow(leyGrp, 0xffb65c, 3.0, 0.04, 0.48);
          addNightGlow(leyGrp, 0x4de8d0, 1.8, 0.045, 0.35);
          const wellLight = new THREE.PointLight(0xffbd78, 3.2, 4.2, 1.2);
          wellLight.position.set(0, 1.1, 0);
          leyGrp.add(wellLight);
          for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3 + 0.4;
            const lantern = new THREE.Mesh(
              new THREE.OctahedronGeometry(0.085, 4),
              new THREE.MeshBasicMaterial({ color: 0xffd28a })
            );
            lantern.position.set(Math.cos(ang + 1.05) * 0.87, 0.2, Math.sin(ang + 1.05) * 0.87);
            leyGrp.add(lantern);
            addGlowSprite(leyGrp, 0xffb45e, 0.65, lantern.position.x, lantern.position.y, lantern.position.z, 0.75);
          }

          this.scene.add(leyGrp);
          this.leylineRefs.push({ c, r, grp: leyGrp, rMat, poolMat, pulseRing, pulseMat, crystalOrbit, crystals, label, lastOwner: -2 });
        }
      }
    }
  }

  buildScenery() {
    const group = new THREE.Group();
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x514035, roughness: 0.9 });
    const leafMats = [
      new THREE.MeshStandardMaterial({ color: 0x244f3b, roughness: 0.85 }),
      new THREE.MeshStandardMaterial({ color: 0x2e5c43, roughness: 0.85 }),
      new THREE.MeshStandardMaterial({ color: 0x1e4438, roughness: 0.85 }),
    ];
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x696b79, roughness: 0.95 });
    const bushMat = new THREE.MeshStandardMaterial({ color: 0x2c543e, roughness: 0.9 });
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x354c46, roughness: 1 });

    const tree = (x, z, scale, leaf) => {
      const t = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.7, 6), trunkMat);
      trunk.position.y = 0.35;
      trunk.castShadow = true;
      t.add(trunk);
      const crown = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.35, 7), leafMats[leaf % 3]);
      crown.position.y = 1.25;
      crown.castShadow = true;
      t.add(crown);
      const crown2 = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.95, 7), leafMats[(leaf + 1) % 3]);
      crown2.position.y = 1.85;
      crown2.castShadow = true;
      t.add(crown2);
      t.position.set(x, -0.05, z);
      t.scale.setScalar(scale);
      group.add(t);
    };
    const rock = (x, z, s) => {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.38 * s, 0), rockMat);
      m.position.set(x, 0.12 * s, z);
      m.rotation.set(0.4, s, 0.2);
      m.castShadow = true;
      group.add(m);
    };
    const bush = (x, z, s) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.38 * s, 7, 6), bushMat);
      m.position.set(x, 0.22 * s, z);
      m.scale.y = 0.7;
      m.castShadow = true;
      group.add(m);
    };

    // Ring of trees, rocks and bushes outside the playable hexes
    const spots = [
      [-7.4, -5.6, 1.15, 0], [-8.2, -2.4, 0.95, 1], [-7.8, 1.2, 1.25, 2], [-8.4, 4.4, 1.0, 0],
      [-6.6, 6.6, 1.1, 1], [-3.2, 7.4, 0.9, 2], [0.4, 7.8, 1.2, 0], [3.6, 7.3, 1.0, 1],
      [6.8, 6.4, 1.15, 2], [8.2, 3.6, 0.95, 0], [7.6, 0.2, 1.2, 1], [8.4, -3.2, 1.05, 2],
      [7.2, -6.0, 1.1, 0], [3.8, -7.2, 0.95, 1], [0.2, -7.6, 1.2, 2], [-3.4, -7.0, 1.0, 0],
    ];
    spots.forEach(([x, z, sc, leaf]) => tree(x, z, sc, leaf));
    [[-6.4, -4.2], [6.5, 4.8], [-6.8, 3.4], [6.2, -4.6], [-5.2, 6.2], [5.4, -6.4]].forEach(([x, z], i) => rock(x, z, 0.8 + (i % 3) * 0.25));
    [[-6.0, 0.4], [6.1, -1.2], [-4.6, -6.2], [4.8, 6.4], [-7.2, -0.6], [7.0, 1.8]].forEach(([x, z], i) => bush(x, z, 0.85 + (i % 2) * 0.3));

    // Distant hills
    [[-16, -8, 5.5], [15, 6, 6.2], [-14, 10, 4.8], [13, -12, 5.2], [0, 16, 7]].forEach(([x, z, r]) => {
      const hill = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), hillMat);
      hill.position.set(x, -r * 0.62, z);
      hill.scale.y = 0.45;
      group.add(hill);
    });

    this.scene.add(group);
  }

  buildTowers() {
    [P1_TOWER, P2_TOWER].forEach((posHex, idx) => {
      const pos = hexToWorld(posHex.c, posHex.r);
      const grp = new THREE.Group();
      grp.position.set(pos.x, HEX_H / 2, pos.z);

      const teamColor = idx === 0 ? 0x3b82f6 : 0xef4444;
      const glowColor = idx === 0 ? 0x60a5fa : 0xf87171;
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0x596079, roughness: 0.65, metalness: 0.25 });
      const trimMat = new THREE.MeshStandardMaterial({ color: teamColor, emissive: teamColor, emissiveIntensity: 0.25, roughness: 0.35, metalness: 0.4 });
      const crystalMat = new THREE.MeshStandardMaterial({ color: glowColor, emissive: glowColor, emissiveIntensity: 0.9, roughness: 0.2 });

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.8, 0.55, 6), stoneMat);
      base.position.y = 0.275;
      base.castShadow = true;
      grp.add(base);

      const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.56, 1.05, 6), stoneMat);
      mid.position.y = 1.05;
      mid.castShadow = true;
      grp.add(mid);

      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.16, 6), trimMat);
      collar.position.y = 1.58;
      grp.add(collar);

      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), crystalMat);
      crystal.position.y = 2.18;
      grp.add(crystal);

      const manaGroup = new THREE.Group();
      grp.add(manaGroup);

      // Warm Citadel braziers; team-colored crystals remain distinct.
      addNightGlow(grp, 0xffa94d, 3.8, 0.035, 0.62);
      const towerLight = new THREE.PointLight(0xffb366, 5.5, 5.5, 1.2);
      towerLight.position.set(0, 1.65, 0);
      grp.add(towerLight);
      for (const sx of [-1, 1]) {
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(0.09, 0.13, 0.8, 6),
          new THREE.MeshStandardMaterial({ color: 0x69513b, roughness: 0.7, metalness: 0.3 })
        );
        post.position.set(sx * 0.66, 0.4, 0);
        grp.add(post);
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.1, 0.16, 6), post.material);
        bowl.position.set(sx * 0.66, 0.84, 0);
        grp.add(bowl);
        const flame = new THREE.Mesh(
          new THREE.ConeGeometry(0.12, 0.32, 6),
          new THREE.MeshBasicMaterial({ color: 0xffcf78 })
        );
        flame.position.set(sx * 0.66, 1.06, 0);
        grp.add(flame);
        addGlowSprite(grp, 0xffa940, 1.15, sx * 0.66, 1.05, 0, 0.85);
      }

      const label = idx === 0 ? "YOU · 20 HP" : "VEX · 20 HP";
      const hpSprite = makeTextSprite(label, idx === 0 ? "#1e3a8a" : "#7f1d1d", idx === 0 ? "#60a5fa" : "#f87171", "#ffffff", 1.28);
      hpSprite.position.y = 3.05;
      grp.add(hpSprite);

      this.towerGroup.add(grp);
      this.towerRefs[idx] = { grp, crystal, manaGroup, hpSprite, lastHp: 20, lastLands: 0, lastName: idx === 0 ? "YOU" : "VEX" };
    });
  }

  updateTowers(players) {
    players.forEach((p, idx) => {
      const ref = this.towerRefs[idx];
      if (!ref) return;
      const shortName = p.name.toUpperCase();
      if (ref.lastHp !== p.hp || ref.lastName !== shortName) {
        ref.lastHp = p.hp;
        ref.lastName = shortName;
        ref.grp.remove(ref.hpSprite);
        ref.hpSprite.material.map.dispose();
        ref.hpSprite.material.dispose();
        ref.hpSprite = makeTextSprite(`${shortName} · ${Math.max(0, p.hp)} HP`, idx === 0 ? "#1e3a8a" : "#7f1d1d", idx === 0 ? "#60a5fa" : "#f87171", "#ffffff", 1.28);
        ref.hpSprite.position.y = 3.05;
        ref.grp.add(ref.hpSprite);
      }
      if (ref.lastLands !== p.lands) {
        ref.lastLands = p.lands;
        while (ref.manaGroup.children.length) ref.manaGroup.remove(ref.manaGroup.children[0]);
        const count = Math.min(p.lands, 10);
        const col = idx === 0 ? 0x38bdf8 : 0xfb923c;
        const cMat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.6 });
        for (let i = 0; i < count; i++) {
          const ang = (i / Math.max(count, 6)) * Math.PI * 2;
          const shard = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.36, 5), cMat);
          shard.position.set(Math.cos(ang) * 0.78, 0.24, Math.sin(ang) * 0.78);
          ref.manaGroup.add(shard);
        }
      }
    });
  }

  buildUnitModel(unit, effPower, effTough, canActNow = false) {
    const grp = new THREE.Group();
    const teamColor = unit.owner === 0 ? 0x2563eb : 0xdc2626;
    const glowColor = unit.owner === 0 ? 0x60a5fa : 0xf87171;
    const accentColor = unit.owner === 0 ? 0xbfdbfe : 0xfecaca;
    const bodyMat = new THREE.MeshStandardMaterial({
      color: teamColor,
      emissive: teamColor,
      emissiveIntensity: unit.sick ? 0.05 : 0.22,
      roughness: 0.4,
      metalness: 0.25,
    });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28, metalness: 0.72 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.4, metalness: 0.6, roughness: 0.25 });

    // Owner-colored base plinth + bright rim ring
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.56, 0.14, 18), bodyMat);
    base.position.y = 0.07;
    base.castShadow = true;
    grp.add(base);

    const teamRing = new THREE.Mesh(
      new THREE.RingGeometry(0.52, 0.64, 24),
      new THREE.MeshBasicMaterial({ color: canActNow ? 0x4ade80 : glowColor, side: THREE.DoubleSide, transparent: true, opacity: canActNow ? 0.95 : 0.75 })
    );
    teamRing.rotation.x = -Math.PI / 2;
    teamRing.position.y = 0.02;
    grp.add(teamRing);
    if (canActNow) {
      this.animatedUnits.push({ type: "pulse", obj: teamRing, phase: unit.id });
    }

    const fig = buildFigure(unit.card, { color: teamColor, glow: glowColor });
    const model = fig.group;
    model.scale.set(1.95, 1.8, 1.95);
    // Figures face the enemy: player 0 sits at -X and faces +X, player 1 faces -X.
    // Desktop: figures face the enemy. Portrait phone: the camera looks along the board from the
    // player's side, so enemy-facing figures would show their backs; turn them toward the camera
    // (3/4 view) so faces, ears and snouts are readable.
    // Camera looks along +Z from the -Z side (player 0 bottom, player 1 top):
    // angle both teams 3/4 toward the camera so faces, weapons, and silhouettes stay readable.
    model.rotation.y = unit.owner === 0 ? Math.PI * 0.84 : -Math.PI * 0.84;
    grp.add(model);
    const arch = fig.figure;
    if (fig.flyer && fig.wL && fig.wR) {
      const hover = fig.hover ?? 0.45;
      model.position.y = hover;
      this.animatedUnits.push({ type: "flyer", obj: model, wL: fig.wL, wR: fig.wR, phase: unit.id * 1.3, baseY: hover, wLz: fig.wL.rotation.z, wRz: fig.wR.rotation.z });
    }
    if (fig.spin) this.animatedUnits.push({ type: "spin", obj: fig.spin, phase: unit.id });
    const badgeY = Math.max(1.62, (fig.top ?? 1.1) * 1.22 + (fig.flyer ? (fig.hover ?? 0.45) : 0) + 0.42);

    // Rotate and slump only the figure; the team-colored base stays in place.
    const spentPose = new THREE.Group();
    spentPose.position.y = 0.14;
    grp.remove(model);
    model.position.y -= 0.14;
    for (const a of this.animatedUnits) {
      if (a.type === "flyer" && a.obj === model) a.baseY -= 0.14;
    }
    spentPose.add(model);
    grp.add(spentPose);
    grp.userData.figureModel = model;
    grp.userData.spentPose = spentPose;
    grp.userData.spentMarkerY = Math.min(1.55, Math.max(1.15, badgeY - 0.25));
    grp.userData.teamRing = teamRing;
    if (unit.pacified) {
      const pacRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 6, 16), new THREE.MeshBasicMaterial({ color: 0xe2e8f0 }));
      pacRing.rotation.x = Math.PI / 2;
      pacRing.position.y = 0.42;
      grp.add(pacRing);
    }

    // Crisp P/T + keyword badge
    if (unit.isCombatant) {
      const icons = [];
      if (unit.keywords.includes("soar") || unit.keywords.includes("blink")) icons.push("✦");
      else if (unit.range > 1) icons.push("◎");
      if (unit.keywords.includes("bane")) icons.push("☠");
      if (unit.keywords.includes("quickstrike")) icons.push("⚡");
      if (unit.keywords.includes("lifelink")) icons.push("♥");
      if (unit.keywords.includes("defender")) icons.push("🛡");
      const iconStr = icons.length ? " " + icons.slice(0, 2).join("") : "";

      const remT = Math.max(0, effTough - unit.damage);
      const tag = unit.card.type === "planeswalker"
        ? `PW ${remT}${iconStr}`
        : `${effPower}/${remT}${iconStr}`;
      const bg = unit.sick ? "#334155" : (unit.owner === 0 ? "#1d4ed8" : "#b91c1c");
      const border = unit.movedDist >= 2 ? "#facc15" : (canActNow ? "#4ade80" : (unit.owner === 0 ? "#93c5fd" : "#fca5a5"));
      const sp = makeTextSprite(tag, bg, border, "#ffffff", 0.72);
      sp.position.set(0, 0.36, -0.32);
      grp.add(sp);
      grp.userData.spentStats = sp;
    } else {
      const sp = makeTextSprite("PILLAR", "#422006", "#facc15", "#fef08a", 0.66);
      sp.position.set(0, 0.42, -0.32);
      grp.add(sp);
    }

    return grp;
  }

  updateLeylines(engine) {
    for (const ref of this.leylineRefs) {
      const occ = engine.units.find(u => u.isCombatant && u.c === ref.c && u.r === ref.r);
      const owner = occ ? occ.owner : null;
      if (ref.lastOwner === owner) continue;
      ref.lastOwner = owner;
      const col = owner === 0 ? 0x38bdf8 : (owner === 1 ? 0xf87171 : 0x2dd4bf);
      const em = owner === 0 ? 0x0284c7 : (owner === 1 ? 0xdc2626 : 0x14b8a6);
      ref.rMat.color.setHex(col);
      ref.poolMat.color.setHex(col);
      ref.poolMat.opacity = owner !== null ? 0.52 : 0.34;
      ref.pulseMat.color.setHex(col);
      for (const cr of ref.crystals) {
        cr.mat.color.setHex(col);
        cr.mat.emissive.setHex(em);
        cr.mat.emissiveIntensity = owner !== null ? 1.15 : 0.85;
      }
      ref.grp.remove(ref.label);
      if (ref.label.material.map) ref.label.material.map.dispose();
      ref.label.material.dispose();
      const txt = owner === 0 ? "💎 +1 SPARK · YOU" : (owner === 1 ? "💎 +1 SPARK · VEX" : "💎 +1 SPARK");
      const bg = owner === 0 ? "#0c4a6e" : (owner === 1 ? "#7f1d1d" : "#042f2e");
      const bd = owner === 0 ? "#38bdf8" : (owner === 1 ? "#f87171" : "#2dd4bf");
      ref.label = makeTextSprite(txt, bg, bd, "#f0fdfa", 0.84);
      ref.label.position.set(0, 0.56, -0.78);
      ref.grp.add(ref.label);
    }
  }

  syncState(engine, highlights = {}) {
    this.updateTowers(engine.players);
    this.updateLeylines(engine);

    const hlColors = {
      deploy: 0x22c55e,
      move: 0x38bdf8,
      attack: 0xef4444,
      spell: 0xf59e0b,
      selected: 0xfacc15,
      declared: 0xfb923c,
      target: 0xef4444,
      attacker: 0xef4444,
      blocker: 0x4ade80,
      blockable: 0xf472b6,
      blocking: 0x38bdf8,
      opp: 0xfde047, // Vex's latest action (presentation only)
      oppfrom: 0xfbbf24,
      opptarget: 0xfb7185,
    };
    for (const [key, mesh] of this.hexMeshes.entries()) {
      const mode = highlights[key];
      const top = mesh.userData.topMat || mesh.material;
      if (mode && hlColors[mode]) {
        top.emissive.setHex(hlColors[mode]);
        top.emissiveIntensity = (mode === "selected" || mode === "opp" || mode === "oppfrom" || mode === "opptarget") ? 0.95 : 0.65;
      } else {
        top.emissive.setHex(0x000000);
        top.emissiveIntensity = 0;
      }
    }

    // Presentation cues recorded by the engine since the last sync
    const fxEvents = engine.fxEvents ? engine.fxEvents.splice(0) : [];
    const freshGame = this.fxEngine !== engine || this.fxRestoredAt !== (engine.restoredAt || 0);
    if (freshGame) {
      this.fxEngine = engine;
      this.fxRestoredAt = engine.restoredAt || 0;
      this.clearFx();
      this.spentStates = new Map();
    }
    if (!this.spentStates) this.spentStates = new Map();
    const pendingDeaths = new Set();
    if (!freshGame) {
      for (const ev of fxEvents) {
        if (ev.type === "attack") {
          if (ev.defDied && ev.targetUnitId != null) pendingDeaths.add(ev.targetUnitId);
          if (ev.attDied) pendingDeaths.add(ev.attackerId);
        }
      }
    }
    const liveIds = new Set(engine.units.map(u => u.id));
    const oldViews = this.unitViews || new Map();

    // Rebuild units
    while (this.unitGroup.children.length) this.unitGroup.remove(this.unitGroup.children[0]);
    this.animatedUnits = [];
    this.unitViews = new Map();
    // Units that vanished: keep a ghost so they can visibly fall/fade (held until dice settle for combat deaths)
    for (const [id, view] of oldViews.entries()) {
      if (liveIds.has(id)) continue;
      if (this.ghosts.has(id)) continue;
      this.vfxGroup.add(view.group);
      this.ghosts.set(id, { group: view.group, c: view.c, r: view.r, held: pendingDeaths.has(id) });
    }
    for (const u of engine.units) {
      const pos = hexToWorld(u.c, u.r);
      const canActNow =
        engine.winner === null &&
        engine.stack.length === 0 &&
        ((u.owner === engine.activePlayer &&
        (engine.mode !== "ai" || u.owner === 0)) ||
        (engine.phase === "COMBAT" && engine.combat && engine.combat.step === "block" && u.owner === 1 - engine.activePlayer && !(engine.mode === "ai" && u.owner === 1))) &&
        u.isCombatant && !u.tapped && !u.pacified && (!u.sick || (engine.combat && engine.combat.step === "block")) &&
        (
          (engine.phase === "MOVE" && u.moveLeft > 0) ||
          (engine.phase === "COMBAT" && !u.attacked && engine.getAttackableTargets(u).length > 0) ||
          (engine.phase === "COMBAT" && engine.combat && engine.combat.step === "block" && u.owner === 1 - engine.activePlayer && engine.legalBlocksFor(u.id).length > 0)
        );
      const model = this.buildUnitModel(u, engine.getUnitPower(u), engine.getUnitToughness(u), canActNow);
      model.position.set(pos.x, HEX_H / 2, pos.z);
      model.userData.unitId = u.id;
      this.unitGroup.add(model);
      this.unitViews.set(u.id, { group: model, c: u.c, r: u.r });
      this.syncSpentVisual(u, model, fxEvents, freshGame);
    }
    for (const id of this.spentStates.keys()) {
      if (!liveIds.has(id)) this.spentStates.delete(id);
    }

    if (!freshGame) this.playFxEvents(fxEvents);

    // Rebuild 3D Spell Stack totems
    while (this.stackGroup.children.length) this.stackGroup.remove(this.stackGroup.children[0]);
    this.animatedStack = [];
    engine.stack.forEach((item, idx) => {
      const tgt = item.target && item.target.c != null ? item.target : engine.players[item.caster].tower;
      const pos = hexToWorld(tgt.c, tgt.r);
      const grp = new THREE.Group();
      grp.position.set(pos.x, HEX_H / 2 + 1.1 + idx * 0.45, pos.z);

      const col = item.card.effect === "counter" ? 0x38bdf8 : (item.card.effect === "burn" ? 0xf97316 : (item.card.effect === "aoe_wrath" ? 0xffffff : 0xc084fc));
      const mat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.9, transparent: true, opacity: 0.9 });
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), mat);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.045, 8, 22), mat);
      ring.rotation.x = Math.PI / 2;
      grp.add(orb, ring);

      const label = makeTextSprite(`⚡ ${item.card.name}`, "#2e1065", "#c084fc", "#f3e8ff", 1.12);
      label.position.y = 0.72;
      grp.add(label);

      this.stackGroup.add(grp);
      this.animatedStack.push({ grp, orb, ring, phase: idx * 1.4 });
    });

    while (engine.lastVfx.length > 0) {
      const v = engine.lastVfx.shift();
      if (v.hex && v.hex.c != null) this.spawnBurst(v.hex.c, v.hex.r, v.color || 0xf59e0b);
    }
  }

  // ---------- Spent presentation, driven only by unit.tapped ----------
  syncSpentVisual(u, grp, events, freshGame) {
    const pose = grp.userData.spentPose;
    if (!pose) return;
    const tapped = !!u.tapped;
    let st = this.spentStates.get(u.id);
    if (!st || freshGame) {
      st = { tapped, from: tapped ? 1 : 0, to: tapped ? 1 : 0, start: 0, waits: [] };
      this.spentStates.set(u.id, st);
    }

    const attacks = events.filter(ev => ev.type === "attack" && ev.attackerId === u.id);
    if (st.tapped !== tapped) {
      st.tapped = tapped;
      st.waits = tapped && !freshGame ? attacks.map(ev => ev.fxId) : [];
    }
    st.unit = u;

    const materials = new Map();
    grp.userData.figureModel.traverse(o => {
      const list = Array.isArray(o.material) ? o.material : (o.material ? [o.material] : []);
      for (const m of list) {
        if (!m || !m.color || materials.has(m)) continue;
        const color = m.color.clone();
        const srgb = color.getStyle();
        const lum = color.r * 0.2126 + color.g * 0.7152 + color.b * 0.0722;
        // Keep the desaturated figure light enough to read on the night board.
        const gray = Math.max(0.10, lum * 0.95);
        const muted = new THREE.Color(gray * 1.02, gray * 1.02, gray * 1.08);
        materials.set(m, {
          color,
          muted: color.clone().lerp(muted, 0.9),
          emissive: m.emissive ? m.emissive.clone() : null,
          intensity: m.emissiveIntensity,
          srgb,
        });
      }
    });

    const marker = spentMarker();
    const bounds = new THREE.Box3();
    // Measure the upright figure relative to the unit group.
    grp.updateMatrixWorld(true);
    const model = grp.userData.figureModel;
    model.traverse(o => {
      if (!o.isMesh || !o.geometry) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const b = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
      bounds.union(b);
    });
    const origin = grp.getWorldPosition(new THREE.Vector3());
    const top = bounds.isEmpty() ? grp.userData.spentMarkerY : bounds.max.y - origin.y;
    marker.position.set(0, Math.max(1.05, top + 0.20), 0);
    if (grp.userData.spentStats) grp.userData.spentStats.renderOrder = 22;
    grp.add(marker);

    // A broken amber arc on the ground reinforces the upright marker.
    const arc = new THREE.Mesh(
      spentArcGeometry(),
      new THREE.MeshBasicMaterial({ color: 0xf0c77b, side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false })
    );
    arc.rotation.x = -Math.PI / 2;
    arc.position.y = 0.035;
    arc.raycast = () => {};
    marker.raycast = () => {};
    grp.add(arc);

    st.grp = grp;
    st.marker = marker;
    st.arc = arc;
    st.materials = materials;
    st.applied = -1;
    this.applySpentVisual(st, performance.now());
  }

  spentVisualValue(st, now) {
    if (!st.start) return st.to;
    const k = Math.min(1, Math.max(0, (now - st.start) / 420));
    const e = k * k * (3 - 2 * k);
    const value = st.from + (st.to - st.from) * e;
    if (k >= 1) st.start = 0;
    return value;
  }

  applySpentVisual(st, now) {
    const v = this.spentVisualValue(st, now);
    if (v === st.applied) return;
    st.applied = v;
    const grp = st.grp;
    const pose = grp.userData.spentPose;
    const owner = st.unit.owner;
    pose.rotation.order = "ZXY";
    pose.rotation.set(0.12 * v, (owner === 0 ? 1 : -1) * Math.PI / 2 * v, (owner === 0 ? -0.38 : 0.38) * v);
    pose.scale.set(1, 1 - 0.12 * v, 1);

    for (const [m, orig] of st.materials) {
      m.color.copy(orig.color).lerp(orig.muted, v);
      if (orig.emissive) {
        m.emissive.copy(orig.emissive).lerp(orig.muted, v * 0.8);
        m.emissiveIntensity = orig.intensity * (1 - 0.75 * v);
      }
    }
    st.marker.material.opacity = v;
    st.marker.visible = v > 0.001;
    st.arc.material.opacity = 0.9 * v;
    st.arc.visible = v > 0.001;
  }

  updateSpentVisuals() {
    if (!this.spentStates) return;
    const now = performance.now();
    const inBattle = !!(this.battleCam && this.battleCam.active);
    for (const st of this.spentStates.values()) {
      if (st.waits.length) {
        // Keep the fighter upright until every queued close-up has finished.
        const waiting = inBattle || st.waits.some(id => this.pendingAttacks.has(id));
        if (waiting) continue;
        st.waits = [];
      }
      const target = st.unit.tapped ? 1 : 0;
      if (st.to !== target) {
        st.from = this.spentVisualValue(st, now);
        st.to = target;
        st.start = now;
      }
      this.applySpentVisual(st, now);
    }
    // Keep close-ups uncluttered, including labels from earlier turns.
    for (const st of this.spentStates.values()) {
      st.marker.visible = !inBattle && st.applied > 0.001;
    }
  }

  spawnBurst(c, r, colorHex) {
    const pos = hexToWorld(c, r);
    const geo = new THREE.SphereGeometry(0.09, 6, 6);
    const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
    for (let i = 0; i < 14; i++) {
      const p = new THREE.Mesh(geo, mat.clone());
      p.position.set(pos.x, 0.7, pos.z);
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.6 + Math.random() * 2.4;
      const vy = 1.5 + Math.random() * 2.5;
      this.vfxGroup.add(p);
      this.vfxParticles.push({ mesh: p, vx: Math.cos(ang) * spd, vy, vz: Math.sin(ang) * spd, life: 0.65 });
    }
  }

  setupPointer() {
    const raycaster = new THREE.Raycaster();
    const ptr = new THREE.Vector2();
    let downX = 0, downY = 0;

    const dom = this.renderer.domElement;
    dom.addEventListener("pointerdown", (e) => { downX = e.clientX; downY = e.clientY; });
    dom.addEventListener("pointerup", (e) => {
      const moveDist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (moveDist > 10) return;
      const rect = dom.getBoundingClientRect();
      ptr.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ptr.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ptr, this.camera);
      const hits = raycaster.intersectObjects(this.hexPickables, false);
      if (hits.length > 0) {
        const { c, r } = hits[0].object.userData;
        if (this.onHexClick) this.onHexClick(c, r);
      }
    });
  }

  onResize() {
    const w = this.container.clientWidth || 800;
    const h = this.container.clientHeight || 600;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    if (!this.battleCam.active) this.resetCamera();
  }


  // ---------- Presentation animations (no effect on rules) ----------
  clearFx() {
    for (const g of this.ghosts.values()) this.vfxGroup.remove(g.group);
    this.ghosts.clear();
    this.fxTweens = [];
    this.pendingAttacks.clear();
    if (this.fxLayer) this.fxLayer.innerHTML = "";
  }

  addTween(dur, update, done) {
    this.fxTweens.push({ t0: performance.now(), dur, update, done });
  }

  updateFxTweens() {
    const now = performance.now();
    for (let i = this.fxTweens.length - 1; i >= 0; i--) {
      const tw = this.fxTweens[i];
      const k = Math.min(1, (now - tw.t0) / tw.dur);
      try { tw.update(k); } catch (e) { /* visual only */ }
      if (k >= 1) {
        this.fxTweens.splice(i, 1);
        if (tw.done) { try { tw.done(); } catch (e) { /* visual only */ } }
      }
    }
  }

  hexScreen(c, r, y = 1.6) {
    const v = hexToWorld(c, r);
    v.y = y;
    v.project(this.camera);
    const rect = this.renderer.domElement.getBoundingClientRect();
    return {
      x: rect.left + ((v.x + 1) / 2) * rect.width,
      y: rect.top + ((-v.y + 1) / 2) * rect.height,
    };
  }

  floatText(c, r, text, cls = "", delay = 0) {
    if (!this.fxLayer) return;
    const el = document.createElement("div");
    el.className = ("dmg-float " + cls).trim();
    el.textContent = text;
    const p = this.hexScreen(c, r, 1.9);
    el.style.left = p.x + "px";
    el.style.top = p.y + "px";
    el.style.animationDelay = delay + "ms";
    this.fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 1200 + delay);
  }

  flashObject(root, color = 0xff3b3b, times = 3) {
    if (!root) return;
    const mats = [];
    root.traverse(o => {
      if (o.isMesh && o.material && !Array.isArray(o.material) && o.material.emissive) {
        mats.push({ m: o.material, e: o.material.emissive.getHex(), i: o.material.emissiveIntensity });
      }
    });
    if (!mats.length) return;
    this.addTween(480, (k) => {
      const on = k < 1 && Math.floor(k * times * 2) % 2 === 0;
      for (const x of mats) {
        if (on) { x.m.emissive.setHex(color); x.m.emissiveIntensity = 1.8; }
        else { x.m.emissive.setHex(x.e); x.m.emissiveIntensity = x.i; }
      }
    }, () => {
      for (const x of mats) { x.m.emissive.setHex(x.e); x.m.emissiveIntensity = x.i; }
    });
  }

  shakeObject(group) {
    if (!group) return;
    const bx = group.position.x;
    this.addTween(420, (k) => {
      group.position.x = bx + Math.sin(k * Math.PI * 6) * 0.13 * (1 - k);
    }, () => { group.position.x = bx; });
  }

  viewGroup(id) {
    const v = this.unitViews.get(id);
    if (v) return v.group;
    const g = this.ghosts.get(id);
    return g ? g.group : null;
  }

  lunge(attackerId, fromHex, toHex, ranged) {
    const obj = this.viewGroup(attackerId);
    if (!obj || !fromHex || !toHex) return;
    const a = hexToWorld(fromHex.c, fromHex.r);
    const b = hexToWorld(toHex.c, toHex.r);
    const dx = b.x - a.x, dz = b.z - a.z;
    const frac = ranged ? 0.12 : 0.45;
    const baseY = obj.position.y;
    this.flashObject(obj, 0xfff7ae, 1);
    this.addTween(ranged ? 300 : 380, (k) => {
      const wave = k < 0.4 ? k / 0.4 : 1 - (k - 0.4) / 0.6;
      obj.position.x = a.x + dx * frac * wave;
      obj.position.z = a.z + dz * frac * wave;
      obj.position.y = baseY + (ranged ? 0 : 0.18 * wave);
    }, () => {
      obj.position.x = a.x; obj.position.z = a.z; obj.position.y = baseY;
    });
    if (ranged) this.spawnShot(fromHex, toHex);
  }

  spawnShot(fromHex, toHex) {
    const a = hexToWorld(fromHex.c, fromHex.r);
    const b = hexToWorld(toHex.c, toHex.r);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
    mesh.position.set(a.x, 1.0, a.z);
    this.vfxGroup.add(mesh);
    this.addTween(220, (k) => {
      mesh.position.set(a.x + (b.x - a.x) * k, 1.0 + Math.sin(k * Math.PI) * 0.4, a.z + (b.z - a.z) * k);
    }, () => { this.vfxGroup.remove(mesh); mesh.material.dispose(); });
  }

  slideUnit(unitId, from, to) {
    const v = this.unitViews.get(unitId);
    if (!v || !from || from.c == null) return;
    gameAudio.play("move");
    const obj = v.group;
    const a = hexToWorld(from.c, from.r);
    const b = hexToWorld(to.c, to.r);
    const baseY = obj.position.y;
    obj.position.x = a.x; obj.position.z = a.z;
    this.addTween(300, (k) => {
      const e = 1 - Math.pow(1 - k, 3);
      obj.position.x = a.x + (b.x - a.x) * e;
      obj.position.z = a.z + (b.z - a.z) * e;
      obj.position.y = baseY + Math.sin(k * Math.PI) * 0.22;
    }, () => { obj.position.x = b.x; obj.position.z = b.z; obj.position.y = baseY; });
  }

  releaseGhost(id, delay = 0) {
    const g = this.ghosts.get(id);
    if (!g) return;
    g.held = false;
    g.scheduled = true;
    setTimeout(() => this.fadeGhost(id), delay);
  }

  fadeGhost(id) {
    const g = this.ghosts.get(id);
    if (!g || g.fading) return;
    g.fading = true;
    gameAudio.play("death");
    const grp = g.group;
    const mats = [];
    grp.traverse(o => {
      const ms = Array.isArray(o.material) ? o.material : (o.material ? [o.material] : []);
      for (const m of ms) {
        m.transparent = true;
        mats.push({ m, o: m.opacity });
      }
    });
    const y0 = grp.position.y;
    const dir = Math.random() < 0.5 ? 1 : -1;
    this.addTween(620, (k) => {
      grp.rotation.z = dir * k * 1.45;
      grp.position.y = y0 - k * 0.35;
      for (const x of mats) x.m.opacity = x.o * (1 - k);
    }, () => {
      this.vfxGroup.remove(grp);
      this.ghosts.delete(id);
    });
  }

  hitTower(owner, c, r, amount, hpAfter, delay = 0, snd = "towerHit") {
    setTimeout(() => {
      const ref = this.towerRefs[owner];
      if (ref) {
        this.flashObject(ref.grp, amount > 0 ? 0xff3b3b : 0xffffff, 3);
        if (amount > 0) this.shakeObject(ref.grp);
      }
      if (amount > 0) gameAudio.play(snd);
      else if (snd !== "towerHit") gameAudio.play("miss");
      this.spawnBurst(c, r, amount > 0 ? 0xef4444 : 0x94a3b8);
      if (amount > 0) {
        this.floatText(c, r, "-" + amount, "tower-hit");
        if (hpAfter != null) this.floatText(c, r, Math.max(0, hpAfter) + " HP left", "hp-left", 280);
      } else {
        this.floatText(c, r, "MISS", "miss");
      }
    }, delay);
  }

  hitUnit(unitId, c, r, amount, opts = {}) {
    const delay = opts.delay || 0;
    const label = opts.label || null;
    setTimeout(() => {
      const grp = this.viewGroup(unitId);
      if (opts.sfx !== false) gameAudio.play(amount > 0 ? "hit" : "miss");
      if (amount > 0) {
        this.flashObject(grp, 0xff3b3b, 3);
        this.shakeObject(grp);
        this.spawnBurst(c, r, 0xf97316);
        this.floatText(c, r, "-" + amount, "unit-hit");
        if (label) this.floatText(c, r, label, "hp-left", 260);
      } else {
        this.floatText(c, r, "MISS", "miss");
      }
    }, delay);
  }

  playFxEvents(events) {
    const combatDeaths = new Set();
    for (const ev of events) {
      if (ev.type === "attack") {
        if (ev.defDied && ev.targetUnitId != null) combatDeaths.add(ev.targetUnitId);
        if (ev.attDied) combatDeaths.add(ev.attackerId);
      }
    }
    for (const ev of events) {
      if (ev.type === "move") {
        this.slideUnit(ev.unitId, ev.from, ev.to);
      } else if (ev.type === "damage") {
        if (ev.kind === "tower") this.hitTower(ev.owner, ev.c, ev.r, ev.amount, ev.hpAfter);
        else this.hitUnit(ev.unitId, ev.c, ev.r, ev.amount);
      } else if (ev.type === "death") {
        if (!combatDeaths.has(ev.unitId)) this.releaseGhost(ev.unitId, 260);
      } else if (ev.type === "attack") {
        const hasCounter = ev.counterDmg != null;
        this.pendingAttacks.set(ev.fxId, { ev, attackDone: false, counterDone: !hasCounter });
        // Safety: if the dice UI never reports back, play the impact anyway.
        // Longer staged fights can queue several fights; only recover if the UI never reports back.
        setTimeout(() => this.finishAttackFx(ev.fxId), 120000);
      }
    }
    for (const [id, g] of this.ghosts.entries()) {
      if (!g.held && !g.fading && !g.scheduled) this.releaseGhost(id, 200);
    }
  }

  // Called by the dice tray when the attack dice settle
  onAttackDiceSettled(fxId) {
    const p = this.pendingAttacks.get(fxId);
    if (!p || p.attackDone) return;
    p.attackDone = true;
    const ev = p.ev;
    const ranged = ev.attackerHex && ev.targetHex && hexDist(ev.attackerHex, ev.targetHex) > 1;
    this.lunge(ev.attackerId, ev.attackerHex, ev.targetHex, ranged);
    const impactDelay = 160;
    {
      const crit = !!(ev.crits);
      if (ev.targetKind !== "tower") {
        const snd = ev.dmg > 0 ? (crit ? "crit" : "hit") : "miss";
        setTimeout(() => gameAudio.play(snd), impactDelay);
      }
    }
    if (ev.targetKind === "tower") {
      this.hitTower(ev.targetOwner, ev.targetHex.c, ev.targetHex.r, ev.dmg, ev.hpAfter, impactDelay, ev.crits ? "crit" : "towerHit");
    } else {
      this.hitUnit(ev.targetUnitId, ev.targetHex.c, ev.targetHex.r, ev.dmg, { sfx: false, delay: impactDelay, label: ev.lethal && ev.dmg > 0 ? "Deathtouch" : null });
      if (ev.defDied && !p.deferDeaths) setTimeout(() => this.releaseGhost(ev.targetUnitId, 420), impactDelay);
      if (ev.trample) this.hitTower(ev.trample.owner, ev.trample.c, ev.trample.r, ev.trample.amount, ev.trample.hpAfter, impactDelay + 350);
    }
    if (p.counterDone) this.completeAttack(fxId);
  }

  // Called by the dice tray when the counter-strike dice settle
  onCounterDiceSettled(fxId) {
    const p = this.pendingAttacks.get(fxId);
    if (!p || p.counterDone) return;
    p.counterDone = true;
    const ev = p.ev;
    if (!p.attackDone) this.onAttackDiceSettled(fxId);
    this.lunge(ev.targetUnitId, ev.targetHex, ev.attackerHex, false);
    this.hitUnit(ev.attackerId, ev.attackerHex.c, ev.attackerHex.r, ev.counterDmg || 0, { sfx: false, delay: 160 });
    setTimeout(() => gameAudio.play((ev.counterDmg || 0) > 0 ? (ev.counterCrits ? "crit" : "hit") : "miss"), 160);
    if (ev.attDied && !p.deferDeaths) setTimeout(() => this.releaseGhost(ev.attackerId, 460), 160);
    this.completeAttack(fxId);
  }

  finishAttackFx(fxId) {
    const p = this.pendingAttacks.get(fxId);
    if (!p) return;
    if (!p.attackDone) this.onAttackDiceSettled(fxId);
    if (!p.counterDone) this.onCounterDiceSettled(fxId);
    this.completeAttack(fxId);
  }

  completeAttack(fxId) {
    const p = this.pendingAttacks.get(fxId);
    if (!p || !p.attackDone || !p.counterDone) return;
    this.pendingAttacks.delete(fxId);
  }

  releaseBattleDeaths(ev) {
    if (!ev) return;
    if (ev.defDied && ev.targetUnitId != null) {
      const g = this.ghosts.get(ev.targetUnitId);
      if (g && !g.scheduled && !g.fading) this.releaseGhost(ev.targetUnitId, 0);
    }
    if (ev.attDied) {
      const g = this.ghosts.get(ev.attackerId);
      if (g && !g.scheduled && !g.fading) this.releaseGhost(ev.attackerId, 0);
    }
  }

  // Figures are modeled facing +Z; their inner model holds the board orientation.
  applyBattleFacing() {
    const f = this.battleCam && this.battleCam.facing;
    if (!f) return;
    const saved = this.battleCam.facingSaved || (this.battleCam.facingSaved = new Map());
    for (const [id, angle] of f) {
      const grp = this.viewGroup(id);
      if (!grp) continue;
      const model = grp.userData.figureModel || grp.children.find(c => c.userData && c.userData.figure);
      if (!model) continue;
      if (!saved.has(model)) saved.set(model, { y: model.rotation.y, z: model.rotation.z });
      model.rotation.y = angle - grp.rotation.y;
      model.rotation.z = 0;
    }
  }

  restoreBattleFacing() {
    const saved = this.battleCam.facingSaved;
    if (saved) {
      for (const [model, r] of saved) {
        model.rotation.y = r.y;
        model.rotation.z = r.z;
      }
      saved.clear();
    }
    this.battleCam.facing = null;
  }

  // ---------- Pokemon-style Combat Camera & 3D Tumbling Dice ----------
  isBattleCameraActive() {
    return !!this.battleCam.active;
  }

  tweenCameraTo(pos, target, fov, durMs = 360, onDone = null) {
    const p0 = this.camera.position.clone();
    const t0 = this.controls.target.clone();
    const f0 = this.camera.fov;
    const p1 = pos.clone();
    const t1 = target.clone();
    const f1 = fov;
    this.battleCam.camTween = {
      t0: performance.now(), dur: durMs,
      update: (k) => {
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        this.camera.position.lerpVectors(p0, p1, e);
        this.controls.target.lerpVectors(t0, t1, e);
        this.camera.fov = f0 + (f1 - f0) * e;
        this.camera.updateProjectionMatrix();
        this.camera.lookAt(this.controls.target);
      },
      done: onDone,
    };
  }

  enterBattleCamera(fxId) {
    const p = this.pendingAttacks.get(fxId);
    if (!p || !p.ev || !p.ev.attackerHex || !p.ev.targetHex) return false;
    const ev = p.ev;
    p.deferDeaths = true;
    this.restoreBattleFacing();
    if (!this.battleCam.active) {
      this.battleCam.saved = this.battleCam.returning || {
        pos: this.camera.position.clone(),
        target: this.controls.target.clone(),
        fov: this.camera.fov,
      };
      this.battleCam.returning = null;
    }
    this.battleCam.active = true;
    this.controls.enabled = false;

    const aPos = hexToWorld(ev.attackerHex.c, ev.attackerHex.r);
    const dPos = hexToWorld(ev.targetHex.c, ev.targetHex.r);
    const mid = aPos.clone().add(dPos).multiplyScalar(0.5);

    const dir = dPos.clone().sub(aPos);
    dir.y = 0;
    const sep = Math.max(1.2, dir.length());
    if (dir.lengthSq() < 0.001) dir.set(0, 0, 1);
    dir.normalize();

    // Rotate attacker and defender figures to face each other
    this.battleCam.facing = [[ev.attackerId, Math.atan2(dir.x, dir.z)]];
    if (ev.targetKind !== "tower" && ev.targetUnitId != null) {
      this.battleCam.facing.push([ev.targetUnitId, Math.atan2(-dir.x, -dir.z)]);
    }
    this.applyBattleFacing();

    // Side-on perpendicular vector; pick the side closer to the current camera so it feels natural
    const s1 = new THREE.Vector3(-dir.z, 0, dir.x);
    const s2 = new THREE.Vector3(dir.z, 0, -dir.x);
    const camDir = this.camera.position.clone().sub(mid); camDir.y = 0;
    const side = camDir.dot(s1) >= camDir.dot(s2) ? s1 : s2;

    const isPortrait = this.isPortraitView();
    const dist = (isPortrait ? 8.2 : 6.0) + Math.min(2.4, (sep - 1.5) * 0.8);
    const height = isPortrait ? 3.55 : 2.65;
    const fov = isPortrait ? 44 : 38;

    const camPos = mid.clone().addScaledVector(side, dist);
    camPos.y = height;
    const lookTarget = mid.clone();
    lookTarget.y = 0.82;

    // Gentle warm fill keeps combatants and dice readable during the close-up.
    this.battleFill.target.position.copy(mid);
    this.battleFill.position.copy(mid).addScaledVector(side, 3).add(new THREE.Vector3(0, 4, 0));
    this.battleFill.intensity = 0.45;

    this.battleCam.focusMid = mid.clone();
    this.battleCam.camSide = side.clone();
    this.battleCam.fightDir = dir.clone();

    this.tweenCameraTo(camPos, lookTarget, fov, ev.counterDmg != null ? 650 : 750);
    return true;
  }

  exitBattleCamera(immediate = false) {
    if (this.battleFill) this.battleFill.intensity = 0;
    this.clearBattleDice();
    if (!this.battleCam.active) {
      if (immediate && this.battleCam.returning) {
        this.battleCam.returning = null;
        this.battleCam.camTween = null;
        this.controls.enabled = true;
        this.resetCamera();
      }
      return;
    }
    this.restoreBattleFacing();
    this.battleCam.active = false;
    const saved = this.battleCam.saved;
    this.battleCam.saved = null;
    if (immediate || !saved) {
      this.battleCam.camTween = null;
      this.battleCam.returning = null;
      this.controls.enabled = true;
      this.resetCamera();
      return;
    }
    this.battleCam.returning = saved;
    this.tweenCameraTo(saved.pos, saved.target, saved.fov, this.battleCam.returnMs || 700, () => {
      this.battleCam.returning = null;
      this.controls.enabled = true;
      this.controls.update();
    });
  }

  clearBattleDice() {
    for (const d of this.battleDice) {
      this.battleDiceGroup.remove(d.mesh);
      if (d.halo) this.battleDiceGroup.remove(d.halo);
      d.mesh.geometry.dispose();
      if (Array.isArray(d.mesh.material)) d.mesh.material.forEach(m => m.dispose());
      if (d.halo) { d.halo.geometry.dispose(); d.halo.material.dispose(); }
    }
    this.battleDice = [];
  }

  rollBattleDice(diceArray, isCounter = false, durMs = 820) {
    this.clearBattleDice();
    if (!diceArray || diceArray.length === 0) return;

    const mid = this.battleCam.focusMid ? this.battleCam.focusMid.clone() : new THREE.Vector3(0, 0, 0);
    const side = this.battleCam.camSide ? this.battleCam.camSide.clone() : new THREE.Vector3(0, 0, -1);
    const along = this.battleCam.fightDir ? this.battleCam.fightDir.clone() : new THREE.Vector3(1, 0, 0);

    const n = Math.min(diceArray.length, 8);
    const size = n > 5 ? 0.36 : 0.44;
    const spacing = size * 1.38;
    const baseCenter = mid.clone().addScaledVector(side, 1.15);
    const now = performance.now();

    for (let i = 0; i < n; i++) {
      const d = diceArray[i];
      const offset = (i - (n - 1) / 2) * spacing;
      const landPos = baseCenter.clone().addScaledVector(along, offset);
      landPos.y = HEX_H / 2 + size / 2 + 0.04;

      const geo = new THREE.BoxGeometry(size, size, size);
      const mats = DIE_FACE_ORDER.map(v => {
        const tex = getDieFaceTexture(v, "normal");
        return new THREE.MeshStandardMaterial({
          map: tex,
          emissive: 0xffffff,
          emissiveMap: tex,
          emissiveIntensity: 0.32,
          roughness: 0.32,
          metalness: 0.05,
        });
      });
      const mesh = new THREE.Mesh(geo, mats);
      mesh.castShadow = true;

      const startPos = landPos.clone();
      startPos.y += 2.1 + (i % 3) * 0.25;
      startPos.addScaledVector(side, -0.5);
      mesh.position.copy(startPos);

      // Slight yaw so top face aligns nicely with camera
      const yaw = Math.atan2(side.x, side.z) + (Math.random() - 0.5) * 0.22;
      const targetQuat = dieQuatForTop(d.val, yaw);

      // Glow halo under settled die
      const haloColor = d.crit ? 0xfacc15 : (d.hit ? 0x22c55e : 0x64748b);
      const haloMat = new THREE.MeshBasicMaterial({ color: haloColor, transparent: true, opacity: 0.0, side: THREE.DoubleSide });
      const halo = new THREE.Mesh(new THREE.RingGeometry(size * 0.56, size * 0.84, 24), haloMat);
      halo.rotation.x = -Math.PI / 2;
      halo.position.set(landPos.x, HEX_H / 2 + 0.025, landPos.z);

      this.battleDiceGroup.add(mesh, halo);
      this.battleDice.push({
        mesh, halo, haloMat, d, startPos, landPos, targetQuat,
        t0: now + i * 40,
        dur: Math.max(480, durMs - i * 40),
        spin: new THREE.Vector3(
          (Math.random() > 0.5 ? 1 : -1) * (10 + Math.random() * 6),
          (Math.random() > 0.5 ? 1 : -1) * (8 + Math.random() * 5),
          (Math.random() > 0.5 ? 1 : -1) * (9 + Math.random() * 6)
        ),
        settled: false,
      });
    }
  }

  settleOneDie(item) {
    if (item.settled) return;
    item.settled = true;
    item.mesh.position.copy(item.landPos);
    item.mesh.quaternion.copy(item.targetQuat);
    const tint = item.d.crit ? "crit" : (item.d.hit ? "hit" : "miss");
    const faceIdx = DIE_FACE_ORDER.indexOf(item.d.val);
    if (faceIdx >= 0 && Array.isArray(item.mesh.material)) {
      item.mesh.material[faceIdx].map = getDieFaceTexture(item.d.val, tint);
      item.mesh.material[faceIdx].emissiveMap = item.mesh.material[faceIdx].map;
      item.mesh.material[faceIdx].emissive = new THREE.Color(0xffffff);
      item.mesh.material[faceIdx].emissiveIntensity = 0.42;
      item.mesh.material[faceIdx].needsUpdate = true;
    }
    item.haloMat.opacity = item.d.hit ? 0.92 : 0.45;
  }

  skipBattleDice() {
    for (const item of this.battleDice) this.settleOneDie(item);
  }

  updateBattleDice(now) {
    for (const item of this.battleDice) {
      if (item.settled) continue;
      const elapsed = now - item.t0;
      if (elapsed < 0) continue;
      const k = Math.min(1, elapsed / item.dur);
      if (k >= 1) {
        this.settleOneDie(item);
        continue;
      }
      // Horizontal ease to landing spot
      const hk = 1 - Math.pow(1 - k, 2.2);
      item.mesh.position.x = item.startPos.x + (item.landPos.x - item.startPos.x) * hk;
      item.mesh.position.z = item.startPos.z + (item.landPos.z - item.startPos.z) * hk;

      // Vertical drop + 2 crisp bounces
      let bounceH = 0;
      if (k < 0.52) {
        const u = k / 0.52;
        bounceH = (1 - u * u) * 2.1;
      } else if (k < 0.80) {
        const u = (k - 0.52) / 0.28;
        bounceH = Math.sin(u * Math.PI) * 0.62;
      } else {
        const u = (k - 0.80) / 0.20;
        bounceH = Math.sin(u * Math.PI) * 0.16;
      }
      item.mesh.position.y = item.landPos.y + bounceH;

      // Tumble freely, then slerp cleanly onto the exact rolled face in the final 28%
      const tumbleQ = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(item.spin.x * k, item.spin.y * k, item.spin.z * k)
      );
      if (k < 0.72) {
        item.mesh.quaternion.copy(tumbleQ);
      } else {
        const sk = (k - 0.72) / 0.28;
        item.mesh.quaternion.copy(tumbleQ).slerp(item.targetQuat, sk * sk * (3 - 2 * sk));
      }
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;

    for (const ref of this.towerRefs) {
      if (ref) {
        ref.crystal.rotation.y = t * 1.1;
        ref.crystal.position.y = 2.18 + Math.sin(t * 2.2) * 0.08;
      }
    }

    for (const a of this.animatedUnits) {
      if (a.type === "flyer") {
        a.obj.position.y = a.baseY + Math.sin(t * 3.0 + a.phase) * 0.08;
        a.wL.rotation.z = a.wLz + Math.sin(t * 6.5 + a.phase) * 0.22;
        a.wR.rotation.z = a.wRz - Math.sin(t * 6.5 + a.phase) * 0.22;
      } else if (a.type === "spin") {
        a.obj.rotation.y = t * 1.4 + a.phase;
      } else if (a.type === "pulse") {
        const s = 1.0 + Math.sin(t * 4.5 + a.phase) * 0.08;
        a.obj.scale.set(s, s, 1);
      }
    }

    for (const s of this.animatedStack) {
      s.orb.rotation.y = t * 2.5 + s.phase;
      s.ring.rotation.z = -t * 1.8;
    }

    for (let i = this.vfxParticles.length - 1; i >= 0; i--) {
      const p = this.vfxParticles[i];
      p.life -= dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.vy -= 6.5 * dt;
      p.mesh.material.opacity = Math.max(0, p.life / 0.65);
      if (p.life <= 0) {
        this.vfxGroup.remove(p.mesh);
        p.mesh.material.dispose();
        this.vfxParticles.splice(i, 1);
      }
    }

    for (const ref of this.leylineRefs) {
      ref.crystalOrbit.rotation.y = t * (ref.lastOwner !== null ? 1.5 : 0.75);
      for (const cr of ref.crystals) {
        cr.mesh.position.y = 0.42 + Math.sin(t * 2.6 + cr.phase) * 0.07;
        cr.mesh.rotation.y = t * 1.8 + cr.phase;
      }
      if (ref.lastOwner !== null) {
        const p = (t * 0.85) % 1;
        const sc = 0.9 + p * 0.55;
        ref.pulseRing.scale.set(sc, sc, 1);
        ref.pulseRing.position.y = 0.03 + p * 0.55;
        ref.pulseMat.opacity = (1 - p) * 0.75;
      } else {
        ref.pulseMat.opacity = 0;
      }
    }

    const nowMs = performance.now();
    this.updateSpentVisuals();
    if (this.battleCam.active) this.applyBattleFacing();
    if (this.battleCam.camTween) {
      const ct = this.battleCam.camTween;
      const k = Math.min(1, (nowMs - ct.t0) / ct.dur);
      ct.update(k);
      if (k >= 1) {
        this.battleCam.camTween = null;
        if (ct.done) ct.done();
      }
    }
    if (this.battleDice.length > 0) this.updateBattleDice(nowMs);

    this.updateFxTweens();

    if (!this.battleCam.active && !this.battleCam.camTween) this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}
