// HexMagic 3D Tabletop Renderer (Three.js)
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { COLS, ROWS, P1_TOWER, P2_TOWER, LEYLINES, hexDist } from "./engine.js";

const HEX_RADIUS = 1.0;
const HEX_H = 0.24;

export function hexToWorld(c, r) {
  const x = HEX_RADIUS * 1.54 * c;
  const z = HEX_RADIUS * Math.sqrt(3) * 1.03 * (r + 0.5 * (c & 1));
  const centerX = HEX_RADIUS * 1.54 * ((COLS - 1) / 2);
  const centerZ = HEX_RADIUS * Math.sqrt(3) * 1.03 * ((ROWS - 1) / 2 + 0.25);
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

export class HexScene3D {
  constructor(container, onHexClick) {
    this.container = container;
    this.onHexClick = onHexClick;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b1020);
    this.scene.fog = new THREE.FogExp2(0x0b1020, 0.011);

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
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 1.15);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff7ed, 1.45);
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

    const rim = new THREE.DirectionalLight(0x60a5fa, 0.6);
    rim.position.set(-10, 10, -8);
    this.scene.add(rim);

    // Tabletop surface
    const tableGeo = new THREE.PlaneGeometry(46, 36);
    const tableMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9, metalness: 0.1 });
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
    this.scene.add(this.unitGroup, this.stackGroup, this.vfxGroup, this.towerGroup);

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
    this.buildTowers();
    this.setupPointer();

    window.addEventListener("resize", () => this.onResize());
    this.clock = new THREE.Clock();
    this.animate();
  }

  // Fit the full 7x5 board + both towers inside the viewport (portrait or landscape)
  resetCamera() {
    const w = this.container.clientWidth || 800;
    const h = this.container.clientHeight || 600;
    const aspect = w / h;
    const isPortrait = aspect < 0.92;

    if (isPortrait) {
      // Portrait phone view: P1 Tower (blue) at BOTTOM closest to your hand, Gameboy Tower (red) at TOP!
      // Horizontal axis is Z (board width ~10.0), vertical axis is X (board length ~11.4 + towers).
      const fov = 44;
      this.camera.fov = fov;
      this.camera.aspect = aspect;
      this.camera.updateProjectionMatrix();

      const tanHalfFov = Math.tan((fov * Math.PI) / 360);
      const halfZ = 5.45; // Z half-span with comfortable side margin
      const distForWidth = halfZ / (tanHalfFov * aspect);
      const distForHeight = 10.5 / tanHalfFov;
      const dist = Math.max(distForWidth, distForHeight, 22);

      // Slight vertical offset so board sits centered in the open window between top HUD and bottom hand drawer
      const targetX = -0.35;
      const elev = 1.06; // ~61 degrees above horizon for clear hex picking + 3D silhouette
      this.camera.position.set(
        targetX - Math.cos(elev) * dist,
        Math.sin(elev) * dist,
        0
      );
      this.controls.target.set(targetX, 0.2, 0);
    } else {
      // Landscape / Desktop view: P1 Tower left, Gameboy Tower right
      const fov = 42;
      this.camera.fov = fov;
      this.camera.aspect = aspect;
      this.camera.updateProjectionMatrix();

      const tanHalfFov = Math.tan((fov * Math.PI) / 360);
      const halfX = 6.2; // Full width including both towers + HP badges
      const distForWidth = halfX / (tanHalfFov * aspect);
      const distForHeight = 6.4 / tanHalfFov;
      const dist = Math.max(distForWidth, distForHeight, 14.5);

      const elev = 0.86; // ~49 degrees
      const targetZ = 0.55; // shift slightly up so bottom hand drawer doesn't cover row 5
      this.camera.position.set(
        0,
        Math.sin(elev) * dist,
        targetZ + Math.cos(elev) * dist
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

    for (let c = 0; c < COLS; c++) {
      for (let r = 0; r < ROWS; r++) {
        const pos = hexToWorld(c, r);
        const isLey = LEYLINES.some(l => l.c === c && l.r === r);
        const d1 = hexDist({ c, r }, P1_TOWER);
        const d2 = hexDist({ c, r }, P2_TOWER);

        let baseColor = 0x1e293b;
        if (d1 <= 2) baseColor = 0x172554;
        else if (d2 <= 2) baseColor = 0x3b1219;
        if (isLey) baseColor = 0x115e59;

        const mat = new THREE.MeshStandardMaterial({
          color: baseColor,
          roughness: 0.7,
          metalness: 0.15,
          emissive: new THREE.Color(0x000000),
          emissiveIntensity: 0.45,
        });
        const mesh = new THREE.Mesh(hexGeo, mat);
        mesh.position.set(pos.x, 0, pos.z);
        mesh.receiveShadow = true;
        mesh.userData = { c, r, baseColor, isLey };
        this.scene.add(mesh);
        this.hexMeshes.set(`${c},${r}`, mesh);
        this.hexPickables.push(mesh);

        if (isLey) {
          const rMat = new THREE.MeshBasicMaterial({ color: 0x2dd4bf, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
          const ring = new THREE.Mesh(ringGeo, rMat);
          ring.position.set(pos.x, HEX_H / 2 + 0.018, pos.z);
          this.scene.add(ring);
        }
      }
    }
  }

  buildTowers() {
    [P1_TOWER, P2_TOWER].forEach((posHex, idx) => {
      const pos = hexToWorld(posHex.c, posHex.r);
      const grp = new THREE.Group();
      grp.position.set(pos.x, HEX_H / 2, pos.z);

      const teamColor = idx === 0 ? 0x3b82f6 : 0xef4444;
      const glowColor = idx === 0 ? 0x60a5fa : 0xf87171;
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65, metalness: 0.25 });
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

      const label = idx === 0 ? "YOU · 20 HP" : "GAMEBOY · 20 HP";
      const hpSprite = makeTextSprite(label, idx === 0 ? "#1e3a8a" : "#7f1d1d", idx === 0 ? "#60a5fa" : "#f87171", "#ffffff", 1.28);
      hpSprite.position.y = 3.05;
      grp.add(hpSprite);

      this.towerGroup.add(grp);
      this.towerRefs[idx] = { grp, crystal, manaGroup, hpSprite, lastHp: 20, lastLands: 0, lastName: idx === 0 ? "YOU" : "GAMEBOY" };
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

    const arch = unit.card.archetype || "warrior";
    const model = new THREE.Group();
    model.scale.setScalar(1.08);
    grp.add(model);

    if (arch === "flyer") {
      model.position.y = 0.65;
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.74, 6), bodyMat);
      body.position.y = 0.36;
      model.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), metalMat);
      head.position.y = 0.8;
      model.add(head);
      const wingGeo = new THREE.BoxGeometry(0.66, 0.07, 0.28);
      const wL = new THREE.Mesh(wingGeo, new THREE.MeshStandardMaterial({ color: accentColor, emissive: teamColor, emissiveIntensity: 0.3 }));
      wL.position.set(-0.44, 0.54, 0);
      wL.rotation.z = 0.35;
      const wR = wL.clone();
      wR.position.set(0.44, 0.54, 0);
      wR.rotation.z = -0.35;
      model.add(wL, wR);
      this.animatedUnits.push({ type: "flyer", obj: model, wL, wR, phase: unit.id * 1.3 });
    } else if (arch === "beast") {
      const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.38, 0), bodyMat);
      torso.position.y = 0.46;
      torso.scale.set(1.15, 0.98, 1.0);
      model.add(torso);
      const hornGeo = new THREE.ConeGeometry(0.09, 0.34, 5);
      const h1 = new THREE.Mesh(hornGeo, metalMat); h1.position.set(-0.24, 0.78, 0.14); h1.rotation.z = 0.4;
      const h2 = new THREE.Mesh(hornGeo, metalMat); h2.position.set(0.24, 0.78, 0.14); h2.rotation.z = -0.4;
      model.add(h1, h2);
    } else if (arch === "archer") {
      const cloak = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.8, 8), bodyMat);
      cloak.position.y = 0.5;
      model.add(cloak);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), darkMat);
      head.position.y = 0.96;
      model.add(head);
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.04, 6, 12, Math.PI), goldMat);
      bow.position.set(0.28, 0.64, 0.12);
      bow.rotation.z = -Math.PI / 2;
      model.add(bow);
    } else if (arch === "mage") {
      const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.31, 0.76, 8), bodyMat);
      robe.position.y = 0.48;
      model.add(robe);
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.44, 8), darkMat);
      hat.position.y = 1.08;
      model.add(hat);
      const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.02, 6), metalMat);
      staff.position.set(0.28, 0.6, 0.06);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), goldMat);
      orb.position.set(0.28, 1.14, 0.06);
      model.add(staff, orb);
    } else if (arch === "wall") {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.74, 0.36), darkMat);
      wall.position.y = 0.46;
      model.add(wall);
      for (const dx of [-0.26, 0, 0.26]) {
        const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.2, 0.38), metalMat);
        merlon.position.set(dx, 0.9, 0);
        model.add(merlon);
      }
    } else if (arch === "shrine") {
      const ob = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), goldMat);
      ob.scale.set(0.85, 2.0, 0.85);
      ob.position.y = 0.74;
      model.add(ob);
      this.animatedUnits.push({ type: "spin", obj: ob, phase: unit.id });
    } else if (arch === "relic") {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.065, 8, 18), goldMat);
      ring.position.y = 0.64;
      model.add(ring);
      this.animatedUnits.push({ type: "spin", obj: ring, phase: unit.id });
    } else if (arch === "planeswalker") {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.33, 0.98, 8), bodyMat);
      body.position.y = 0.58;
      model.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 10), goldMat);
      head.position.y = 1.2;
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.04, 8, 20), goldMat);
      halo.position.y = 1.5;
      halo.rotation.x = Math.PI / 2;
      model.add(head, halo);
      this.animatedUnits.push({ type: "spin", obj: halo, phase: unit.id });
    } else {
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.3, 0.7, 8), bodyMat);
      torso.position.y = 0.45;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), metalMat);
      head.position.y = 0.94;
      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.44, 0.34), darkMat);
      shield.position.set(-0.27, 0.5, 0.08);
      const sword = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.72, 0.09), metalMat);
      sword.position.set(0.29, 0.8, 0.08);
      sword.rotation.z = -0.25;
      model.add(torso, head, shield, sword);
    }

    if (unit.tapped) {
      model.rotation.y = Math.PI / 4;
      model.rotation.z = -0.22;
    }
    if (unit.pacified) {
      const pacRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 6, 16), new THREE.MeshBasicMaterial({ color: 0xe2e8f0 }));
      pacRing.rotation.x = Math.PI / 2;
      pacRing.position.y = 0.42;
      grp.add(pacRing);
    }

    // Crisp P/T + keyword badge
    if (unit.isCombatant) {
      const icons = [];
      if (unit.keywords.includes("flying")) icons.push("✦");
      else if (unit.range > 1) icons.push("◎");
      if (unit.keywords.includes("deathtouch")) icons.push("☠");
      if (unit.keywords.includes("first_strike")) icons.push("⚡");
      if (unit.keywords.includes("lifelink")) icons.push("♥");
      if (unit.keywords.includes("defender")) icons.push("🛡");
      const iconStr = icons.length ? " " + icons.slice(0, 2).join("") : "";

      const remT = Math.max(0, effTough - unit.damage);
      const tag = unit.card.type === "planeswalker"
        ? `PW ${remT}${iconStr}`
        : `${effPower}/${remT}${iconStr}`;
      const bg = unit.sick ? "#334155" : (unit.owner === 0 ? "#1d4ed8" : "#b91c1c");
      const border = unit.tapped ? "#64748b" : (unit.movedDist >= 2 ? "#facc15" : (canActNow ? "#4ade80" : (unit.owner === 0 ? "#93c5fd" : "#fca5a5")));
      const sp = makeTextSprite(tag, bg, border, "#ffffff", 1.15);
      sp.position.y = arch === "flyer" ? 2.05 : (arch === "planeswalker" ? 2.12 : 1.68);
      grp.add(sp);
    } else {
      const sp = makeTextSprite(unit.card.type === "artifact" ? "RELIC" : "SHRINE", "#422006", "#facc15", "#fef08a", 0.9);
      sp.position.y = 1.55;
      grp.add(sp);
    }

    return grp;
  }

  syncState(engine, highlights = {}) {
    this.updateTowers(engine.players);

    const hlColors = {
      deploy: 0x22c55e,
      move: 0x38bdf8,
      attack: 0xef4444,
      spell: 0xf59e0b,
      selected: 0xfacc15,
    };
    for (const [key, mesh] of this.hexMeshes.entries()) {
      const mode = highlights[key];
      if (mode && hlColors[mode]) {
        mesh.material.emissive.setHex(hlColors[mode]);
        mesh.material.emissiveIntensity = mode === "selected" ? 0.85 : 0.65;
      } else {
        mesh.material.emissive.setHex(0x000000);
        mesh.material.emissiveIntensity = 0;
      }
    }

    // Presentation cues recorded by the engine since the last sync
    const fxEvents = engine.fxEvents ? engine.fxEvents.splice(0) : [];
    const freshGame = this.fxEngine !== engine || this.fxRestoredAt !== (engine.restoredAt || 0);
    if (freshGame) {
      this.fxEngine = engine;
      this.fxRestoredAt = engine.restoredAt || 0;
      this.clearFx();
    }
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
        u.owner === engine.activePlayer &&
        (engine.mode !== "ai" || u.owner === 0) &&
        u.isCombatant && !u.sick && !u.tapped && !u.pacified &&
        (
          (engine.phase === "MOVE" && u.moveLeft > 0) ||
          (engine.phase === "COMBAT" && !u.attacked && engine.getAttackableTargets(u).length > 0)
        );
      const model = this.buildUnitModel(u, engine.getUnitPower(u), engine.getUnitToughness(u), canActNow);
      model.position.set(pos.x, HEX_H / 2, pos.z);
      model.userData.unitId = u.id;
      this.unitGroup.add(model);
      this.unitViews.set(u.id, { group: model, c: u.c, r: u.r });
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
    this.resetCamera();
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

  hitTower(owner, c, r, amount, hpAfter, delay = 0) {
    setTimeout(() => {
      const ref = this.towerRefs[owner];
      if (ref) {
        this.flashObject(ref.grp, amount > 0 ? 0xff3b3b : 0xffffff, 3);
        if (amount > 0) this.shakeObject(ref.grp);
      }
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
        setTimeout(() => this.finishAttackFx(ev.fxId), 7000);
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
    if (ev.targetKind === "tower") {
      this.hitTower(ev.targetOwner, ev.targetHex.c, ev.targetHex.r, ev.dmg, ev.hpAfter, impactDelay);
    } else {
      this.hitUnit(ev.targetUnitId, ev.targetHex.c, ev.targetHex.r, ev.dmg, { delay: impactDelay, label: ev.lethal && ev.dmg > 0 ? "Deathtouch" : null });
      if (ev.defDied) setTimeout(() => this.releaseGhost(ev.targetUnitId, 420), impactDelay);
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
    this.hitUnit(ev.attackerId, ev.attackerHex.c, ev.attackerHex.r, ev.counterDmg || 0, { delay: 160 });
    if (ev.attDied) setTimeout(() => this.releaseGhost(ev.attackerId, 460), 160);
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
        a.obj.position.y = 0.65 + Math.sin(t * 3.0 + a.phase) * 0.1;
        a.wL.rotation.z = 0.3 + Math.sin(t * 6.5 + a.phase) * 0.25;
        a.wR.rotation.z = -0.3 - Math.sin(t * 6.5 + a.phase) * 0.25;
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

    this.updateFxTweens();

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}
