// Outdoor surroundings for the 3D view: ground, nearby 3D props (buildings, trees,
// water) and a painted distant panorama. Everything is procedural and lightweight:
// props use instancing, the panorama is one canvas on an open cylinder.
import * as THREE from 'three';
import { mulberry32 } from './util.js';

export const SCENERIES = {
  garden: { label: 'Garden', desc: 'Lawn, hedges and trees', ground: 'grass', swatch: ['#8fb5d6', '#6d8f4e'] },
  suburb: { label: 'Suburban', desc: 'Street of detached houses', ground: 'grass', swatch: ['#9cc0dd', '#c9b79a'] },
  urban: { label: 'Urban street', desc: 'Mid-rise apartment blocks', ground: 'pavers', swatch: ['#a9c3d8', '#9a6b55'] },
  city: { label: 'City centre', desc: 'High-rise towers and skyline', ground: 'asphalt', swatch: ['#9fb9d1', '#50617a'] },
  forest: { label: 'Forest', desc: 'Surrounded by woodland', ground: 'forest', swatch: ['#a7c2cc', '#2f4a2b'] },
  sea: { label: 'Seaside', desc: 'Beach, palms and open sea', ground: 'sand', swatch: ['#8ec5e8', '#2a7fa8'] },
  mountains: { label: 'Mountains', desc: 'Alpine meadow and peaks', ground: 'meadow', swatch: ['#a9c6e2', '#8c96a6'] },
  desert: { label: 'Desert', desc: 'Dunes and cacti', ground: 'sand', swatch: ['#c9dcea', '#d9b27c'] },
  studio: { label: 'Studio', desc: 'Neutral backdrop for clean shots', ground: 'studio', swatch: ['#e3e4e6', '#c9cacc'] },
};

const PANO_R = 260, PANO_H = 95;

// ------------------------------------------------------------------ textures
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

function noiseFill(ctx, w, h, base, spread, n, rng, size = 2) {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    const v = (rng() - 0.5) * spread;
    ctx.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`;
    ctx.fillRect(rng() * w, rng() * h, size * (0.5 + rng()), size * (0.5 + rng()));
  }
}

const groundCache = new Map();
/** Ground textures; one texture repeat = `m` metres. */
function groundMaterial(kind) {
  if (groundCache.has(kind)) return groundCache.get(kind);
  const rng = mulberry32(99);
  let map, m = 4, rough = 1, color = '#ffffff';
  switch (kind) {
    case 'grass':
      map = canvasTex(256, 256, (ctx, w, h) => noiseFill(ctx, w, h, '#5f7d45', 0.22, 9000, rng, 2)); m = 3; break;
    case 'meadow':
      map = canvasTex(256, 256, (ctx, w, h) => {
        noiseFill(ctx, w, h, '#6f8a4a', 0.2, 8000, rng, 2);
        for (let i = 0; i < 120; i++) { ctx.fillStyle = ['#e9d45a', '#f1f1ea', '#c77ad0'][i % 3]; ctx.fillRect(rng() * w, rng() * h, 2, 2); }
      }); m = 3; break;
    case 'forest':
      map = canvasTex(256, 256, (ctx, w, h) => {
        noiseFill(ctx, w, h, '#3f4a2c', 0.25, 9000, rng, 3);
        for (let i = 0; i < 300; i++) { ctx.fillStyle = `rgba(110,80,45,${0.3 + rng() * 0.4})`; ctx.fillRect(rng() * w, rng() * h, 4, 2); }
      }); m = 4; break;
    case 'sand':
      map = canvasTex(256, 256, (ctx, w, h) => noiseFill(ctx, w, h, '#d8c19a', 0.12, 12000, rng, 1.5)); m = 3; break;
    case 'asphalt':
      map = canvasTex(256, 256, (ctx, w, h) => noiseFill(ctx, w, h, '#55575a', 0.18, 12000, rng, 1.5)); m = 4; rough = 0.9; break;
    case 'pavers':
      map = canvasTex(256, 256, (ctx, w, h) => {
        noiseFill(ctx, w, h, '#a6a39c', 0.1, 5000, rng, 2);
        ctx.strokeStyle = 'rgba(60,58,55,0.55)'; ctx.lineWidth = 2;
        for (let i = 0; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(0, i * 32); ctx.lineTo(w, i * 32); ctx.stroke(); }
        for (let j = 0; j < 8; j++) for (let i = 0; i <= 4; i++) { const x = i * 64 + (j % 2) * 32; ctx.beginPath(); ctx.moveTo(x, j * 32); ctx.lineTo(x, j * 32 + 32); ctx.stroke(); }
      }); m = 2.4; break;
    case 'studio':
    default:
      map = null; color = '#cfd0d2'; rough = 1;
  }
  if (map) map.repeat.set(1 / m, 1 / m);
  const mat = new THREE.MeshStandardMaterial({ map, color, roughness: rough, metalness: 0 });
  groundCache.set(kind, mat);
  return mat;
}

function streetMaterials() {
  if (groundCache.has('street')) return groundCache.get('street');
  const rng = mulberry32(5);
  const road = canvasTex(256, 256, (ctx, w, h) => noiseFill(ctx, w, h, '#3d3f42', 0.14, 12000, rng, 1.5));
  road.repeat.set(1 / 4, 1 / 4);
  const walk = canvasTex(256, 256, (ctx, w, h) => {
    noiseFill(ctx, w, h, '#b2afa8', 0.08, 4000, rng, 2);
    ctx.strokeStyle = 'rgba(70,68,64,0.5)'; ctx.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(0, i * 64); ctx.lineTo(w, i * 64); ctx.stroke(); ctx.beginPath(); ctx.moveTo(i * 64, 0); ctx.lineTo(i * 64, h); ctx.stroke(); }
  });
  walk.repeat.set(1 / 2, 1 / 2);
  const rec = {
    road: new THREE.MeshStandardMaterial({ map: road, roughness: 0.92 }),
    walk: new THREE.MeshStandardMaterial({ map: walk, roughness: 0.95 }),
    line: new THREE.MeshStandardMaterial({ color: '#e8e4d8', roughness: 0.8 }),
  };
  groundCache.set('street', rec);
  return rec;
}

/** Facade texture: `bays`×`floors` windows; the emissive map lights ~35% of them at night. */
function facade(style, seed) {
  const rng = mulberry32(seed);
  const cfg = {
    glass: { wall: '#6f8193', win: '#2b3a4a', frame: '#9aa6b2', bayW: 3, floorH: 3.4, winW: 0.92, winH: 0.8 },
    concrete: { wall: '#bdb8ae', win: '#34404c', frame: '#8f8a80', bayW: 3, floorH: 3.2, winW: 0.55, winH: 0.55 },
    brick: { wall: '#9a5b45', win: '#2f3a44', frame: '#e9e2d4', bayW: 3, floorH: 3.1, winW: 0.45, winH: 0.55 },
    render: { wall: '#e2d8c6', win: '#35414d', frame: '#f4f0e8', bayW: 3, floorH: 3.1, winW: 0.45, winH: 0.55 },
    house: { wall: '#e9e1d3', win: '#3a4652', frame: '#ffffff', bayW: 3.5, floorH: 3, winW: 0.4, winH: 0.45 },
  }[style];
  const bays = 8, floors = 8, px = 32;
  const W = bays * px, H = floors * px;
  const lit = [];
  const map = canvasTex(W, H, (ctx) => {
    ctx.fillStyle = cfg.wall;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 1500; i++) { ctx.fillStyle = `rgba(0,0,0,${rng() * 0.06})`; ctx.fillRect(rng() * W, rng() * H, 2, 2); }
    if (style === 'brick') {
      ctx.strokeStyle = 'rgba(40,20,15,0.25)'; ctx.lineWidth = 1;
      for (let y = 0; y < H; y += 3) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    }
    for (let f = 0; f < floors; f++) for (let b = 0; b < bays; b++) {
      const ww = px * cfg.winW, wh = px * cfg.winH;
      const x = b * px + (px - ww) / 2, y = f * px + (px - wh) / 2;
      ctx.fillStyle = cfg.frame; ctx.fillRect(x - 1, y - 1, ww + 2, wh + 2);
      const g = ctx.createLinearGradient(x, y, x + ww, y + wh);
      g.addColorStop(0, cfg.win); g.addColorStop(1, '#5d7185');
      ctx.fillStyle = g; ctx.fillRect(x, y, ww, wh);
      lit.push({ x, y, ww, wh, on: rng() < 0.3, warm: rng() });
    }
    if (style === 'glass') {
      ctx.fillStyle = 'rgba(160,180,200,0.25)';
      for (let f = 0; f < floors; f++) ctx.fillRect(0, f * px, W, 2);
    }
  });
  const emissive = canvasTex(W, H, (ctx) => {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    for (const l of lit) if (l.on) { ctx.fillStyle = l.warm < 0.7 ? '#ffd28a' : '#dfe8ff'; ctx.fillRect(l.x, l.y, l.ww, l.wh); }
  });
  const rep = [1 / (bays * cfg.bayW), 1 / (floors * cfg.floorH)];
  map.repeat.set(...rep); emissive.repeat.set(...rep);
  const mat = new THREE.MeshStandardMaterial({ map, emissiveMap: emissive, emissive: '#ffffff', emissiveIntensity: 0, roughness: style === 'glass' ? 0.35 : 0.9, metalness: style === 'glass' ? 0.2 : 0 });
  mat.userData.nightWindows = true;
  return mat;
}

function boxWithMetreUVs(w, h, d) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const uv = geo.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (const g of geo.groups) {
    const [su, sv] = dims[g.materialIndex];
    const seen = new Set();
    for (let i = g.start; i < g.start + g.count; i++) {
      const v = geo.index.getX(i);
      if (seen.has(v)) continue;
      seen.add(v);
      uv.setXY(v, uv.getX(v) * su, uv.getY(v) * sv);
    }
  }
  return geo;
}

// ------------------------------------------------------------------ panorama
function drawPanorama(kind, night) {
  const W = 4096, H = 1024;
  const rng = mulberry32(kind.length * 7919 + (night ? 1 : 0) * 0);
  return canvasTex(W, H, (ctx) => {
    ctx.clearRect(0, 0, W, H);
    const base = H * 0.86; // horizon line (panorama bottom sits just below ground level)
    const layer = (color, fn) => { ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, H); fn(); ctx.lineTo(W, H); ctx.closePath(); ctx.fill(); };
    const ridge = (amp, freq, off, rough = 0.3) => {
      for (let x = 0; x <= W; x += 8) {
        const t = (x / W) * Math.PI * 2;
        const y = base - amp * (0.55 + 0.25 * Math.sin(t * freq + off) + 0.15 * Math.sin(t * freq * 2.7 + off * 2) + rough * 0.1 * Math.sin(t * freq * 9 + off));
        ctx.lineTo(x, y);
      }
    };
    const skyline = (hMin, hMax, wMin, wMax, color, windows) => {
      let x = 0;
      while (x < W) {
        const bw = wMin + rng() * (wMax - wMin), bh = hMin + Math.pow(rng(), 1.6) * (hMax - hMin);
        ctx.fillStyle = color;
        ctx.fillRect(x, base - bh, bw, bh + (H - base));
        if (rng() < 0.25) ctx.fillRect(x + bw * 0.4, base - bh - bh * 0.12, bw * 0.12, bh * 0.12); // antenna / crown
        if (windows) {
          for (let y = base - bh + 6; y < base - 4; y += 7) for (let wx = x + 3; wx < x + bw - 3; wx += 6) {
            if (rng() < (night ? 0.35 : 0.2)) { ctx.fillStyle = night ? (rng() < 0.8 ? '#ffd690' : '#cfe0ff') : 'rgba(170,190,210,0.35)'; ctx.fillRect(wx, y, 2.5, 3); }
          }
        }
        x += bw + rng() * 6;
      }
    };
    const treeline = (h, color, dens = 1) => {
      ctx.fillStyle = color;
      for (let i = 0; i < 900 * dens; i++) {
        const x = rng() * W, r = 6 + rng() * 14, y = base - h * (0.4 + rng() * 0.6);
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillRect(0, base - h * 0.45, W, H);
    };
    const pines = (h, color) => {
      ctx.fillStyle = color;
      for (let i = 0; i < 700; i++) {
        const x = rng() * W, th = h * (0.5 + rng() * 0.6), tw = th * 0.35;
        ctx.beginPath(); ctx.moveTo(x, base - th); ctx.lineTo(x + tw / 2, base + 2); ctx.lineTo(x - tw / 2, base + 2); ctx.closePath(); ctx.fill();
      }
    };
    switch (kind) {
      case 'city':
        if (night) { const g = ctx.createLinearGradient(0, base - 260, 0, base); g.addColorStop(0, 'rgba(255,170,90,0)'); g.addColorStop(1, 'rgba(255,170,90,0.35)'); ctx.fillStyle = g; ctx.fillRect(0, base - 260, W, 260); }
        skyline(80, 330, 30, 90, night ? '#1a2130' : '#8796a8', true);
        skyline(40, 170, 25, 70, night ? '#121824' : '#6d7b8c', true);
        break;
      case 'urban':
        skyline(60, 170, 30, 80, night ? '#1a2029' : '#95a2b0', true);
        skyline(30, 90, 30, 70, night ? '#141a22' : '#7e8994', true);
        treeline(26, night ? '#0f1812' : '#4f6446', 0.3);
        break;
      case 'suburb':
        layer(night ? '#141c24' : '#8ea3b7', () => ridge(90, 2, 1));
        treeline(40, night ? '#0e1510' : '#58704c', 0.8);
        break;
      case 'garden':
        layer(night ? '#141c24' : '#93a9bb', () => ridge(80, 3, 2));
        treeline(46, night ? '#0e1510' : '#5a7349', 1);
        break;
      case 'forest':
        layer(night ? '#101820' : '#7f97a4', () => ridge(170, 2, 0.5));
        layer(night ? '#0c140f' : '#4c6650', () => ridge(110, 3, 2));
        pines(120, night ? '#07100a' : '#2c4430');
        break;
      case 'mountains':
        layer(night ? '#161e2c' : '#a8b8cb', () => ridge(560, 3, 0.2, 2));
        // snow caps
        ctx.save(); ctx.globalCompositeOperation = 'source-atop';
        ctx.fillStyle = night ? '#3a4658' : '#f4f7fb';
        ctx.fillRect(0, 0, W, base - 380);
        ctx.restore();
        layer(night ? '#111822' : '#7d8ea2', () => ridge(320, 4, 1.7, 1.5));
        layer(night ? '#0d1410' : '#55694c', () => ridge(130, 5, 3));
        pines(80, night ? '#070d09' : '#304532');
        break;
      case 'desert':
        layer(night ? '#1c1a22' : '#d7b88f', () => ridge(160, 2, 1));
        layer(night ? '#15141a' : '#c9a273', () => ridge(80, 4, 2.5));
        break;
      case 'sea': {
        // distant islands on a flat horizon
        ctx.fillStyle = night ? '#101822' : '#8a9fae';
        for (let i = 0; i < 4; i++) {
          const cx = rng() * W, w = 120 + rng() * 260, hh = 20 + rng() * 60;
          ctx.beginPath(); ctx.ellipse(cx, base, w, hh, 0, Math.PI, 0); ctx.fill();
        }
        break;
      }
      case 'studio':
      default:
        break;
    }
  });
}

// ------------------------------------------------------------------ props
function instanced(geo, mat, list, colors) {
  const mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), e = new THREE.Euler();
  list.forEach((t, i) => {
    e.set(0, t.ry || 0, 0);
    q.setFromEuler(e);
    s.set(t.sx ?? t.s, t.sy ?? t.s, t.sz ?? t.s);
    p.set(t.x, t.y || 0, t.z);
    m.compose(p, q, s);
    mesh.setMatrixAt(i, m);
    if (colors) mesh.setColorAt(i, new THREE.Color(colors[i % colors.length]).offsetHSL(0, 0, (t.shade || 0)));
  });
  mesh.count = list.length;
  mesh.userData.noPick = true;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  return mesh;
}

const trunkMat = () => new THREE.MeshStandardMaterial({ color: '#5a4332', roughness: 1 });
const leafMat = () => new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, flatShading: true });

function trees(group, spots, type = 'broad') {
  if (!spots.length) return;
  if (type === 'pine') {
    group.add(instanced(new THREE.CylinderGeometry(0.12, 0.2, 1.4, 6).translate(0, 0.7, 0), trunkMat(), spots));
    group.add(instanced(new THREE.ConeGeometry(1.4, 4.6, 8).translate(0, 3.6, 0), leafMat(), spots, ['#2e4a31', '#35553a', '#294230']));
  } else if (type === 'palm') {
    group.add(instanced(new THREE.CylinderGeometry(0.13, 0.22, 6, 7).translate(0, 3, 0), new THREE.MeshStandardMaterial({ color: '#8a7456', roughness: 1 }), spots));
    const fronds = [];
    for (const t of spots) for (let k = 0; k < 7; k++) fronds.push({ x: t.x, y: 5.9 * t.s, z: t.z, s: t.s, ry: (k / 7) * Math.PI * 2 + t.ry });
    const leaf = new THREE.BoxGeometry(0.5, 0.06, 2.6).translate(0, 0, 1.3).rotateX(0.35);
    group.add(instanced(leaf, leafMat(), fronds, ['#4f7a39', '#5d8a42']));
  } else if (type === 'cactus') {
    group.add(instanced(new THREE.CylinderGeometry(0.22, 0.28, 2.6, 10).translate(0, 1.3, 0), leafMat(), spots, ['#56794a', '#4d6f43']));
    const arms = spots.map((t) => ({ ...t, x: t.x + 0.45 * t.s, y: 1.1 * t.s }));
    group.add(instanced(new THREE.CylinderGeometry(0.14, 0.16, 1.1, 8).translate(0, 0.55, 0), leafMat(), arms, ['#56794a']));
  } else if (type === 'bush') {
    group.add(instanced(new THREE.IcosahedronGeometry(0.8, 1).scale(1, 0.75, 1).translate(0, 0.5, 0), leafMat(), spots, ['#4d6b3a', '#5a7a43', '#44603a']));
  } else {
    group.add(instanced(new THREE.CylinderGeometry(0.14, 0.22, 2.6, 6).translate(0, 1.3, 0), trunkMat(), spots));
    group.add(instanced(new THREE.IcosahedronGeometry(1.7, 1).translate(0, 3.6, 0), leafMat(), spots, ['#4f6f3a', '#5c7d42', '#476634', '#6b8a47']));
  }
}

/** Random points in an annulus around the house, avoiding a clear zone. */
function scatter(rng, n, clear, rMin, rMax, sMin = 0.8, sMax = 1.4) {
  const out = [];
  let guard = 0;
  while (out.length < n && guard++ < n * 20) {
    const a = rng() * Math.PI * 2, r = rMin + Math.sqrt(rng()) * (rMax - rMin);
    const x = clear.cx + Math.cos(a) * r, z = clear.cz + Math.sin(a) * r;
    if (x > clear.x0 && x < clear.x1 && z > clear.z0 && z < clear.z1) continue;
    const s = sMin + rng() * (sMax - sMin);
    out.push({ x, z, s, ry: rng() * Math.PI * 2, shade: (rng() - 0.5) * 0.08 });
  }
  return out;
}

function buildingsOnGrid(group, rng, clear, opts) {
  const { block, street, rings, hMin, hMax, styles, fill = 0.8 } = opts;
  const pitch = block + street;
  const mats = styles.map((s, i) => facade(s, 11 + i * 17));
  const roof = new THREE.MeshStandardMaterial({ color: '#6e6f72', roughness: 0.95 });
  const { road, walk, line } = streetMaterials();
  const n = rings;
  // streets
  const span = (2 * n + 1) * pitch;
  for (let i = -n; i <= n + 1; i++) {
    const off = i * pitch - pitch / 2 - street / 2;
    for (const [w, d, x, z] of [[span, street, clear.cx, clear.cz + off], [street, span, clear.cx + off, clear.cz]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), road);
      const uv = m.geometry.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * w, uv.getY(k) * d);
      m.position.set(x, -0.018, z);
      m.receiveShadow = true;
      m.userData.noPick = true;
      group.add(m);
      const lm = new THREE.Mesh(new THREE.PlaneGeometry(w === street ? 0.15 : w, d === street ? 0.15 : d).rotateX(-Math.PI / 2), line);
      lm.position.set(x, -0.016, z);
      lm.userData.noPick = true;
      group.add(lm);
    }
  }
  // sidewalks + buildings per block
  for (let bx = -n; bx <= n; bx++) for (let bz = -n; bz <= n; bz++) {
    const cx = clear.cx + bx * pitch, cz = clear.cz + bz * pitch;
    const sw = new THREE.Mesh(new THREE.PlaneGeometry(block, block).rotateX(-Math.PI / 2), walk);
    const uv = sw.geometry.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * block, uv.getY(k) * block);
    sw.position.set(cx, -0.022, cz);
    sw.userData.noPick = true;
    if (bx === 0 && bz === 0) {
      // the house sits in a paved courtyard with a lawn around it
      for (const [size, mat, y] of [[block, groundMaterial('pavers'), -0.022], [block - 5, groundMaterial('grass'), -0.021]]) {
        const yard = new THREE.Mesh(new THREE.PlaneGeometry(size, size).rotateX(-Math.PI / 2), mat);
        const yuv = yard.geometry.attributes.uv;
        for (let k = 0; k < yuv.count; k++) yuv.setXY(k, yuv.getX(k) * size, yuv.getY(k) * size);
        yard.position.set(cx, y, cz);
        yard.receiveShadow = true;
        yard.userData.noPick = true;
        group.add(yard);
      }
      continue;
    }
    group.add(sw);
    const parts = rng() < 0.5 ? 1 : 2;
    for (let k = 0; k < parts; k++) {
      if (rng() > fill) continue;
      const w = parts === 1 ? block * (0.6 + rng() * 0.3) : block * (0.35 + rng() * 0.1);
      const d = block * (0.55 + rng() * 0.35);
      const dist = Math.hypot(bx, bz);
      const hh = hMin + Math.pow(rng(), 1.3) * (hMax - hMin) * Math.min(1, 0.55 + dist * 0.25);
      const style = Math.floor(rng() * mats.length);
      const geo = boxWithMetreUVs(w, hh, d);
      const mesh = new THREE.Mesh(geo, [mats[style], mats[style], roof, roof, mats[style], mats[style]]);
      const ox = parts === 1 ? 0 : (k ? 1 : -1) * block * 0.24;
      mesh.position.set(cx + ox, hh / 2, cz + (rng() - 0.5) * (block - d) * 0.8);
      mesh.userData.noPick = true;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
  }
}

function suburbHouses(group, rng, clear) {
  const walls = ['#ece4d4', '#d8cdbb', '#c9d3d8', '#e7d7c3', '#bfae96'];
  const roofs = ['#6b3f33', '#4b4f55', '#7a5a45', '#3d3f44'];
  const { road, line } = streetMaterials();
  const pitch = 34;
  const houseMats = walls.map((c, i) => { const m = facade('house', 40 + i * 13); m.color = new THREE.Color(c); return m; });
  const roofMats = roofs.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 }));
  // two streets parallel to x in front and behind the lot
  for (const zOff of [-1, 1]) {
    const z = clear.cz + zOff * (clear.hz + 10);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(400, 8).rotateX(-Math.PI / 2), road);
    const uv = m.geometry.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * 400, uv.getY(k) * 8);
    m.position.set(clear.cx, -0.018, z);
    m.userData.noPick = true;
    group.add(m);
    const lm = new THREE.Mesh(new THREE.PlaneGeometry(400, 0.15).rotateX(-Math.PI / 2), line);
    lm.position.set(clear.cx, -0.016, z);
    lm.userData.noPick = true;
    group.add(lm);
    // houses facing the street on the far side of it
    for (let i = -6; i <= 6; i++) {
      const x = clear.cx + i * pitch * 0.55 + (rng() - 0.5) * 3;
      for (const side of [-1, 1]) {
        const zz = z + side * 16;
        if (Math.abs(x - clear.cx) < clear.hx + 12 && Math.abs(zz - clear.cz) < clear.hz + 12) continue;
        const w = 9 + rng() * 4, d = 8 + rng() * 3, hgt = rng() < 0.5 ? 3 : 6;
        const body = new THREE.Mesh(boxWithMetreUVs(w, hgt, d), houseMats[Math.floor(rng() * houseMats.length)]);
        body.position.set(x, hgt / 2, zz);
        body.userData.noPick = true;
        group.add(body);
        const shape = new THREE.Shape([new THREE.Vector2(-d / 2 - 0.4, 0), new THREE.Vector2(d / 2 + 0.4, 0), new THREE.Vector2(0, 2.6)]);
        const roofGeo = new THREE.ExtrudeGeometry(shape, { depth: w + 0.6, bevelEnabled: false }).translate(0, 0, -(w + 0.6) / 2).rotateY(Math.PI / 2);
        const roof = new THREE.Mesh(roofGeo, roofMats[Math.floor(rng() * roofMats.length)]);
        roof.position.set(x, hgt, zz);
        roof.userData.noPick = true;
        group.add(roof);
      }
    }
  }
}

// ------------------------------------------------------------------ main
export function buildScenery(kind, bb) {
  const group = new THREE.Group();
  group.userData.noPick = true;
  const rng = mulberry32(1234);
  const cx = (bb.x0 + bb.x1) / 200, cz = (bb.y0 + bb.y1) / 200;
  const hx = (bb.x1 - bb.x0) / 200, hz = (bb.y1 - bb.y0) / 200;
  const margin = { garden: 5, suburb: 5, urban: 6, city: 8, forest: 7, sea: 5, mountains: 6, desert: 6, studio: 0 }[kind] ?? 5;
  const clear = { cx, cz, hx, hz, x0: cx - hx - margin, x1: cx + hx + margin, z0: cz - hz - margin, z1: cz + hz + margin };
  const R = Math.hypot(hx, hz);
  const info = SCENERIES[kind] || SCENERIES.garden;

  // ground
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2), groundMaterial(info.ground));
  const guv = ground.geometry.attributes.uv;
  for (let i = 0; i < guv.count; i++) guv.setXY(i, guv.getX(i) * 900, guv.getY(i) * 900);
  ground.position.set(cx, -0.03, cz);
  ground.receiveShadow = true;
  ground.userData.noPick = true;
  group.add(ground);

  // near props
  switch (kind) {
    case 'garden':
      trees(group, scatter(rng, 24, clear, R + 6, R + 45), 'broad');
      trees(group, scatter(rng, 30, clear, R + 4, R + 14, 0.7, 1.2), 'bush');
      break;
    case 'suburb':
      suburbHouses(group, rng, clear);
      trees(group, scatter(rng, 40, clear, R + 6, 90), 'broad');
      trees(group, scatter(rng, 20, clear, R + 3, R + 9, 0.6, 1), 'bush');
      break;
    case 'urban':
      buildingsOnGrid(group, rng, clear, { block: Math.max(26, 2 * Math.max(hx, hz) + 14), street: 12, rings: 3, hMin: 12, hMax: 24, styles: ['brick', 'render', 'concrete'], fill: 0.9 });
      trees(group, scatter(rng, 40, clear, R + 8, 70, 0.6, 1), 'broad');
      break;
    case 'city':
      buildingsOnGrid(group, rng, clear, { block: Math.max(30, 2 * Math.max(hx, hz) + 18), street: 14, rings: 4, hMin: 25, hMax: 110, styles: ['glass', 'concrete', 'glass'], fill: 0.95 });
      break;
    case 'forest':
      trees(group, scatter(rng, 260, clear, R + 7, 150, 0.8, 1.6), 'pine');
      trees(group, scatter(rng, 160, clear, R + 7, 140, 0.8, 1.5), 'broad');
      break;
    case 'mountains':
      trees(group, scatter(rng, 90, clear, R + 10, 150, 0.8, 1.7), 'pine');
      break;
    case 'desert':
      trees(group, scatter(rng, 26, clear, R + 8, 90, 0.7, 1.4), 'cactus');
      break;
    case 'sea': {
      trees(group, scatter(rng, 14, { ...clear, z0: clear.z0 - 50 }, R + 6, R + 30, 0.9, 1.3).filter((t) => t.z > cz - hz - 6), 'palm');
      // open water to the north (−z), starting a short beach walk from the house
      const shore = cz - hz - 18;
      const water = new THREE.Mesh(new THREE.PlaneGeometry(900, 460).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#2d6f93', roughness: 0.06, metalness: 0.25 }));
      water.position.set(cx, -0.01, shore - 230);
      water.userData.noPick = true;
      water.userData.water = true;
      group.add(water);
      break;
    }
  }

  // distant painted panorama
  let pano = null;
  if (kind !== 'studio') {
    const dayTex = drawPanorama(kind, false), nightTex = drawPanorama(kind, true);
    const mat = new THREE.MeshBasicMaterial({ map: dayTex, transparent: true, depthWrite: false, side: THREE.BackSide, fog: true });
    pano = new THREE.Mesh(new THREE.CylinderGeometry(PANO_R, PANO_R, PANO_H, 96, 1, true), mat);
    pano.position.set(cx, PANO_H / 2 - 6, cz);
    pano.userData = { noPick: true, dayTex, nightTex };
    pano.renderOrder = -1;
    group.add(pano);
  }

  /** Adapt to lighting: tint the panorama, light windows at night. */
  function update(scenario) {
    const night = scenario === 'night';
    if (pano) {
      pano.material.map = night ? pano.userData.nightTex : pano.userData.dayTex;
      const tint = { day: '#ffffff', golden: '#f2c7a4', overcast: '#c5cbd2', night: '#9aa3b8' }[scenario] || '#ffffff';
      pano.material.color.set(tint);
      pano.material.needsUpdate = true;
    }
    group.traverse((o) => {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) if (m?.userData?.nightWindows) m.emissiveIntensity = night ? 0.85 : scenario === 'golden' ? 0.25 : 0;
    });
  }

  function dispose() {
    group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (!m || [...groundCache.values()].includes(m)) continue;
        if (m.map && !isShared(m.map)) m.map.dispose();
        m.emissiveMap?.dispose?.();
        m.dispose?.();
      }
    });
    if (pano) { pano.userData.dayTex.dispose(); pano.userData.nightTex.dispose(); }
  }
  return { group, update, dispose, kind };
}

function isShared(tex) {
  for (const v of groundCache.values()) {
    if (v?.map === tex) return true;
    if (v?.road?.map === tex || v?.walk?.map === tex) return true;
  }
  return false;
}

/** Horizon/fog colour per scenario & scenery. */
export function horizonColor(kind, scenario) {
  if (kind === 'studio') return scenario === 'night' ? '#15171b' : '#d9dadc';
  return { day: '#c9d8e6', golden: '#e9b894', overcast: '#bfc6ce', night: '#0a0f1a' }[scenario] || '#c9d8e6';
}
