// HexMagic stylized low-poly creature figures (presentation only).
// Picks a figure from the card name, creature type line (imported cards) or archetype.
import * as THREE from "three";
import { wearTexture } from "./atmosphere.js";

// Shared geometries (created once, reused by every figure) to keep phone memory and GC low.
const G = {};
function geo(key, make) {
  if (!G[key]) G[key] = make();
  return G[key];
}
const box = (w, h, d) => geo("b" + w + "," + h + "," + d, () => new THREE.BoxGeometry(w, h, d));
const sph = (r, s = 8) => geo("s" + r + "," + s, () => new THREE.SphereGeometry(r, s, Math.max(5, s - 2)));
const cyl = (rt, rb, h, s = 8) => geo("c" + rt + "," + rb + "," + h + "," + s, () => new THREE.CylinderGeometry(rt, rb, h, s));
const cone = (r, h, s = 6) => geo("k" + r + "," + h + "," + s, () => new THREE.ConeGeometry(r, h, s));
const torus = (r, t, s = 16) => geo("t" + r + "," + t + "," + s, () => new THREE.TorusGeometry(r, t, 6, s));
const octa = (r) => geo("o" + r, () => new THREE.OctahedronGeometry(r, 0));
const dodeca = (r) => geo("d" + r, () => new THREE.DodecahedronGeometry(r, 0));

function mat(color, o = {}) {
  const muted = new THREE.Color(color ?? 0x777777);
  const hsl = {};
  muted.getHSL(hsl);
  muted.setHSL(hsl.h, hsl.s * 0.62, hsl.l * 0.88 + 0.025);
  const em = new THREE.Color(o.emissive ?? 0x000000);
  const eh = {};
  em.getHSL(eh);
  em.setHSL(eh.h, eh.s * 0.6, eh.l);
  return new THREE.MeshStandardMaterial({
    color: muted,
    map: wearTexture("cloth"),
    roughness: Math.max(0.76, o.rough ?? 0.82),
    metalness: o.metal ?? 0.05,
    emissive: em,
    emissiveIntensity: (o.ei ?? 1) * 0.45,
    transparent: !!o.opacity && o.opacity < 1,
    opacity: o.opacity ?? 1,
    side: o.side ?? THREE.FrontSide,
    flatShading: o.flat ?? true,
  });
}

function add(parent, geometry, material, x = 0, y = 0, z = 0, rot = null, scale = null) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  if (scale) m.scale.set(scale[0], scale[1], scale[2]);
  m.castShadow = true;
  parent.add(m);
  return m;
}

const SKIN = 0xf1c9a5;
const SKIN_ELF = 0xf3d2b0;
const EYE = 0x111827;

// ---------- shared parts ----------
function eyes(g, y, z, spread = 0.055, r = 0.026) {
  const m = mat(EYE, { rough: 0.3 });
  add(g, sph(r, 6), m, -spread, y, z);
  add(g, sph(r, 6), m, spread, y, z);
}

// Simple two-legged body. Returns key heights.
function humanoid(g, o) {
  const s = o.scale ?? 1;
  const legM = mat(o.legs ?? 0x3f3f46);
  const bodyM = mat(o.body, { emissive: o.bodyGlow ?? 0x000000, ei: 0.25 });
  const skinM = mat(o.skin ?? SKIN);
  const legH = 0.2 * s;
  for (const dx of [-0.075, 0.075]) {
    add(g, cyl(0.05 * s, 0.058 * s, legH, 6), legM, dx * s, 0.14 + legH / 2, 0);
    add(g, box(0.1 * s, 0.05 * s, 0.15 * s), mat(o.boots ?? 0x292524), dx * s, 0.155, 0.02 * s);
  }
  const torsoH = 0.34 * s;
  const torsoY = 0.14 + legH + torsoH / 2;
  if (o.robe) {
    add(g, cyl(0.13 * s, 0.25 * s, 0.56 * s, 8), bodyM, 0, 0.14 + 0.28 * s, 0);
  } else {
    add(g, cyl(0.14 * s, 0.17 * s, torsoH, 7), bodyM, 0, torsoY, 0);
    if (o.belt) add(g, cyl(0.172 * s, 0.172 * s, 0.05 * s, 7), mat(o.belt), 0, 0.14 + legH + 0.04 * s, 0);
  }
  const shoulderY = o.robe ? 0.14 + 0.52 * s : torsoY + torsoH / 2 - 0.02 * s;
  const headR = (o.headR ?? 0.135) * s;
  const headY = shoulderY + 0.05 * s + headR;
  const head = add(g, sph(headR, 9), skinM, 0, headY, 0);
  if (o.headScale) head.scale.set(...o.headScale);
  // arms
  const armM = o.bareArms ? skinM : bodyM;
  const arms = {};
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(side * 0.18 * s, shoulderY - 0.02 * s, 0);
    add(arm, cyl(0.04 * s, 0.045 * s, 0.28 * s, 6), armM, 0, -0.13 * s, 0);
    add(arm, sph(0.045 * s, 6), skinM, 0, -0.28 * s, 0);
    arm.rotation.z = side * (o.armOut ?? 0.18);
    g.add(arm);
    arms[side < 0 ? "L" : "R"] = arm;
  }
  if (!o.bareArms) {
    const armor = mat(0x777365, { metal: 0.6, rough: 0.8 });
    const leather = mat(0x403329, { rough: 0.95 });
    for (const side of [-1, 1]) {
      const plate = add(g, sph(0.09 * s, 6), armor, side * 0.18 * s, shoulderY - 0.015 * s, 0, [0, 0, side * -0.25]);
      plate.scale.set(1.25, 0.65, 1.15);
    }
    add(g, box(0.33 * s, 0.045 * s, 0.34 * s), leather, 0, 0.2 * s, 0);
  }
  return { s, shoulderY, headY, headR, head, arms, skinM, bodyM };
}

function cape(g, color, s = 1, top = 0.72) {
  const m = mat(color, { side: THREE.DoubleSide });
  const c = add(g, box(0.34 * s, 0.5 * s, 0.03), m, 0, top - 0.25 * s, -0.15 * s, [0.12, 0, 0]);
  return c;
}

function sword(g, x, y, z, len = 0.5, tilt = -0.2) {
  const grp = new THREE.Group();
  grp.position.set(x, y, z);
  grp.rotation.z = tilt;
  add(grp, box(0.045, len, 0.018), mat(0xe2e8f0, { metal: 0.7, rough: 0.3 }), 0, len / 2, 0);
  add(grp, box(0.15, 0.035, 0.04), mat(0xb45309), 0, 0.02, 0);
  add(grp, cyl(0.022, 0.022, 0.1, 5), mat(0x451a03), 0, -0.05, 0);
  g.add(grp);
  return grp;
}

function shield(g, x, y, z, color, trim = 0xcbd5e1) {
  const grp = new THREE.Group();
  grp.position.set(x, y, z);
  add(grp, cyl(0.15, 0.15, 0.035, 6), mat(trim, { metal: 0.5 }), 0, 0, 0, [Math.PI / 2, 0, 0]);
  add(grp, cyl(0.12, 0.12, 0.04, 6), mat(color), 0, 0, 0.005, [Math.PI / 2, 0, 0]);
  g.add(grp);
  return grp;
}

function staff(g, x, color = 0x78350f, orbColor = 0x60a5fa, h = 0.95) {
  add(g, cyl(0.022, 0.026, h, 5), mat(color), x, 0.14 + h / 2, 0.08);
  const orb = add(g, octa(0.075), mat(orbColor, { emissive: orbColor, ei: 0.9 }), x, 0.14 + h + 0.05, 0.08);
  return orb;
}

function bow(g, x, y, z) {
  const b = add(g, torus(0.24, 0.022, 12), mat(0x92400e), x, y, z);
  b.rotation.y = Math.PI / 2;
  // half-visible bow: rotate so the curve faces forward
  b.scale.set(1, 1, 1);
  add(g, box(0.008, 0.46, 0.008), mat(0xf8fafc), x, y, z - 0.0);
  add(g, cyl(0.03, 0.03, 0.3, 5), mat(0x78350f), -x * 0.6, y - 0.05, -0.14, [0.2, 0, 0]);
  return b;
}

function spear(g, x, h = 1.05, tip = 0xe2e8f0) {
  add(g, cyl(0.018, 0.02, h, 5), mat(0x854d0e), x, 0.14 + h / 2, 0.06);
  add(g, cone(0.045, 0.16, 5), mat(tip, { metal: 0.6 }), x, 0.14 + h + 0.07, 0.06);
}

function axe(g, x) {
  add(g, cyl(0.02, 0.022, 0.7, 5), mat(0x78350f), x, 0.55, 0.06);
  add(g, box(0.2, 0.16, 0.03), mat(0xcbd5e1, { metal: 0.7, rough: 0.3 }), x + 0.08, 0.84, 0.06);
}

function wings(g, o) {
  // pair of wing groups pivoting at the shoulders; returned for flapping animation
  const m = mat(o.color, { side: THREE.DoubleSide, emissive: o.emissive ?? 0x000000, ei: 0.3, rough: 0.7 });
  const membrane = o.membrane ? mat(o.membrane, { side: THREE.DoubleSide }) : null;
  const mk = (side) => {
    const w = new THREE.Group();
    w.position.set(side * 0.1, o.y, o.z ?? -0.1);
    const span = o.span ?? 0.55;
    if (o.bat) {
      // bat wing: 3 triangular fingers with membrane
      for (let i = 0; i < 3; i++) {
        const f = add(w, cone(0.11 - i * 0.015, span * (1 - i * 0.18), 3), membrane || m, side * span * (0.42 + i * 0.02), -i * 0.12, -i * 0.02, [0, 0, side * (-Math.PI / 2 + 0.25 - i * 0.25)], [1, 1, 0.25]);
        f.castShadow = false;
      }
      add(w, cyl(0.018, 0.022, span * 0.9, 4), m, side * span * 0.45, 0.06, 0, [0, 0, side * -Math.PI / 2]);
    } else {
      // feathered wing: layered flat feathers fanning out
      for (let i = 0; i < 4; i++) {
        const len = span * (1 - i * 0.13);
        const f = add(w, sph(0.5, 7), m, side * (0.12 + len * 0.45), -i * 0.07, -i * 0.015, [0, 0, side * (0.15 - i * 0.12)], [len, 0.13 - i * 0.012, 0.035]);
        f.castShadow = false;
      }
    }
    w.rotation.z = side * (o.tilt ?? 0.35);
    w.rotation.y = side * (o.sweep ?? -0.35);
    g.add(w);
    return w;
  };
  return { wL: mk(-1), wR: mk(1) };
}

function halo(g, y, color = 0xfde047) {
  const h = add(g, torus(0.15, 0.022, 18), mat(color, { emissive: color, ei: 1.1, metal: 0.4 }), 0, y, 0, [Math.PI / 2, 0, 0]);
  h.castShadow = false;
  return h;
}

// ---------- figures ----------
function elf(g, o, team) {
  const archer = o.archer;
  const h = humanoid(g, { body: 0x2f7d32, legs: 0x4d3b24, belt: 0x78350f, skin: SKIN_ELF, scale: 0.98 });
  // pointed ears
  const earM = mat(SKIN_ELF);
  for (const side of [-1, 1]) { const ear = add(g, cone(0.05, 0.3, 4), earM, side * (h.headR + 0.1), h.headY + 0.07, -0.01, [0, 0, side * -1.3]); ear.scale.set(1, 1, 0.5); }
  // hair
  add(g, sph(h.headR * 1.04, 8), mat(archer ? 0xd9b44a : 0x8a5a2b), 0, h.headY + 0.035, -0.03, null, [1, 0.8, 1]);
  eyes(g, h.headY + 0.01, h.headR * 0.92);
  // hood / collar
  add(g, cyl(0.15, 0.17, 0.06, 7), mat(0x1f5a24), 0, h.shoulderY + 0.01, 0);
  cape(g, 0x1f5a24, 0.95, h.shoulderY + 0.02);
  if (archer) bow(g, 0.27, 0.62, 0.12);
  else {
    // mana elf: small glowing green orb held in hand
    add(g, sph(0.07, 8), mat(0x86efac, { emissive: 0x22c55e, ei: 1.2 }), 0.24, 0.5, 0.12);
  }
  return { top: h.headY + h.headR };
}

function goblin(g, o, team) {
  const s = 0.82;
  const skin = mat(o.skin ?? 0x6aa832);
  const h = humanoid(g, { body: o.cloth ?? 0x7f1d1d, legs: 0x5b3a1e, skin: o.skin ?? 0x6aa832, scale: s, bareArms: true, headR: 0.16, armOut: 0.35 });
  for (const side of [-1, 1]) {
    const ear = add(g, cone(0.075, 0.36, 4), skin, side * 0.22, h.headY + 0.07, -0.01, [0, 0, side * -1.4]);
    ear.scale.set(1, 1, 0.45);
  }
  // big nose
  add(g, cone(0.035, 0.12, 5), skin, 0, h.headY - 0.02, h.headR + 0.03, [Math.PI / 2, 0, 0]);
  const em = mat(0xfde047, { emissive: 0xfacc15, ei: 0.5 });
  add(g, sph(0.03, 6), em, -0.06, h.headY + 0.03, h.headR * 0.85);
  add(g, sph(0.03, 6), em, 0.06, h.headY + 0.03, h.headR * 0.85);
  // grin teeth
  add(g, box(0.08, 0.02, 0.02), mat(0xfef9c3), 0, h.headY - 0.07, h.headR * 0.85);
  if (o.spear) spear(g, 0.24, 0.95);
  else {
    // dagger
    const d = sword(g, 0.24, 0.42, 0.08, 0.3, -0.5);
    d.scale.setScalar(0.9);
  }
  return { top: h.headY + h.headR + 0.02 };
}

function monk(g, o, team) {
  // Monastery Swiftspear: small, quick human monk in red with a spear
  const h = humanoid(g, { body: 0xdc2626, legs: 0x7f1d1d, belt: 0xf59e0b, scale: 0.9 });
  add(g, sph(h.headR * 1.02, 8), mat(0x1c1917), 0, h.headY + 0.03, -0.02, null, [1, 0.75, 1]);
  add(g, cyl(0.03, 0.03, 0.12, 5), mat(0x1c1917), 0, h.headY + 0.12, -0.05);
  eyes(g, h.headY + 0.01, h.headR * 0.92);
  add(g, box(0.36, 0.06, 0.05), mat(0xf59e0b), 0, h.shoulderY - 0.2, 0.1, [0, 0, -0.6]);
  spear(g, 0.25, 1.0);
  return { top: h.headY + h.headR + 0.1 };
}

function ape(g) {
  const fur = mat(0x6b4423);
  const furD = mat(0x4a2e17);
  const face = mat(0xc9a27e);
  add(g, sph(0.3, 9), fur, 0, 0.5, -0.02, null, [1.05, 1.1, 0.95]);
  add(g, sph(0.2, 8), mat(0x8a6240), 0, 0.46, 0.14, null, [1, 1.1, 0.6]);
  // legs
  for (const dx of [-0.14, 0.14]) add(g, cyl(0.08, 0.1, 0.22, 6), furD, dx, 0.25, 0.02);
  // long arms to the ground
  for (const side of [-1, 1]) {
    add(g, cyl(0.07, 0.085, 0.5, 6), fur, side * 0.31, 0.44, 0.06, [0.15, 0, side * 0.12]);
    add(g, sph(0.09, 6), furD, side * 0.35, 0.19, 0.11, null, [1, 0.7, 1.2]);
    add(g, sph(0.12, 7), fur, side * 0.22, 0.68, 0, null, [1, 0.9, 1]);
  }
  // head with brow and muzzle
  add(g, sph(0.17, 8), fur, 0, 0.86, 0.06);
  add(g, sph(0.11, 7), face, 0, 0.82, 0.17, null, [1.1, 0.85, 0.7]);
  add(g, box(0.24, 0.05, 0.08), furD, 0, 0.92, 0.18);
  eyes(g, 0.88, 0.21, 0.055, 0.025);
  for (const side of [-1, 1]) add(g, sph(0.045, 6), face, side * 0.17, 0.86, 0.05, null, [0.5, 1, 1]);
  return { top: 1.03 };
}

function wolf(g, o = {}) {
  const fur = mat(o.fur ?? 0x9ca3af);
  const furD = mat(o.furD ?? 0x6b7280);
  const belly = mat(0xe5e7eb);
  add(g, sph(0.24, 9), fur, 0, 0.46, -0.04, null, [0.85, 0.8, 1.45]);
  add(g, sph(0.17, 7), belly, 0, 0.38, 0.0, null, [0.8, 0.55, 1.3]);
  for (const [dx, dz] of [[-0.11, 0.2], [0.11, 0.2], [-0.11, -0.26], [0.11, -0.26]]) {
    add(g, cyl(0.045, 0.05, 0.3, 5), furD, dx, 0.28, dz);
  }
  // chest / neck
  add(g, sph(0.17, 7), fur, 0, 0.58, 0.2, null, [0.9, 1, 0.9]);
  // head
  add(g, sph(0.15, 8), fur, 0, 0.72, 0.3);
  add(g, cone(0.075, 0.22, 6), furD, 0, 0.68, 0.47, [Math.PI / 2, 0, 0]);
  add(g, sph(0.035, 6), mat(0x111827), 0, 0.69, 0.58);
  eyes(g, 0.76, 0.41, 0.065, 0.026);
  for (const side of [-1, 1]) add(g, cone(0.05, 0.15, 4), furD, side * 0.09, 0.88, 0.27, [0, 0, side * -0.15]);
  // tail
  add(g, cyl(0.035, 0.07, 0.36, 5), fur, 0, 0.52, -0.42, [-0.9, 0, 0]);
  return { top: 0.96 };
}

function rat(g) {
  const fur = mat(0x57534e);
  const furD = mat(0x44403c);
  add(g, sph(0.2, 8), fur, 0, 0.32, -0.04, null, [0.9, 0.75, 1.35]);
  for (const [dx, dz] of [[-0.1, 0.12], [0.1, 0.12], [-0.1, -0.2], [0.1, -0.2]]) add(g, sph(0.05, 5), furD, dx, 0.17, dz, null, [1, 0.6, 1.3]);
  add(g, sph(0.13, 7), fur, 0, 0.38, 0.22);
  add(g, cone(0.07, 0.2, 6), mat(0x78716c), 0, 0.35, 0.37, [Math.PI / 2, 0, 0]);
  add(g, sph(0.03, 5), mat(0xf9a8d4), 0, 0.35, 0.47);
  const eyeM = mat(0xef4444, { emissive: 0xdc2626, ei: 0.8 });
  add(g, sph(0.026, 6), eyeM, -0.06, 0.42, 0.31);
  add(g, sph(0.026, 6), eyeM, 0.06, 0.42, 0.31);
  const earM = mat(0xf9a8d4);
  for (const side of [-1, 1]) add(g, sph(0.075, 7), earM, side * 0.1, 0.5, 0.18, null, [1, 1, 0.3]);
  // long tail
  const tail = add(g, cyl(0.012, 0.03, 0.5, 5), mat(0xf9a8d4), 0.04, 0.24, -0.5, [1.35, 0, 0.15]);
  tail.castShadow = false;
  // sickly green spots
  add(g, sph(0.04, 5), mat(0x84cc16), 0.1, 0.42, -0.08, null, [1, 0.4, 1]);
  add(g, sph(0.035, 5), mat(0x84cc16), -0.09, 0.4, -0.14, null, [1, 0.4, 1]);
  return { top: 0.6 };
}

function beast(g) {
  // generic horned beast
  const fur = mat(0x8b5e34);
  add(g, dodeca(0.3), fur, 0, 0.46, -0.02, null, [1.0, 0.9, 1.3]);
  for (const [dx, dz] of [[-0.15, 0.2], [0.15, 0.2], [-0.15, -0.24], [0.15, -0.24]]) add(g, cyl(0.06, 0.07, 0.26, 5), mat(0x5b3a1e), dx, 0.26, dz);
  add(g, sph(0.17, 7), fur, 0, 0.62, 0.32);
  add(g, box(0.16, 0.12, 0.14), mat(0x6b4423), 0, 0.57, 0.46);
  eyes(g, 0.66, 0.45, 0.07);
  const horn = mat(0xf5f5f4);
  for (const side of [-1, 1]) add(g, cone(0.045, 0.26, 5), horn, side * 0.13, 0.8, 0.3, [-0.3, 0, side * -0.5]);
  return { top: 0.92 };
}

function dragon(g, team) {
  const red = mat(0xb91c1c, { emissive: 0x450a0a, ei: 0.3 });
  const redD = mat(0x7f1d1d);
  const belly = mat(0xf59e0b);
  add(g, sph(0.27, 9), red, 0, 0.56, -0.05, null, [0.95, 0.9, 1.35]);
  add(g, sph(0.19, 7), belly, 0, 0.5, 0.1, null, [0.8, 0.7, 1.0]);
  for (const [dx, dz] of [[-0.15, 0.16], [0.15, 0.16], [-0.16, -0.26], [0.16, -0.26]]) {
    add(g, cyl(0.06, 0.075, 0.3, 5), redD, dx, 0.28, dz);
  }
  // neck and head
  add(g, cyl(0.09, 0.13, 0.36, 6), red, 0, 0.82, 0.2, [0.5, 0, 0]);
  add(g, sph(0.14, 8), red, 0, 1.0, 0.32, null, [0.9, 0.85, 1.1]);
  add(g, box(0.15, 0.09, 0.2), red, 0, 0.96, 0.48);
  add(g, box(0.13, 0.03, 0.16), mat(0x450a0a), 0, 0.91, 0.49);
  const eyeM = mat(0xfde047, { emissive: 0xfacc15, ei: 1 });
  add(g, sph(0.03, 6), eyeM, -0.07, 1.03, 0.42);
  add(g, sph(0.03, 6), eyeM, 0.07, 1.03, 0.42);
  const horn = mat(0xfef3c7);
  for (const side of [-1, 1]) add(g, cone(0.035, 0.22, 5), horn, side * 0.08, 1.12, 0.24, [-0.8, 0, side * -0.3]);
  // back spikes
  for (let i = 0; i < 3; i++) add(g, cone(0.04, 0.12, 4), horn, 0, 0.8 - i * 0.02, -0.02 - i * 0.14);
  // tail
  add(g, cone(0.09, 0.6, 6), redD, 0, 0.5, -0.62, [-Math.PI / 2 - 0.25, 0, 0]);
  add(g, cone(0.06, 0.14, 4), horn, 0, 0.58, -0.92, [-Math.PI / 2, 0, 0]);
  const w = wings(g, { color: 0x991b1b, membrane: 0xf08a62, bat: true, y: 0.76, z: -0.08, span: 0.8, tilt: 0.5, sweep: -0.2 });
  return { top: 1.24, flyer: true, ...w, hover: 0.42 };
}

function angel(g, o, team) {
  const h = humanoid(g, { body: 0xf8fafc, robe: true, legs: 0xf8fafc, skin: SKIN, scale: 1.02 });
  // gold trim at hem and waist
  add(g, cyl(0.252, 0.256, 0.05, 8), mat(0xfacc15, { metal: 0.6, rough: 0.3 }), 0, 0.17, 0);
  add(g, cyl(0.15, 0.16, 0.05, 8), mat(0xfacc15, { metal: 0.6, rough: 0.3 }), 0, 0.46, 0);
  // hair
  add(g, sph(h.headR * 1.06, 8), mat(o.hair ?? 0xf5d76e), 0, h.headY + 0.03, -0.035, null, [1, 0.85, 1]);
  add(g, sph(h.headR * 0.9, 7), mat(o.hair ?? 0xf5d76e), 0, h.headY - 0.06, -0.09, null, [1, 1.3, 0.6]);
  eyes(g, h.headY + 0.01, h.headR * 0.92);
  halo(g, h.headY + h.headR + 0.14);
  const w = wings(g, { color: 0xffffff, y: h.shoulderY - 0.02, z: -0.12, span: 0.72, tilt: 0.45, sweep: -0.3 });
  if (o.sword !== false) sword(g, 0.27, 0.5, 0.1, 0.55, -0.15);
  return { top: h.headY + h.headR + 0.26, flyer: true, ...w, hover: 0.5 };
}

function bird(g, o) {
  // Cloudkin Seer: an owl-like elemental bird
  const blue = mat(o.color ?? 0x60a5fa);
  const light = mat(0xdbeafe);
  add(g, sph(0.24, 8), blue, 0, 0.5, 0, null, [0.95, 1.15, 0.9]);
  add(g, sph(0.16, 7), light, 0, 0.44, 0.12, null, [0.85, 0.95, 0.5]);
  add(g, sph(0.19, 8), blue, 0, 0.82, 0.03);
  const eyeW = mat(0xfef9c3);
  for (const side of [-1, 1]) {
    add(g, sph(0.06, 7), eyeW, side * 0.075, 0.85, 0.17, null, [1, 1, 0.4]);
    add(g, sph(0.03, 6), mat(0x111827), side * 0.075, 0.85, 0.2);
    add(g, cone(0.045, 0.12, 4), blue, side * 0.1, 1.0, 0.0, [0, 0, side * -0.3]);
  }
  add(g, cone(0.04, 0.1, 4), mat(0xf59e0b), 0, 0.79, 0.22, [Math.PI / 2, 0, 0]);
  for (const dx of [-0.07, 0.07]) add(g, cyl(0.02, 0.02, 0.12, 4), mat(0xf59e0b), dx, 0.2, 0.02);
  add(g, cone(0.1, 0.22, 4), blue, 0, 0.36, -0.24, [-Math.PI / 2 - 0.5, 0, 0], [1, 1, 0.3]);
  const w = wings(g, { color: 0x93c5fd, y: 0.6, z: -0.04, span: 0.55, tilt: 0.3, sweep: -0.3 });
  return { top: 1.08, flyer: true, ...w, hover: 0.45 };
}

function batFlyer(g) {
  // generic winged figure for imported flyers that aren't dragons/angels/vampires/birds
  const h = humanoid(g, { body: 0x6d5b8a, legs: 0x3f3f46, skin: 0xd6c7b0, scale: 0.95 });
  eyes(g, h.headY + 0.01, h.headR * 0.92);
  const w = wings(g, { color: 0x4c3a66, membrane: 0x7c6699, bat: true, y: h.shoulderY, z: -0.1, span: 0.58, tilt: 0.45 });
  return { top: h.headY + h.headR, flyer: true, ...w, hover: 0.45 };
}

function vampire(g) {
  const h = humanoid(g, { body: 0x1f1b24, legs: 0x111014, belt: 0x7f1d1d, skin: 0xe7e0ea, scale: 1.0 });
  // high collar cape
  cape(g, 0x7f1d1d, 1.05, h.shoulderY + 0.04);
  add(g, box(0.36, 0.2, 0.03), mat(0x7f1d1d, { side: THREE.DoubleSide }), 0, h.shoulderY + 0.08, -0.12, [-0.2, 0, 0]);
  // slick black hair with widow's peak
  add(g, sph(h.headR * 1.05, 8), mat(0x0c0a09), 0, h.headY + 0.035, -0.03, null, [1, 0.8, 1]);
  const eyeM = mat(0xef4444, { emissive: 0xdc2626, ei: 0.9 });
  add(g, sph(0.026, 6), eyeM, -0.055, h.headY + 0.01, h.headR * 0.92);
  add(g, sph(0.026, 6), eyeM, 0.055, h.headY + 0.01, h.headR * 0.92);
  add(g, box(0.012, 0.035, 0.012), mat(0xffffff), -0.025, h.headY - 0.07, h.headR * 0.9);
  add(g, box(0.012, 0.035, 0.012), mat(0xffffff), 0.025, h.headY - 0.07, h.headR * 0.9);
  const w = wings(g, { color: 0x1c1917, membrane: 0x4c3b52, bat: true, y: h.shoulderY, z: -0.12, span: 0.72, tilt: 0.45 });
  return { top: h.headY + h.headR, flyer: true, ...w, hover: 0.42 };
}

function wall(g, team) {
  const stone = mat(0x8b8f99, { rough: 0.9 });
  const stoneD = mat(0x6b7280, { rough: 0.9 });
  const mortar = mat(0x4b5563, { rough: 0.95 });
  add(g, box(0.86, 0.62, 0.3), mortar, 0, 0.45, 0);
  // staggered stone blocks
  const rows = [[0.22, 0], [0.38, 1], [0.54, 0], [0.70, 1]];
  for (const [y, off] of rows) {
    const xs = off ? [-0.3, 0, 0.3] : [-0.32, -0.1, 0.12, 0.33];
    xs.forEach((x, i) => {
      const w = off ? 0.27 : (i === 0 || i === 3 ? 0.17 : 0.2);
      add(g, box(w, 0.13, 0.33), (i + off) % 2 ? stone : stoneD, x, y, 0);
    });
  }
  for (const dx of [-0.32, 0, 0.32]) add(g, box(0.2, 0.17, 0.34), stone, dx, 0.85, 0);
  // team banner hanging on the front
  add(g, box(0.2, 0.34, 0.02), mat(team.color, { emissive: team.color, ei: 0.3 }), 0, 0.5, 0.175);
  add(g, cone(0.07, 0.1, 3), mat(team.color, { emissive: team.color, ei: 0.3 }), 0, 0.3, 0.176, [0, 0, Math.PI], [1, 1, 0.2]);
  // small glowing eye slit (omen)
  add(g, box(0.1, 0.025, 0.02), mat(0xfde68a, { emissive: 0xfbbf24, ei: 1.2 }), 0, 0.56, 0.19);
  return { top: 0.95 };
}

function wizard(g, o, team) {
  const robe = o.robe ?? 0x2563eb;
  const h = humanoid(g, { body: robe, robe: true, skin: SKIN });
  // trim
  add(g, cyl(0.252, 0.256, 0.04, 8), mat(0xfacc15, { metal: 0.5 }), 0, 0.16, 0);
  eyes(g, h.headY + 0.01, h.headR * 0.92);
  // beard
  add(g, cone(0.08, 0.22, 6), mat(o.beard ?? 0xe5e7eb), 0, h.headY - 0.17, h.headR * 0.55, [Math.PI, 0, 0]);
  // pointed hat with brim
  add(g, cyl(0.22, 0.22, 0.025, 10), mat(o.hat ?? robe), 0, h.headY + h.headR - 0.02, 0);
  add(g, cone(0.14, 0.36, 8), mat(o.hat ?? robe), 0, h.headY + h.headR + 0.16, -0.01, [-0.12, 0, 0]);
  add(g, cyl(0.145, 0.15, 0.04, 8), mat(0xfacc15, { metal: 0.5 }), 0, h.headY + h.headR + 0.02, 0);
  staff(g, 0.27, 0x78350f, o.orb ?? 0x93c5fd, 0.95);
  return { top: h.headY + h.headR + 0.36 };
}

function warrior(g, o, team) {
  const h = humanoid(g, { body: o.armor ?? 0x64748b, legs: 0x3f3f46, belt: 0x78350f, skin: SKIN });
  eyes(g, h.headY + 0.01, h.headR * 0.92);
  // helmet
  add(g, sph(h.headR * 1.08, 8), mat(0x94a3b8, { metal: 0.6, rough: 0.35 }), 0, h.headY + 0.025, -0.01, null, [1, 0.85, 1]);
  add(g, box(0.03, 0.1, 0.2), mat(0x94a3b8, { metal: 0.6 }), 0, h.headY - 0.02, 0.06);
  if (o.plume) add(g, box(0.04, 0.1, 0.22), mat(o.plume), 0, h.headY + h.headR + 0.06, -0.02);
  sword(g, 0.27, 0.46, 0.08, 0.5, -0.2);
  shield(g, -0.27, 0.5, 0.1, team.color);
  return { top: h.headY + h.headR + (o.plume ? 0.12 : 0.02) };
}

function knight(g, o, team) {
  return warrior(g, { armor: o.armor ?? 0x9ca3af, plume: o.plume ?? team.color }, team);
}

function horse(g, o = {}) {
  const coat = mat(o.coat ?? 0x6b4423);
  const dark = mat(o.mane ?? 0x2b1a0e);
  add(g, sph(0.22, 8), coat, 0, 0.5, -0.02, null, [0.85, 0.8, 1.5]);
  for (const [dx, dz] of [[-0.1, 0.2], [0.1, 0.2], [-0.1, -0.24], [0.1, -0.24]]) {
    add(g, cyl(0.04, 0.045, 0.34, 5), coat, dx, 0.3, dz);
    add(g, cyl(0.046, 0.046, 0.06, 5), dark, dx, 0.15, dz);
  }
  add(g, cyl(0.07, 0.1, 0.34, 6), coat, 0, 0.72, 0.26, [0.55, 0, 0]);
  add(g, box(0.05, 0.3, 0.06), dark, 0, 0.76, 0.18, [0.55, 0, 0]);
  add(g, sph(0.1, 7), coat, 0, 0.9, 0.38, null, [0.8, 0.8, 1.3]);
  add(g, box(0.1, 0.09, 0.1), dark, 0, 0.86, 0.5);
  eyes(g, 0.93, 0.43, 0.07, 0.022);
  for (const side of [-1, 1]) add(g, cone(0.03, 0.1, 4), coat, side * 0.05, 1.0, 0.33);
  add(g, cyl(0.03, 0.05, 0.3, 5), dark, 0, 0.46, -0.38, [-0.5, 0, 0]);
  return { coat };
}

function rider(g, o, team) {
  horse(g, { coat: o.coat ?? 0x6b4423, mane: o.mane ?? 0x2b1a0e });
  const r = new THREE.Group();
  r.position.set(0, 0.5, -0.04);
  r.scale.setScalar(0.78);
  g.add(r);
  const h = humanoid(r, { body: o.armor ?? 0x3f3f46, legs: 0x292524, skin: o.skin ?? SKIN, armOut: 0.3 });
  // legs straddling the horse
  eyes(r, h.headY + 0.01, h.headR * 0.92);
  if (o.devil) {
    for (const side of [-1, 1]) add(r, cone(0.03, 0.14, 4), mat(0x1c1917), side * 0.08, h.headY + h.headR + 0.02, 0, [0, 0, side * -0.4]);
    add(r, sph(h.headR * 1.02, 7), mat(0x991b1b), 0, h.headY - 0.005, 0, null, [1.01, 1.01, 1.01]);
    eyes(r, h.headY + 0.01, h.headR * 0.95);
  } else {
    add(r, sph(h.headR * 1.08, 8), mat(o.helm ?? 0x1f2937, { metal: 0.4 }), 0, h.headY + 0.02, -0.01, null, [1, 0.9, 1]);
    if (o.hood) add(r, cone(0.16, 0.26, 6), mat(o.hood), 0, h.headY + 0.1, -0.03);
  }
  cape(r, o.cape ?? team.color, 1, h.shoulderY + 0.02);
  // lance angled forward
  const lance = new THREE.Group();
  lance.position.set(0.24, 0.55, 0.05);
  lance.rotation.x = 1.15;
  add(lance, cyl(0.018, 0.022, 1.0, 5), mat(0x92400e), 0, 0.2, 0);
  add(lance, cone(0.04, 0.14, 5), mat(0xe2e8f0, { metal: 0.6 }), 0, 0.76, 0);
  r.add(lance);
  return { top: 0.5 + (h.headY + h.headR) * 0.78 + 0.05 };
}

function centaur(g, o, team) {
  // Gruul Spellbreaker: horse body with a humanoid torso
  horse(g, { coat: 0x7c4a21, mane: 0x3b2314 });
  const t = new THREE.Group();
  t.position.set(0, 0.5, 0.2);
  t.scale.setScalar(0.85);
  g.add(t);
  const skin = mat(0xb07a4f);
  add(t, cyl(0.13, 0.16, 0.34, 7), skin, 0, 0.3, 0);
  add(t, cyl(0.15, 0.17, 0.12, 7), mat(0x3f6212), 0, 0.36, 0);
  for (const side of [-1, 1]) {
    add(t, cyl(0.045, 0.05, 0.28, 6), skin, side * 0.19, 0.3, 0.02, [0, 0, side * 0.25]);
  }
  add(t, sph(0.13, 8), skin, 0, 0.58, 0);
  // wild hair / beard
  add(t, sph(0.14, 7), mat(0x3b2314), 0, 0.62, -0.03, null, [1, 0.85, 1]);
  add(t, cone(0.07, 0.16, 5), mat(0x3b2314), 0, 0.45, 0.09, [Math.PI, 0, 0]);
  eyes(t, 0.59, 0.12, 0.05);
  // small horns
  for (const side of [-1, 1]) add(t, cone(0.025, 0.1, 4), mat(0xf5f5f4), side * 0.08, 0.72, 0, [0, 0, side * -0.4]);
  axe(t, 0.27);
  return { top: 0.5 + 0.74 * 0.85 };
}

function planeswalker(g, o, team) {
  // Chandra-style hero: confident stance, flame hair, fire in hand, gold pauldrons
  const chandra = o.chandra !== false;
  const h = humanoid(g, { body: chandra ? 0xb91c1c : 0x6d28d9, legs: 0x44403c, belt: 0xf59e0b, skin: chandra ? 0xe0a878 : SKIN, scale: 1.08, armOut: 0.35 });
  // gold pauldrons and chest piece
  for (const side of [-1, 1]) add(g, sph(0.08, 7), mat(0xf59e0b, { metal: 0.6, rough: 0.3 }), side * 0.19 * 1.08, h.shoulderY, 0, null, [1, 0.7, 1]);
  add(g, box(0.12, 0.14, 0.03), mat(0xf59e0b, { metal: 0.6 }), 0, h.shoulderY - 0.12, 0.15);
  cape(g, chandra ? 0x7f1d1d : 0x4c1d95, 1.1, h.shoulderY + 0.02);
  eyes(g, h.headY + 0.01, h.headR * 0.92);
  if (chandra) {
    // spiky flame hair
    const hair = mat(0xf97316, { emissive: 0xea580c, ei: 0.7 });
    add(g, sph(h.headR * 1.05, 8), hair, 0, h.headY + 0.03, -0.03, null, [1, 0.85, 1]);
    const spikes = [[0, 0.2, -0.02, 0], [-0.09, 0.16, -0.04, 0.5], [0.09, 0.16, -0.04, -0.5], [-0.05, 0.17, -0.1, 0.2], [0.06, 0.18, -0.1, -0.2]];
    for (const [x, dy, z, tilt] of spikes) add(g, cone(0.045, 0.2, 5), hair, x, h.headY + dy, z, [-0.3, 0, tilt]);
    // goggles on forehead
    add(g, box(0.2, 0.045, 0.04), mat(0x78350f), 0, h.headY + 0.07, h.headR * 0.85);
    for (const side of [-1, 1]) add(g, cyl(0.035, 0.035, 0.03, 8), mat(0x67e8f9, { emissive: 0x22d3ee, ei: 0.5 }), side * 0.05, h.headY + 0.07, h.headR * 0.95, [Math.PI / 2, 0, 0]);
  } else {
    add(g, sph(h.headR * 1.05, 8), mat(0x1f2937), 0, h.headY + 0.03, -0.03, null, [1, 0.85, 1]);
  }
  // flame in raised hand
  const flameColor = chandra ? 0xfb923c : 0xa78bfa;
  const fx = 0.3, fy = 0.78;
  add(g, sph(0.07, 7), mat(flameColor, { emissive: flameColor, ei: 1.3 }), fx, fy, 0.06);
  add(g, cone(0.06, 0.18, 6), mat(0xfde047, { emissive: 0xfacc15, ei: 1.2 }), fx, fy + 0.12, 0.06);
  // hero dais ring above the base (distinct from creatures)
  const ring = add(g, torus(0.4, 0.025, 20), mat(0xfacc15, { emissive: 0xf59e0b, ei: 0.8, metal: 0.5 }), 0, 0.16, 0, [Math.PI / 2, 0, 0]);
  ring.castShadow = false;
  return { top: h.headY + h.headR + (chandra ? 0.24 : 0.04), spin: ring };
}

function shrine(g, team) {
  add(g, cyl(0.26, 0.32, 0.12, 6), mat(0x78716c), 0, 0.2, 0);
  add(g, cyl(0.1, 0.14, 0.4, 6), mat(0xa8a29e), 0, 0.45, 0);
  const ob = add(g, octa(0.2), mat(0xfacc15, { emissive: 0xca8a04, ei: 0.6, metal: 0.5 }), 0, 0.86, 0, null, [0.85, 1.6, 0.85]);
  const ring = add(g, torus(0.26, 0.02, 18), mat(team.glow, { emissive: team.glow, ei: 0.8 }), 0, 0.86, 0, [Math.PI / 2, 0, 0]);
  ring.castShadow = false;
  return { top: 1.2, spin: ob };
}

function relic(g, team) {
  add(g, cyl(0.24, 0.3, 0.1, 8), mat(0x57534e), 0, 0.19, 0);
  const ring = add(g, torus(0.26, 0.06, 18), mat(0xfacc15, { emissive: 0xca8a04, ei: 0.5, metal: 0.7, rough: 0.25 }), 0, 0.62, 0);
  add(g, sph(0.07, 7), mat(team.glow, { emissive: team.glow, ei: 0.9 }), 0, 0.9, 0);
  return { top: 1.0, spin: ring };
}

// ---------- figure selection ----------
const NAME_RULES = [
  ["dragon", /dragon/],
  ["angel", /angel/],
  ["vampire", /vampire|nighthawk/],
  ["rat", /\brats?\b/],
  ["elf", /el(f|ves|vish)/],
  ["goblin", /goblin/],
  ["monk", /swiftspear|monk/],
  ["wolf", /wolf|wolves/],
  ["ape", /\bapes?\b|monkey|gorilla/],
  ["centaur", /centaur|spellbreaker/],
  ["rider", /rider|cavalry|knight errant|paladin.*mount|horseman/],
  ["wall", /\bwall\b|defender/],
  ["wizard", /wizard|sorcer|mage|shaman|warlock|druid|seer/],
  ["bird", /bird|owl|drake|griffin|sphinx|faerie|pegasus|hawk|eagle|roc\b/],
  ["knight", /knight|soldier|warrior|samurai|human/],
  ["beast", /beast|bear|wurm|hydra|boar|cat|lion|spider|insect|elephant|dinosaur|hound|dog|ox|frog|lizard|crocodile|rhino|horror/],
];

export function pickFigure(card) {
  if (card && card.figure && card.figure !== "spell") return card.figure;
  if (!card) return "warrior";
  if (card.type === "planeswalker" || card.archetype === "planeswalker") return "planeswalker";
  if (card.archetype === "shrine" || card.type === "enchantment") return "shrine";
  if (card.archetype === "relic" || card.type === "artifact") return "relic";
  const name = (card.name || "").toLowerCase();
  const tl = (card.typeLine || "").toLowerCase();
  // Built-in and well-known names first
  if (name.includes("chandra")) return "planeswalker";
  if (name.includes("cloudkin")) return "bird";
  for (const [fig, re] of NAME_RULES) if (re.test(name)) return fig;
  if (tl) {
    for (const [fig, re] of NAME_RULES) if (re.test(tl)) return fig;
  }
  const kws = card.keywords || [];
  const arch = card.archetype || "warrior";
  if (arch === "wall" || kws.includes("defender")) return "wall";
  if (arch === "flyer" || kws.includes("flying")) return "batFlyer";
  if (arch === "archer") return "archer";
  if (arch === "mage") return "wizard";
  if (arch === "beast") return "beast";
  return "warrior";
}

function archerFigure(g, o, team) {
  const h = humanoid(g, { body: 0x3f6212, legs: 0x4d3b24, belt: 0x78350f, skin: SKIN });
  add(g, cone(0.17, 0.2, 7), mat(0x365314), 0, h.headY + 0.06, -0.01);
  eyes(g, h.headY + 0.01, h.headR * 0.92);
  bow(g, 0.27, 0.62, 0.12);
  return { top: h.headY + h.headR + 0.08 };
}

export function buildFigure(card, team) {
  const fig = pickFigure(card);
  const g = new THREE.Group();
  let info;
  switch (fig) {
    case "elf": info = elf(g, { archer: /archer/i.test(card.name || "") || card.archetype === "archer" || (card.range || 1) > 1 }, team); break;
    case "goblin": info = goblin(g, { spear: /spear/i.test(card.name || "") }, team); break;
    case "monk": info = monk(g, {}, team); break;
    case "ape": info = ape(g); break;
    case "wolf": info = wolf(g); break;
    case "rat": info = rat(g); break;
    case "beast": info = beast(g); break;
    case "dragon": info = dragon(g, team); break;
    case "angel": info = angel(g, { sword: !/baneslayer/i.test(card.name || "") ? true : true }, team); break;
    case "bird": info = bird(g, {}); break;
    case "batFlyer": info = batFlyer(g); break;
    case "vampire": info = vampire(g); break;
    case "wall": info = wall(g, team); break;
    case "wizard": info = wizard(g, { robe: card.faction === "Tideborn" ? 0x0284c7 : (card.faction === "Solari" ? 0xd97706 : (card.faction === "Verdant" ? 0x15803d : 0x6d28d9)) }, team); break;
    case "archer": info = archerFigure(g, {}, team); break;
    case "knight": info = knight(g, {}, team); break;
    case "rider": info = rider(g, { devil: /hellrider|devil/i.test((card.name || "") + (card.typeLine || "")), hood: /murderous/i.test(card.name || ""), armor: /murderous/i.test(card.name || "") ? 0x27272a : 0x7f1d1d, coat: /hellrider/i.test(card.name || "") ? 0x292524 : 0x6b4423, cape: /murderous/i.test(card.name || "") ? 0x3f3f46 : team.color }, team); break;
    case "centaur": info = centaur(g, {}, team); break;
    case "planeswalker": info = planeswalker(g, { chandra: /chandra/i.test(card.name || "") || (card.colors || []).includes("R") }, team); break;
    case "shrine": info = shrine(g, team); break;
    case "relic": info = relic(g, team); break;
    default: info = warrior(g, {}, team);
  }
  g.userData.figure = fig;
  return { group: g, figure: fig, ...info };
}
