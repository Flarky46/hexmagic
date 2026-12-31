import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export function randomFrom(seed = 1) {
  let n = (seed * 9973 + 17) >>> 0;
  return () => {
    n = (Math.imul(n, 16807) + 11) >>> 0;
    return (n % 2147483647) / 2147483647;
  };
}

function canvasTexture(c) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeTerrainTexture(seed = 1) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d");
  const r = randomFrom(seed);
  x.fillStyle = "#58664a";
  x.fillRect(0, 0, 256, 256);

  const patch = (px, py, radius, color, alpha) => {
    const g = x.createRadialGradient(px, py, 0, px, py, radius);
    g.addColorStop(0, color.replace("ALPHA", String(alpha)));
    g.addColorStop(1, color.replace("ALPHA", "0"));
    x.fillStyle = g;
    x.fillRect(px - radius, py - radius, radius * 2, radius * 2);
  };
  for (let i = 0; i < 22; i++) {
    const kind = r();
    patch(r() * 256, r() * 256, 24 + r() * 65,
      kind < .42 ? "rgba(116,94,65,ALPHA)" : kind < .78 ? "rgba(119,126,81,ALPHA)" : "rgba(47,49,39,ALPHA)",
      .35 + r() * .4);
  }

  // Broken remnants of an older flagstone road.
  const variant = seed % 5;
  if (variant === 0 || variant === 2 || variant === 3) {
    const count = variant === 0 ? 12 : 7;
    for (let i = 0; i < count; i++) {
      const px = 24 + r() * 208, py = 24 + r() * 208;
      const w = 18 + r() * 30, h = 13 + r() * 22;
      const pts = [];
      for (let k = 0; k < 6; k++) {
        const a = k / 6 * Math.PI * 2;
        pts.push([px + Math.cos(a) * w * (.8 + r() * .3), py + Math.sin(a) * h * (.8 + r() * .3)]);
      }
      const shade = 91 + Math.floor(r() * 35);
      x.beginPath();
      pts.forEach(([a, b], k) => k ? x.lineTo(a, b) : x.moveTo(a, b));
      x.closePath();
      x.fillStyle = `rgba(${shade},${shade - 2},${shade - 13},.82)`;
      x.fill();
      x.strokeStyle = "rgba(43,40,32,.65)";
      x.lineWidth = 2.5;
      x.stroke();
      x.beginPath();
      x.moveTo(pts[3][0], pts[3][1]);
      x.lineTo(pts[4][0], pts[4][1]);
      x.lineTo(pts[5][0], pts[5][1]);
      x.strokeStyle = "rgba(177,166,137,.38)";
      x.lineWidth = 1.5;
      x.stroke();
      x.beginPath();
      x.moveTo(px - w * .4, py - h * .6);
      x.lineTo(px, py);
      x.lineTo(px - 3, py + h * .3);
      x.lineTo(px + w * .5, py + h * .8);
      x.strokeStyle = "rgba(45,42,34,.7)";
      x.lineWidth = 1.6;
      x.stroke();
    }
  }

  for (let i = 0; i < 2300; i++) {
    const px = r() * 256, py = r() * 256;
    const v = r();
    x.fillStyle = v < .45 ? "rgba(45,43,31,.28)" : v < .8 ? "rgba(139,137,91,.32)" : "rgba(119,91,61,.35)";
    x.fillRect(px, py, 1 + r() * 2.5, 1 + r() * 5);
  }
  for (let i = 0; i < 65; i++) {
    const px = r() * 256, py = r() * 256;
    x.strokeStyle = i % 3 ? "rgba(139,137,88,.55)" : "rgba(57,65,40,.7)";
    x.lineWidth = 1.3;
    x.beginPath();
    x.moveTo(px, py); x.lineTo(px - 3, py - 7);
    x.moveTo(px, py); x.lineTo(px + 3, py - 9);
    x.moveTo(px, py); x.lineTo(px + 6, py - 4);
    x.stroke();
  }
  return canvasTexture(c);
}

let wear = null;
export function wearTexture(kind = "cloth") {
  if (!wear) wear = {};
  if (wear[kind]) return wear[kind];
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d");
  const r = randomFrom(kind === "stone" ? 19 : 8);
  x.fillStyle = "#dedede";
  x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 1100; i++) {
    const v = 110 + Math.floor(r() * 145);
    x.fillStyle = `rgba(${v},${v},${v},.35)`;
    x.fillRect(r() * 128, r() * 128, 1 + r() * 5, 1 + r() * 3);
  }
  if (kind === "stone") {
    for (let row = 0; row < 4; row++) {
      const y = row * 32;
      x.fillStyle = "rgba(55,52,47,.6)";
      x.fillRect(0, y, 128, 2.5);
      for (let col = -1; col < 3; col++) {
        const px = col * 64 + (row % 2) * 32;
        x.fillRect(px, y, 2.5, 32);
        x.fillStyle = "rgba(255,255,255,.22)";
        x.fillRect(px + 3, y + 3, 59, 2);
        x.fillStyle = "rgba(55,52,47,.6)";
      }
    }
  } else {
    x.strokeStyle = "rgba(75,68,57,.28)";
    for (let i = 0; i < 18; i++) {
      const px = r() * 128, py = r() * 128;
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + 5 + r() * 15, py - 3 - r() * 8); x.stroke();
    }
  }
  wear[kind] = canvasTexture(c);
  return wear[kind];
}

// Collapse static scenery into one mesh per material for mobile rendering.
export function mergeStatic(group) {
  group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const buckets = new Map();
  group.traverse(o => {
    if (!o.isMesh) return;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    for (const key of Object.keys(g.attributes)) {
      if (!["position", "normal", "uv"].includes(key)) g.deleteAttribute(key);
    }
    if (!g.attributes.uv) g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!g.attributes.normal) g.computeVertexNormals();
    g.morphAttributes = {};
    g.clearGroups();
    if (!buckets.has(o.material)) buckets.set(o.material, []);
    buckets.get(o.material).push(g);
  });
  const out = new THREE.Group();
  for (const [material, list] of buckets) {
    const merged = mergeGeometries(list, false);
    for (const g of list) g.dispose();
    if (!merged) throw new Error("Could not merge scenery");
    const mesh = new THREE.Mesh(merged, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.raycast = () => {};
    out.add(mesh);
  }
  return out;
}

function builder(group) {
  return (geometry, material, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.rotation.set(rx, ry, rz);
    group.add(m);
    return m;
  };
}

export function buildDarkScenery() {
  const g = new THREE.Group();
  const add = builder(g);
  const r = randomFrom(41);
  const wood = new THREE.MeshStandardMaterial({ color: 0x514638, roughness: 1, flatShading: true });
  const woodLight = new THREE.MeshStandardMaterial({ color: 0x665846, roughness: 1, flatShading: true });
  const stone = new THREE.MeshStandardMaterial({ color: 0x777266, map: wearTexture("stone"), roughness: .96, flatShading: true });
  const stoneDark = new THREE.MeshStandardMaterial({ color: 0x56564e, map: wearTexture("stone"), roughness: 1, flatShading: true });
  const pine = [
    new THREE.MeshStandardMaterial({ color: 0x31463b, roughness: 1, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x3c4938, roughness: 1, flatShading: true }),
  ];
  const moss = new THREE.MeshStandardMaterial({ color: 0x48543a, roughness: 1, flatShading: true });
  const hill = new THREE.MeshStandardMaterial({ color: 0x39413b, roughness: 1, flatShading: true });

  const up = new THREE.Vector3(0, 1, 0);
  function branch(a, b, r0, r1) {
    const from = new THREE.Vector3(...a), to = new THREE.Vector3(...b);
    const d = to.clone().sub(from);
    const m = add(new THREE.CylinderGeometry(r1, r0, d.length(), 6), r() > .5 ? wood : woodLight,
      (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    m.quaternion.setFromUnitVectors(up, d.normalize());
  }

  function deadTree(x, z, s) {
    const p = (a, b, c) => [x + a * s, -.08 + b * s, z + c * s];
    const lean = (r() - .5) * .5;
    branch(p(0, 0, 0), p(.12, 1.05, .04), .25 * s, .16 * s);
    branch(p(.12, 1.05, .04), p(lean - .08, 1.9, -.08), .16 * s, .09 * s);
    branch(p(lean - .08, 1.9, -.08), p(lean + .18, 2.8, .08), .09 * s, .015 * s);
    for (let k = 0; k < 5; k++) {
      const a = k * 2.4 + r() * .6;
      const y = .9 + k * .3;
      const len = .95 - k * .1;
      const start = p(lean * .4, y, 0);
      const mid = p(Math.cos(a) * len * .55, y + .38, Math.sin(a) * len * .55);
      const end = p(Math.cos(a) * len, y + .85 + r() * .3, Math.sin(a) * len);
      branch(start, mid, .11 * s, .065 * s);
      branch(mid, end, .065 * s, .012 * s);
      branch(mid, p(Math.cos(a + .8) * len * .95, y + .65, Math.sin(a + .8) * len * .95), .045 * s, .008 * s);
    }
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + .3;
      branch(p(0, .3, 0), p(Math.cos(a) * .65, .0, Math.sin(a) * .65), .16 * s, .025 * s);
    }
  }

  function darkPine(x, z, s, i) {
    branch([x, -.1, z], [x, 2.2 * s, z], .17 * s, .04 * s);
    for (let k = 0; k < 4; k++) {
      const geo = new THREE.ConeGeometry((.78 - k * .15) * s, 1.05 * s, 8, 2);
      const pos = geo.attributes.position;
      for (let j = 0; j < pos.count; j++) {
        const px = pos.getX(j), pz = pos.getZ(j);
        const f = .85 + r() * .27;
        pos.setXYZ(j, px * f, pos.getY(j), pz * f);
      }
      geo.computeVertexNormals();
      add(geo, pine[(i + k) % 2], x + (r() - .5) * .08, (.65 + k * .48) * s, z, 1, 1, 1, 0, r() * 3, 0);
    }
  }

  const spots = [
    [-7.4,-5.6,1.15],[-8.2,-2.4,.95],[-7.8,1.2,1.25],[-8.4,4.4,1],
    [-6.6,6.6,1.1],[-3.2,7.4,.9],[.4,7.8,1.2],[3.6,7.3,1],
    [6.8,6.4,1.15],[8.2,3.6,.95],[7.6,.2,1.2],[8.4,-3.2,1.05],
    [7.2,-6,1.1],[3.8,-7.2,.95],[2.1,-8.4,1.05],[-3.4,-7,1],
    [-1.8,8.9,1.1],[5.6,-8.1,1.1],[-5.8,-8.2,1.05],[1.8,9.2,.9]
  ];
  spots.forEach(([x,z,s],i) => {
    // Keep the foreground right side open; avoid covering the playable board.
    if (i % 3 === 1) darkPine(x,z,s,i);
    else deadTree(x,z,s);
  });

  function ruin(x,z,rot,s=1) {
    const local = new THREE.Group();
    const put = builder(local);
    put(new THREE.BoxGeometry(2.5,.2,.85), stoneDark, 0,.02,0);
    const left = .7 + r() * .7, right = 1.25 + r() * .65;
    for (const [px,h] of [[-.85,left],[.85,right]]) {
      put(new THREE.BoxGeometry(.62,.18,.62),stoneDark,px,.18,0);
      put(new THREE.CylinderGeometry(.22,.27,h,8),stone,px,.25+h/2,0);
      put(new THREE.BoxGeometry(.52,.16,.5),stone,px,.28+h,0,1,1,1,0,.18,.08);
    }
    // A broken arch remains attached to one column.
    for (let k=0;k<4;k++) {
      const a = k * .32;
      const px=.85-Math.sin(a)*1.65*.55;
      const py=.28+right+Math.sin(a)*.0;
      put(new THREE.BoxGeometry(.34,.32,.4),stone,
        .85-(1-Math.cos(a))*.85-k*.08,
        right+.4+Math.sin(a)*.48,0,
        1,1,1,0,0,-a);
      void px; void py;
    }
    for(let row=0;row<3;row++){
      for(let k=0;k<3-row;k++){
        put(new THREE.BoxGeometry(.43,.27,.34),k%2?stoneDark:stone,
          -.43+k*.44+(row%2)*.1,.2+row*.28,.12,1,1,1,0,(r()-.5)*.12,0);
      }
    }
    put(new THREE.CylinderGeometry(.21,.23,.9,8),stone,.25,.15,-.65,1,1,1,0,.5,Math.PI/2);
    for(let k=0;k<6;k++){
      put(new THREE.DodecahedronGeometry(.12+r()*.15,0),k%2?stone:stoneDark,
        (r()-.5)*2.7,.06,(r()-.5)*1.5,1,.65,1,r(),r(),0);
    }
    put(new THREE.DodecahedronGeometry(.35,0),moss,-.85,.18,.22,1.2,.35,.8);
    local.position.set(x,-.08,z);
    local.rotation.y=rot;
    local.scale.setScalar(s);
    g.add(local);
  }
  ruin(-7.3,-3.7,.4,1);
  ruin(7.4,2.1,-.7,1.05);
  ruin(-6.5,5.7,2.5,.85);
  ruin(5.7,-5.6,-2.8,.9);
  ruin(-9.5,.4,.1,1.1);

  [[-7,-.5], [7.1,-2.1], [-4.7,7.2], [4.8,-7.6], [-5.2,-6.2], [5.4,-6.4], [-7.1,3.8], [8,5]].forEach(([x,z],i)=>{
    const s=.7+(i%3)*.25;
    add(new THREE.DodecahedronGeometry(.43*s,0),i%2?stone:stoneDark,x,.1,z,1.2,.75,1,.3,i,.2);
  });

  // Weathered standing stones near the outer corners.
  [[-6.3,1.8], [6.2,.1], [-2.1,-8.2], [2.4,8.1]].forEach(([x,z],i)=>{
    add(new THREE.CylinderGeometry(.18,.29,.85+(i%2)*.3,5),stone,x,.35,z,1,1,.65,.08,i,.12);
  });

  [[-16,-8,5.5],[15,6,6.2],[-14,10,4.8],[13,-12,5.2],[0,16,7]].forEach(([x,z,rad])=>{
    add(new THREE.SphereGeometry(rad,12,8),hill,x,-rad*.62,z,1,.45,1);
  });
  return mergeStatic(g);
}

export function buildFortress(grp, idx) {
  const g = new THREE.Group();
  const add = builder(g);
  const teamColor = idx === 0 ? 0x3d6fa8 : 0xa6443c;
  const stone = new THREE.MeshStandardMaterial({color:0x8a8272,map:wearTexture("stone"),roughness:.94,flatShading:true});
  const darkStone = new THREE.MeshStandardMaterial({color:0x625e54,map:wearTexture("stone"),roughness:1,flatShading:true});
  const roof = new THREE.MeshStandardMaterial({color:idx===0?0x344b64:0x623c37,roughness:.86,flatShading:true});
  const iron = new THREE.MeshStandardMaterial({color:0x383735,roughness:.72,metalness:.55});
  const cloth = new THREE.MeshStandardMaterial({color:teamColor,emissive:teamColor,emissiveIntensity:.24,roughness:.95,side:THREE.DoubleSide});
  const dark = new THREE.MeshBasicMaterial({color:0x211e1c});
  const warm = new THREE.MeshBasicMaterial({color:0xe6b56e});
  const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);

  add(new THREE.CylinderGeometry(.82,.9,.28,8),darkStone,0,.14,0);
  add(new THREE.CylinderGeometry(.73,.8,.22,8),stone,0,.38,0);

  // Central keep and crenellated roof.
  add(box(.86,1.75,.78),stone,0,1.3,.03);
  add(box(1.02,.16,.92),darkStone,0,2.2,.03);
  for(const sx of [-1,1])for(const sz of [-1,1]){
    add(box(.22,.27,.22),stone,sx*.4,2.41,.03+sz*.35);
  }
  add(box(.23,.27,.22),stone,0,2.41,-.32);
  add(box(.23,.27,.22),stone,0,2.41,.38);

  // Four sturdy corner towers.
  for(const sx of [-1,1])for(const sz of [-1,1]){
    const x=sx*.53,z=sz*.48;
    const h=sz<0?1.35:1.65;
    add(new THREE.CylinderGeometry(.23,.29,h,8),stone,x,.25+h/2,z);
    add(new THREE.CylinderGeometry(.3,.24,.16,8),darkStone,x,.29+h,z);
    add(new THREE.ConeGeometry(.32,.55,8),roof,x,.64+h,z);
    add(box(.07,.23,.025),warm,x,.45+h*.55,z-.255);
  }

  // Front gate, iron portcullis and steps, facing the usual camera.
  add(box(.39,.65,.08),iron,0,.73,-.385);
  add(box(.28,.55,.09),dark,0,.69,-.414);
  for(const x of [-.09,0,.09])add(box(.025,.54,.035),iron,x,.69,-.47);
  add(box(.29,.03,.035),iron,0,.77,-.47);
  add(box(.5,.1,.2),stone,0,.34,-.53);
  add(box(.62,.1,.2),darkStone,0,.23,-.69);

  // Team banners.
  add(box(.34,.67,.035),cloth,0,1.65,-.385);
  add(new THREE.ConeGeometry(.17,.18,3),cloth,0,1.25,-.385,1,1,.12,0,0,Math.PI);
  add(box(.43,.04,.08),iron,0,2.0,-.39);
  add(new THREE.CylinderGeometry(.065,.065,.025,4),warm,0,1.66,-.41,1,1,1,Math.PI/2,0,0);

  add(new THREE.CylinderGeometry(.025,.035,.85,6),iron,0,2.65,.03);
  const banner=new THREE.BufferGeometry();
  banner.setAttribute("position",new THREE.Float32BufferAttribute([
    0,3.03,.03, .55,2.96,.03, .55,2.66,.03,
    0,3.03,.03, .55,2.66,.03, 0,2.62,.03
  ],3));
  banner.computeVertexNormals();
  add(banner,cloth,0,0,0);

  const merged=mergeStatic(g);
  grp.add(merged);
  // Kept as an unused compatibility reference for the tower animation record.
  return new THREE.Group();
}

export function createAmbientEffects(scene) {
  const c=document.createElement("canvas");
  c.width=c.height=128;
  const x=c.getContext("2d");
  const r=randomFrom(73);
  for(let i=0;i<14;i++){
    const px=30+r()*68,py=35+r()*58,rad=20+r()*30;
    const g=x.createRadialGradient(px,py,0,px,py,rad);
    g.addColorStop(0,"rgba(255,255,255,.24)");
    g.addColorStop(1,"rgba(255,255,255,0)");
    x.fillStyle=g;x.fillRect(0,0,128,128);
  }
  // Fade the entire sprite to zero at its outer edge.
  x.globalCompositeOperation="destination-in";
  const mask=x.createRadialGradient(64,64,8,64,64,64);
  mask.addColorStop(0,"rgba(0,0,0,1)");mask.addColorStop(1,"rgba(0,0,0,0)");
  x.fillStyle=mask;x.fillRect(0,0,128,128);
  const tex=new THREE.CanvasTexture(c);
  tex.colorSpace=THREE.SRGBColorSpace;

  const mist=[];
  const plane=new THREE.PlaneGeometry(1,1);
  plane.rotateX(-Math.PI/2);
  for(let i=0;i<12;i++){
    const a=i/12*Math.PI*2;
    const mat=new THREE.MeshBasicMaterial({map:tex,color:0xc0c2bd,transparent:true,opacity:.16,depthWrite:false,side:THREE.DoubleSide});
    const m=new THREE.Mesh(plane,mat);
    const px=Math.cos(a)*(6.4+r()*2),pz=Math.sin(a)*(5.8+r()*1.8);
    m.position.set(px,.05+(i%3)*.08,pz);
    m.scale.set(4+r()*2,1,2.4+r()*1.5);
    m.raycast=()=>{};
    scene.add(m);
    mist.push({m,px,pz,phase:i*1.7});
  }

  const count=64;
  const positions=new Float32Array(count*3);
  const seeds=[];
  for(let i=0;i<count;i++)seeds.push({x:(r()-.5)*17,z:(r()-.5)*15,y:r()*3,speed:.12+r()*.22,phase:r()*6.28});
  const geo=new THREE.BufferGeometry();
  geo.setAttribute("position",new THREE.BufferAttribute(positions,3));
  const ec=document.createElement("canvas");ec.width=ec.height=32;
  const ex=ec.getContext("2d");
  const eg=ex.createRadialGradient(16,16,0,16,16,16);
  eg.addColorStop(0,"rgba(255,255,255,1)");eg.addColorStop(.3,"rgba(255,255,255,.65)");eg.addColorStop(1,"rgba(255,255,255,0)");
  ex.fillStyle=eg;ex.fillRect(0,0,32,32);
  const points=new THREE.Points(geo,new THREE.PointsMaterial({
    color:0xf0b66f,size:.06,map:new THREE.CanvasTexture(ec),transparent:true,opacity:.65,sizeAttenuation:true,
    depthWrite:false,blending:THREE.AdditiveBlending
  }));
  points.frustumCulled=false;
  points.raycast=()=>{};
  scene.add(points);

  return (t)=>{
    for(const a of mist){
      a.m.position.x=a.px+Math.sin(t*.12+a.phase)*.55;
      a.m.position.z=a.pz+Math.cos(t*.1+a.phase)*.3;
      a.m.material.opacity=.13+.04*Math.sin(t*.25+a.phase);
    }
    for(let i=0;i<count;i++){
      const s=seeds[i];
      positions[i*3]=s.x+Math.sin(t*.45+s.phase)*.22;
      positions[i*3+1]=.15+((s.y+t*s.speed)%3.2);
      positions[i*3+2]=s.z+Math.cos(t*.35+s.phase)*.18;
    }
    geo.attributes.position.needsUpdate=true;
  };
}
