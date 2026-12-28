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

function makeTextSprite(text, bgColor = "#0f172a", borderColor = "#94a3b8", textColor = "#f8fafc", scale = 1.05) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 256, 96);

  ctx.fillStyle = bgColor;
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(10, 12, 236, 72, 18);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.font = "bold 28px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 128, 49);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(scale * 1.35, scale * 0.5, 1);
  return sp;
}

export class HexScene3D {
  constructor(container, onHexClick) {
    this.container = container;
    this.onHexClick = onHexClick;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b1020);
    this.scene.fog = new THREE.FogExp2(0x0b1020, 0.024);

    const w = container.clientWidth || 800;
    const h = container.clientHeight || 600;
    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    this.resetCamera(w < h);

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
    this.controls.maxDistance = 24;
    this.controls.target.set(0, 0.2, 0);

    // Lighting
    const hemi = new THREE.HemisphereLight(0xcbd5e1, 0x1e293b, 1.0);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff7ed, 1.35);
    key.position.set(8, 16, 10);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 2;
    key.shadow.camera.far = 40;
    key.shadow.camera.left = -12;
    key.shadow.camera.right = 12;
    key.shadow.camera.top = 12;
    key.shadow.camera.bottom = -12;
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0x60a5fa, 0.5);
    rim.position.set(-10, 8, -8);
    this.scene.add(rim);

    // Tabletop surface
    const tableGeo = new THREE.PlaneGeometry(40, 30);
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

  resetCamera(isPortrait = false) {
    if (isPortrait) {
      this.camera.fov = 50;
      this.camera.updateProjectionMatrix();
      this.camera.position.set(0, 18.5, 14.5);
    } else {
      this.camera.fov = 42;
      this.camera.updateProjectionMatrix();
      this.camera.position.set(0, 11.5, 10.2);
    }
    this.camera.lookAt(0, 0, 0);
    if (this.controls) {
      this.controls.target.set(0, 0.2, 0);
      this.controls.update();
    }
  }

  buildBoard() {
    // Flat-top hex cylinder (6 radial segments, rotated 30 deg)
    const hexGeo = new THREE.CylinderGeometry(HEX_RADIUS * 0.96, HEX_RADIUS * 0.99, HEX_H, 6);
    hexGeo.rotateY(Math.PI / 6);

    const ringGeo = new THREE.RingGeometry(HEX_RADIUS * 0.72, HEX_RADIUS * 0.86, 6);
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
          roughness: 0.72,
          metalness: 0.15,
          emissive: new THREE.Color(0x000000),
          emissiveIntensity: 0.35,
        });
        const mesh = new THREE.Mesh(hexGeo, mat);
        mesh.position.set(pos.x, 0, pos.z);
        mesh.receiveShadow = true;
        mesh.userData = { c, r, baseColor, isLey };
        this.scene.add(mesh);
        this.hexMeshes.set(`${c},${r}`, mesh);
        this.hexPickables.push(mesh);

        // Subtle rim highlight on Leylines
        if (isLey) {
          const rMat = new THREE.MeshBasicMaterial({ color: 0x2dd4bf, side: THREE.DoubleSide, transparent: true, opacity: 0.75 });
          const ring = new THREE.Mesh(ringGeo, rMat);
          ring.position.set(pos.x, HEX_H / 2 + 0.015, pos.z);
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
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7, metalness: 0.2 });
      const trimMat = new THREE.MeshStandardMaterial({ color: teamColor, roughness: 0.4, metalness: 0.4 });
      const crystalMat = new THREE.MeshStandardMaterial({ color: glowColor, emissive: glowColor, emissiveIntensity: 0.8, roughness: 0.2 });

      // Base bastion
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 0.55, 6), stoneMat);
      base.position.y = 0.275;
      base.castShadow = true;
      grp.add(base);

      // Mid spire
      const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.56, 1.05, 6), stoneMat);
      mid.position.y = 1.05;
      mid.castShadow = true;
      grp.add(mid);

      // Team ring
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.14, 6), trimMat);
      collar.position.y = 1.58;
      grp.add(collar);

      // Floating beacon crystal
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), crystalMat);
      crystal.position.y = 2.15;
      grp.add(crystal);

      // Mana crystal ring container
      const manaGroup = new THREE.Group();
      grp.add(manaGroup);

      // HP Sprite
      const hpSprite = makeTextSprite("20 HP", idx === 0 ? "#1e3a8a" : "#7f1d1d", idx === 0 ? "#60a5fa" : "#f87171", "#ffffff", 1.15);
      hpSprite.position.y = 2.95;
      grp.add(hpSprite);

      this.towerGroup.add(grp);
      this.towerRefs[idx] = { grp, crystal, manaGroup, hpSprite, lastHp: 20, lastLands: 0 };
    });
  }

  updateTowers(players) {
    players.forEach((p, idx) => {
      const ref = this.towerRefs[idx];
      if (!ref) return;
      if (ref.lastHp !== p.hp) {
        ref.lastHp = p.hp;
        ref.grp.remove(ref.hpSprite);
        ref.hpSprite.material.map.dispose();
        ref.hpSprite.material.dispose();
        ref.hpSprite = makeTextSprite(`${Math.max(0, p.hp)} HP`, idx === 0 ? "#1e3a8a" : "#7f1d1d", idx === 0 ? "#60a5fa" : "#f87171", "#ffffff", 1.15);
        ref.hpSprite.position.y = 2.95;
        ref.grp.add(ref.hpSprite);
      }
      if (ref.lastLands !== p.lands) {
        ref.lastLands = p.lands;
        while (ref.manaGroup.children.length) ref.manaGroup.remove(ref.manaGroup.children[0]);
        const count = Math.min(p.lands, 10);
        const col = idx === 0 ? 0x38bdf8 : 0xfb923c;
        const cMat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.5 });
        for (let i = 0; i < count; i++) {
          const ang = (i / Math.max(count, 6)) * Math.PI * 2;
          const shard = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.34, 5), cMat);
          shard.position.set(Math.cos(ang) * 0.78, 0.22, Math.sin(ang) * 0.78);
          ref.manaGroup.add(shard);
        }
      }
    });
  }

  buildUnitModel(unit, effPower, effTough) {
    const grp = new THREE.Group();
    const teamColor = unit.owner === 0 ? 0x3b82f6 : 0xef4444;
    const accentColor = unit.owner === 0 ? 0x93c5fd : 0xfca5a5;
    const bodyMat = new THREE.MeshStandardMaterial({ color: teamColor, roughness: 0.45, metalness: 0.25 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.7 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.35, metalness: 0.6, roughness: 0.25 });

    // Base plinth
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 0.12, 16), bodyMat);
    base.position.y = 0.06;
    base.castShadow = true;
    grp.add(base);

    const arch = unit.card.archetype || "warrior";
    const model = new THREE.Group();
    grp.add(model);

    if (arch === "flyer") {
      // Hovering winged angel/dragon
      model.position.y = 0.62;
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.72, 6), bodyMat);
      body.position.y = 0.36;
      model.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), metalMat);
      head.position.y = 0.78;
      model.add(head);
      const wingGeo = new THREE.BoxGeometry(0.62, 0.06, 0.26);
      const wL = new THREE.Mesh(wingGeo, new THREE.MeshStandardMaterial({ color: accentColor, emissive: teamColor, emissiveIntensity: 0.25 }));
      wL.position.set(-0.42, 0.54, 0);
      wL.rotation.z = 0.35;
      const wR = wL.clone();
      wR.position.set(0.42, 0.54, 0);
      wR.rotation.z = -0.35;
      model.add(wL, wR);
      this.animatedUnits.push({ type: "flyer", obj: model, wL, wR, phase: unit.id * 1.3 });
    } else if (arch === "beast") {
      // Bulky hunched beast/golem
      const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), bodyMat);
      torso.position.y = 0.44;
      torso.scale.set(1.15, 0.95, 1.0);
      model.add(torso);
      const hornGeo = new THREE.ConeGeometry(0.08, 0.32, 5);
      const h1 = new THREE.Mesh(hornGeo, metalMat); h1.position.set(-0.22, 0.76, 0.14); h1.rotation.z = 0.4;
      const h2 = new THREE.Mesh(hornGeo, metalMat); h2.position.set(0.22, 0.76, 0.14); h2.rotation.z = -0.4;
      model.add(h1, h2);
    } else if (arch === "archer") {
      // Hooded ranger with bow
      const cloak = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.78, 8), bodyMat);
      cloak.position.y = 0.5;
      model.add(cloak);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 10), darkMat);
      head.position.y = 0.94;
      model.add(head);
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.035, 6, 12, Math.PI), goldMat);
      bow.position.set(0.28, 0.62, 0.12);
      bow.rotation.z = -Math.PI / 2;
      model.add(bow);
    } else if (arch === "mage") {
      // Wizard with tall hat + glowing staff
      const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, 0.75, 8), bodyMat);
      robe.position.y = 0.48;
      model.add(robe);
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.42, 8), darkMat);
      hat.position.y = 1.08;
      model.add(hat);
      const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 6), metalMat);
      staff.position.set(0.28, 0.6, 0.06);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), goldMat);
      orb.position.set(0.28, 1.12, 0.06);
      model.add(staff, orb);
    } else if (arch === "wall") {
      // Fortified stone bastion
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.34), darkMat);
      wall.position.y = 0.46;
      model.add(wall);
      for (const dx of [-0.26, 0, 0.26]) {
        const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.36), metalMat);
        merlon.position.set(dx, 0.88, 0);
        model.add(merlon);
      }
    } else if (arch === "shrine") {
      // Glowing enchantment obelisk
      const ob = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), goldMat);
      ob.scale.set(0.85, 2.0, 0.85);
      ob.position.y = 0.72;
      model.add(ob);
      this.animatedUnits.push({ type: "spin", obj: ob, phase: unit.id });
    } else if (arch === "relic") {
      // Spinning artifact rings
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 8, 18), goldMat);
      ring.position.y = 0.62;
      model.add(ring);
      this.animatedUnits.push({ type: "spin", obj: ring, phase: unit.id });
    } else if (arch === "planeswalker") {
      // Tall crowned hero with golden halo
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 0.95, 8), bodyMat);
      body.position.y = 0.58;
      model.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), goldMat);
      head.position.y = 1.18;
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 8, 20), goldMat);
      halo.position.y = 1.48;
      halo.rotation.x = Math.PI / 2;
      model.add(head, halo);
      this.animatedUnits.push({ type: "spin", obj: halo, phase: unit.id });
    } else {
      // Warrior with shield + raised sword
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.68, 8), bodyMat);
      torso.position.y = 0.45;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 10), metalMat);
      head.position.y = 0.92;
      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.32), darkMat);
      shield.position.set(-0.26, 0.5, 0.08);
      const sword = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.68, 0.08), metalMat);
      sword.position.set(0.28, 0.78, 0.08);
      sword.rotation.z = -0.25;
      model.add(torso, head, shield, sword);
    }

    // Visual state: tapped (tilted) / summoning sick (dimmed) / pacified (grey ring)
    if (unit.tapped) {
      model.rotation.y = Math.PI / 4;
      model.rotation.z = -0.22;
    }
    if (unit.pacified) {
      const pacRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 6, 16), new THREE.MeshBasicMaterial({ color: 0xe2e8f0 }));
      pacRing.rotation.x = Math.PI / 2;
      pacRing.position.y = 0.4;
      grp.add(pacRing);
    }

    // Floating stat badge
    if (unit.isCombatant) {
      const tag = unit.card.type === "planeswalker"
        ? `PW ${effTough - unit.damage}`
        : `${effPower}/${effTough - unit.damage}${unit.keywords.includes("flying") ? " ✦" : unit.range > 1 ? " ◎" : ""}`;
      const bg = unit.sick ? "#334155" : (unit.owner === 0 ? "#1e3a8a" : "#7f1d1d");
      const border = unit.tapped ? "#64748b" : (unit.movedDist >= 2 ? "#facc15" : (unit.owner === 0 ? "#60a5fa" : "#f87171"));
      const sp = makeTextSprite(tag, bg, border, "#ffffff", 0.92);
      sp.position.y = arch === "flyer" ? 1.88 : (arch === "planeswalker" ? 1.95 : 1.52);
      grp.add(sp);
    } else {
      const sp = makeTextSprite(unit.card.type === "artifact" ? "RELIC" : "SHRINE", "#422006", "#facc15", "#fef08a", 0.8);
      sp.position.y = 1.45;
      grp.add(sp);
    }

    return grp;
  }

  syncState(engine, highlights = {}) {
    this.updateTowers(engine.players);

    // 1. Update hex highlight colors
    for (const [key, mesh] of this.hexMeshes.entries()) {
      const { baseColor } = mesh.userData;
      const hl = highlights[key];
      if (hl === "selected") {
        mesh.material.color.setHex(0xfacc15);
        mesh.material.emissive.setHex(0x854d0e);
      } else if (hl === "move") {
        mesh.material.color.setHex(0x10b981);
        mesh.material.emissive.setHex(0x065f46);
      } else if (hl === "attack") {
        mesh.material.color.setHex(0xf97316);
        mesh.material.emissive.setHex(0x9a3412);
      } else if (hl === "deploy") {
        mesh.material.color.setHex(0x38bdf8);
        mesh.material.emissive.setHex(0x075985);
      } else if (hl === "spell") {
        mesh.material.color.setHex(0xa855f7);
        mesh.material.emissive.setHex(0x581c87);
      } else {
        mesh.material.color.setHex(baseColor);
        mesh.material.emissive.setHex(0x000000);
      }
    }

    // 2. Rebuild unit miniatures
    while (this.unitGroup.children.length) this.unitGroup.remove(this.unitGroup.children[0]);
    this.animatedUnits = [];
    for (const u of engine.units) {
      const pos = hexToWorld(u.c, u.r);
      const model = this.buildUnitModel(u, engine.getUnitPower(u), engine.getUnitToughness(u));
      model.position.set(pos.x, HEX_H / 2, pos.z);
      // Face toward opponent
      model.rotation.y = u.owner === 0 ? Math.PI / 2 : -Math.PI / 2;
      this.unitGroup.add(model);
    }

    // 3. Rebuild 3D Spell Totems for spells currently on the Stack!
    while (this.stackGroup.children.length) this.stackGroup.remove(this.stackGroup.children[0]);
    this.animatedStack = [];
    engine.stack.forEach((item, idx) => {
      const targetHex = item.target && item.target.c != null ? item.target : engine.players[item.caster].tower;
      const pos = hexToWorld(targetHex.c, targetHex.r);
      const grp = new THREE.Group();
      grp.position.set(pos.x, 1.35 + idx * 0.55, pos.z);

      const col = item.card.effect === "counter" ? 0x38bdf8 : (item.card.effect === "burn" ? 0xf97316 : 0xc084fc);
      const mat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.9, wireframe: false });
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), mat);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 8, 24), mat);
      ring.rotation.x = Math.PI / 2;
      grp.add(core, ring);

      const sp = makeTextSprite(`${item.card.name.slice(0, 13)}`, "#3b0764", "#c084fc", "#f5d0fe", 0.95);
      sp.position.y = 0.6;
      grp.add(sp);

      this.stackGroup.add(grp);
      this.animatedStack.push({ core, ring, baseY: grp.position.y, grp, idx });
    });

    // 4. Spawn VFX bursts
    while (engine.lastVfx.length > 0) {
      const v = engine.lastVfx.shift();
      if (v.hex && v.hex.c != null) this.spawnBurst(v.hex.c, v.hex.r, v.color || 0xfacc15);
    }
  }

  spawnBurst(c, r, color) {
    const pos = hexToWorld(c, r);
    const geo = new THREE.RingGeometry(0.15, 0.35, 18);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.95 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos.x, HEX_H / 2 + 0.12, pos.z);
    this.vfxGroup.add(mesh);
    this.vfxParticles.push({ mesh, age: 0, maxAge: 0.55 });
  }

  setupPointer() {
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0, downY = 0;

    this.renderer.domElement.addEventListener("pointerdown", (e) => {
      downX = e.clientX;
      downY = e.clientY;
    });

    this.renderer.domElement.addEventListener("pointerup", (e) => {
      const dx = e.clientX - downX;
      const dy = e.clientY - downY;
      if (Math.hypot(dx, dy) > 9) return; // was a camera orbit drag, not a tap

      const rect = this.renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, this.camera);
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
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;

    this.controls.update();

    // Rotate tower crystals
    for (const ref of this.towerRefs) {
      if (!ref) continue;
      ref.crystal.rotation.y += dt * 1.2;
      ref.crystal.position.y = 2.15 + Math.sin(t * 2.2) * 0.08;
    }

    // Animate flyers & shrines
    for (const a of this.animatedUnits) {
      if (a.type === "flyer") {
        a.obj.position.y = 0.62 + Math.sin(t * 3.0 + a.phase) * 0.1;
        a.wL.rotation.z = 0.35 + Math.sin(t * 5.0 + a.phase) * 0.18;
        a.wR.rotation.z = -0.35 - Math.sin(t * 5.0 + a.phase) * 0.18;
      } else if (a.type === "spin") {
        a.obj.rotation.y += dt * 1.5;
      }
    }

    // Animate 3D Spell Totems on the Stack
    for (const s of this.animatedStack) {
      s.core.rotation.y += dt * 2.5;
      s.ring.rotation.z -= dt * 3.0;
      s.grp.position.y = s.baseY + Math.sin(t * 4.0 + s.idx) * 0.09;
    }

    // Update burst VFX
    for (let i = this.vfxParticles.length - 1; i >= 0; i--) {
      const p = this.vfxParticles[i];
      p.age += dt;
      const frac = p.age / p.maxAge;
      if (frac >= 1) {
        this.vfxGroup.remove(p.mesh);
        p.mesh.geometry.dispose();
        p.mesh.material.dispose();
        this.vfxParticles.splice(i, 1);
      } else {
        const s = 1 + frac * 3.2;
        p.mesh.scale.set(s, s, s);
        p.mesh.material.opacity = 1 - frac;
      }
    }

    this.renderer.render(this.scene, this.camera);
  }
}
