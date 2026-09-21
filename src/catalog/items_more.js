// Extended furniture & fixtures catalogue. Registered from items.js with its helpers,
// so pieces share the same 2D symbol style and 3D building blocks.
// Dimensions in cm; build() receives metres. Front faces +z.

export function registerMoreItems(H) {
  const { def, rect2, circ2, line2, counter2, fronts, baseUnit, sofaBody, sofaPlan, tableLegs, bed, bedPlan } = H;
  const dashed = (ctx, fn) => { ctx.setLineDash([4, 3]); fn(); ctx.setLineDash([]); };

  // ================================================================ living
  def({
    type: 'ottoman', name: 'Pouf / ottoman', cat: 'Living', w: 55, d: 55, h: 42, slots: ['fabric'],
    build: (b, p) => { b.cyl('fabric', p.w / 2 - 0.02, p.w / 2, p.h - 0.04, 0, 0, 0, { seg: 32 }); b.cyl('fabric', p.w / 2 - 0.05, p.w / 2 - 0.02, 0.04, 0, p.h - 0.04, 0, { seg: 32 }); },
    plan: (ctx, w) => circ2(ctx, 0, 0, w / 2),
  });
  def({
    type: 'accent_chair', name: 'Wingback chair', cat: 'Living', w: 78, d: 82, h: 105, slots: ['fabric', 'wood'],
    build: (b, p) => {
      for (const x of [-1, 1]) for (const z of [-1, 1]) b.cyl('wood', 0.018, 0.013, 0.14, x * (p.w / 2 - 0.08), 0, z * (p.d / 2 - 0.08));
      b.rbox('fabric', p.w - 0.1, 0.16, p.d - 0.12, 0.03, 0, 0.14, 0.03);
      b.rbox('fabric', p.w - 0.16, 0.12, p.d - 0.24, 0.05, 0, 0.3, 0.07);
      b.rbox('fabric', p.w - 0.08, p.h - 0.14, 0.16, 0.05, 0, 0.14, -p.d / 2 + 0.08, { rx: -0.08 });
      for (const s of [-1, 1]) {
        b.rbox('fabric', 0.1, 0.5, p.d - 0.2, 0.04, s * (p.w / 2 - 0.05), 0.14, 0.02);
        b.rbox('fabric', 0.14, 0.42, 0.24, 0.05, s * (p.w / 2 - 0.07), 0.62, -p.d / 2 + 0.2, { ry: s * 0.3 });
      }
    },
    plan: (ctx, w, d) => sofaPlan(ctx, w, d, 12),
  });
  def({
    type: 'chaise', name: 'Chaise longue', cat: 'Living', w: 70, d: 165, h: 80, slots: ['fabric', 'wood'],
    build: (b, p) => {
      for (const z of [-1, 1]) for (const x of [-1, 1]) b.cyl('wood', 0.018, 0.014, 0.12, x * (p.w / 2 - 0.06), 0, z * (p.d / 2 - 0.08));
      b.rbox('fabric', p.w, 0.26, p.d, 0.04, 0, 0.12, 0);
      b.rbox('fabric', p.w, p.h - 0.12, 0.2, 0.06, 0, 0.12, -p.d / 2 + 0.1, { rx: -0.25 });
      b.rbox('accent', 0.45, 0.3, 0.12, 0.05, 0, 0.4, -p.d / 2 + 0.3, { rx: -0.3 });
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); rect2(ctx, -w / 2, -d / 2, w, 24); },
  });
  def({
    type: 'bean_bag', name: 'Bean bag', cat: 'Living', w: 80, d: 80, h: 70, slots: ['fabric'],
    build: (b, p) => { b.sphere('fabric', p.w / 2, 0, p.h * 0.42, 0, { sy: 0.85 }); },
    plan: (ctx, w) => circ2(ctx, 0, 0, w / 2),
  });
  def({
    type: 'console_table', name: 'Console table', cat: 'Living', w: 120, d: 35, h: 80, slots: ['wood', 'metal'],
    build: (b, p) => {
      b.box('wood', p.w, 0.03, p.d, 0, p.h - 0.03, 0);
      b.box('wood', p.w - 0.1, 0.02, p.d - 0.06, 0, 0.18, 0);
      for (const x of [-1, 1]) for (const z of [-1, 1]) b.box('metal', 0.025, p.h - 0.03, 0.025, x * (p.w / 2 - 0.04), 0, z * (p.d / 2 - 0.04));
    },
    plan: (ctx, w, d) => rect2(ctx, -w / 2, -d / 2, w, d),
  });
  def({
    type: 'media_wall', name: 'Media wall unit', cat: 'Living', w: 280, d: 45, h: 220, slots: ['wood', 'cabinet', 'screen', 'accent'],
    build: (b, p) => {
      const side = 0.6;
      b.box('cabinet', p.w, 0.45, p.d, 0, 0.05, 0);
      for (let i = 0; i < 4; i++) b.box('cabinet', p.w / 4 - 0.008, 0.43, 0.015, -p.w / 2 + p.w / 8 + (i * p.w) / 4, 0.06, p.d / 2 + 0.008);
      for (const s of [-1, 1]) {
        const x = s * (p.w / 2 - side / 2);
        b.box('wood', side, p.h - 0.5, 0.03, x, 0.5, -p.d / 2 + 0.03);
        b.box('wood', 0.02, p.h - 0.5, p.d * 0.8, x - side / 2 + 0.01, 0.5, -p.d * 0.1);
        b.box('wood', 0.02, p.h - 0.5, p.d * 0.8, x + side / 2 - 0.01, 0.5, -p.d * 0.1);
        for (let k = 1; k <= 3; k++) b.box('wood', side, 0.02, p.d * 0.8, x, 0.5 + (k * (p.h - 0.5)) / 4, -p.d * 0.1);
        for (let k = 0; k < 3; k++) b.box(k % 2 ? 'accent' : 'fabric', 0.12, 0.22, 0.2, x - 0.15 + k * 0.14, 0.52 + (k * (p.h - 0.5)) / 4, -0.05);
      }
      b.box('wood', p.w - 2 * side, 0.03, p.d * 0.8, 0, p.h - 0.03, -p.d * 0.1);
      const tw = Math.min(1.65, p.w - 2 * side - 0.2);
      b.box('screen', tw, tw * 0.5625, 0.03, 0, 0.62, -p.d / 2 + 0.06);
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); line2(ctx, -w / 2 + 60, -d / 2, -w / 2 + 60, d / 2); line2(ctx, w / 2 - 60, -d / 2, w / 2 - 60, d / 2); },
  });
  def({
    type: 'fireplace', name: 'Fireplace (mantel)', cat: 'Living', w: 150, d: 35, h: 115, slots: ['cabinet', 'metal', 'bulb'],
    build: (b, p) => {
      b.box('cabinet', p.w, p.h - 0.05, p.d - 0.05, 0, 0, -0.025);
      b.box('cabinet', p.w + 0.1, 0.05, p.d + 0.02, 0, p.h - 0.05, 0);
      b.box('screen', p.w * 0.55, p.h * 0.5, 0.02, 0, 0.12, p.d / 2 - 0.035);
      b.box('metal', p.w * 0.55 + 0.04, 0.03, 0.05, 0, 0.1, p.d / 2 - 0.02);
      b.box('bulb', p.w * 0.4, 0.06, 0.05, 0, 0.15, p.d / 2 - 0.06, { cast: false });
    },
    light: { y: 0.3, power: 0.25 },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); ctx.save(); ctx.fillStyle = '#333'; rect2(ctx, -w * 0.27, 0, w * 0.55, d / 2); ctx.restore(); },
  });
  def({
    type: 'floating_shelves', name: 'Floating shelves (×3)', cat: 'Living', w: 90, d: 22, h: 90, elev: 110, slots: ['wood', 'accent', 'plant'],
    build: (b, p) => {
      for (let i = 0; i < 3; i++) {
        const y = (i * (p.h - 0.03)) / 2;
        b.box('wood', p.w, 0.03, p.d, 0, y, 0);
        if (i < 2) {
          b.box('accent', 0.03, 0.2, p.d * 0.7, -p.w / 2 + 0.1, y + 0.03, 0);
          b.box('fabric', 0.03, 0.22, p.d * 0.7, -p.w / 2 + 0.135, y + 0.03, 0);
          b.cyl('ceramic', 0.05, 0.04, 0.16, p.w / 2 - 0.15, y + 0.03, 0);
        }
      }
    },
    plan: (ctx, w, d) => dashed(ctx, () => rect2(ctx, -w / 2, -d / 2, w, d)),
  });
  def({
    type: 'room_divider', name: 'Slatted room divider', cat: 'Living', w: 150, d: 30, h: 200, slots: ['wood'],
    build: (b, p) => {
      const n = Math.max(4, Math.round(p.w / 0.08));
      for (let i = 0; i < n; i++) b.box('wood', 0.035, p.h, 0.05, -p.w / 2 + 0.02 + (i * (p.w - 0.04)) / (n - 1), 0, 0);
      b.box('wood', p.w, 0.03, p.d, 0, 0, 0);
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); for (let x = -w / 2 + 8; x < w / 2; x += 8) line2(ctx, x, -3, x, 3); },
  });
  def({
    type: 'piano', name: 'Upright piano', cat: 'Living', w: 150, d: 60, h: 125, slots: ['wood', 'ceramic', 'screen'],
    build: (b, p) => {
      b.box('screen', p.w, p.h, 0.3, 0, 0, -p.d / 2 + 0.15);
      b.box('screen', p.w, 0.06, p.d - 0.2, 0, 0.7, 0.05);
      b.box('ceramic', p.w - 0.1, 0.02, 0.15, 0, 0.74, 0.02);
      for (let i = 0; i < 24; i++) b.box('screen', 0.012, 0.012, 0.09, -p.w / 2 + 0.1 + i * ((p.w - 0.2) / 24), 0.76, 0.0);
      for (const s of [-1, 1]) b.box('screen', 0.05, 0.7, 0.05, s * (p.w / 2 - 0.05), 0, p.d / 2 - 0.08);
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d * 0.5); rect2(ctx, -w / 2, 0, w, d * 0.35); },
  });

  // ================================================================ decor
  def({
    type: 'tall_plant', name: 'Fiddle-leaf fig', cat: 'Decor', w: 60, d: 60, h: 190, slots: ['plant', 'pot'],
    build: (b, p) => {
      b.cyl('pot', 0.2, 0.16, 0.38, 0, 0, 0);
      b.cyl('soil', 0.19, 0.19, 0.01, 0, 0.36, 0);
      b.cyl('wood', 0.018, 0.025, p.h * 0.7, 0, 0.36, 0);
      for (let i = 0; i < 22; i++) {
        const a = i * 2.4, y = 0.36 + p.h * (0.3 + (i / 22) * 0.62), r = 0.12 + (i % 3) * 0.06;
        b.sphere('plant', 0.11, Math.cos(a) * r, y, Math.sin(a) * r, { sx: 1, sy: 1.2, sz: 0.25, ry: -a });
      }
    },
    plan: (ctx, w) => { circ2(ctx, 0, 0, w / 2); for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; line2(ctx, 0, 0, Math.cos(a) * w * 0.45, Math.sin(a) * w * 0.45); } },
  });
  def({
    type: 'snake_plant', name: 'Snake plant', cat: 'Decor', w: 35, d: 35, h: 80, slots: ['plant', 'pot'],
    build: (b, p) => {
      b.cyl('pot', 0.14, 0.12, 0.26, 0, 0, 0);
      for (let i = 0; i < 9; i++) {
        const a = i * 0.7, r = 0.02 + (i % 3) * 0.035, hh = (p.h - 0.26) * (0.6 + ((i * 37) % 10) / 25);
        b.box('plant', 0.05, hh, 0.008, Math.cos(a) * r, 0.24, Math.sin(a) * r, { ry: a, rz: (i % 2 ? 1 : -1) * 0.08 });
      }
    },
    plan: (ctx, w) => circ2(ctx, 0, 0, w / 2),
  });
  def({
    type: 'hanging_plant', name: 'Hanging plant', cat: 'Decor', w: 40, d: 40, h: 90, elev: -1, slots: ['plant', 'pot', 'metal'],
    build: (b, p) => {
      b.cyl('metal', 0.003, 0.003, p.h - 0.35, 0, -(p.h - 0.35), 0, { cast: false });
      b.sphere('pot', 0.13, 0, -p.h + 0.3, 0, { thetaLen: Math.PI, sy: 0.8 });
      b.sphere('plant', 0.18, 0, -p.h + 0.36, 0, { sy: 0.6 });
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; b.box('plant', 0.03, 0.45, 0.03, Math.cos(a) * 0.14, -p.h + 0.02, Math.sin(a) * 0.14); }
    },
    plan: (ctx, w) => dashed(ctx, () => circ2(ctx, 0, 0, w / 2)),
  });
  def({
    type: 'vase_set', name: 'Vases (set)', cat: 'Decor', w: 40, d: 20, h: 45, elev: 0, slots: ['ceramic', 'pot'],
    build: (b) => {
      b.lathe('ceramic', [[0.001, 0], [0.06, 0], [0.08, 0.12], [0.04, 0.3], [0.05, 0.36], [0.001, 0.36]], -0.1, 0, 0);
      b.lathe('pot', [[0.001, 0], [0.07, 0], [0.09, 0.08], [0.05, 0.2], [0.001, 0.2]], 0.08, 0, 0);
    },
    plan: (ctx) => { circ2(ctx, -10, 0, 8); circ2(ctx, 8, 0, 9); },
  });
  def({
    type: 'floor_mirror', name: 'Floor mirror', cat: 'Decor', w: 60, d: 12, h: 170, slots: ['mirror', 'wood'],
    build: (b, p) => { b.box('wood', p.w, p.h, 0.03, 0, 0, 0, { rx: -0.1 }); b.box('mirror', p.w - 0.06, p.h - 0.06, 0.005, 0, 0.03, 0.02, { rx: -0.1 }); },
    plan: (ctx, w, d) => rect2(ctx, -w / 2, -d / 2, w, d),
  });
  def({
    type: 'wall_clock', name: 'Wall clock', cat: 'Decor', w: 40, d: 4, h: 40, elev: 170, slots: ['wood', 'ceramic'],
    build: (b, p) => {
      const c = b.cyl('wood', p.w / 2, p.w / 2, 0.03, 0, 0, 0, { rx: Math.PI / 2, seg: 40 }); c.position.y = p.h / 2;
      const f = b.cyl('ceramic', p.w / 2 - 0.02, p.w / 2 - 0.02, 0.005, 0, 0, 0.017, { rx: Math.PI / 2, seg: 40 }); f.position.y = p.h / 2;
      b.box('screen', 0.008, p.h * 0.32, 0.004, 0, p.h / 2, 0.022);
      b.box('screen', p.w * 0.25, 0.008, 0.004, p.w * 0.1, p.h / 2, 0.023);
    },
    plan: (ctx, w, d) => rect2(ctx, -w / 2, -d / 2, w, d),
  });
  def({
    type: 'gallery_wall', name: 'Picture frames (gallery)', cat: 'Decor', w: 140, d: 3, h: 90, elev: 120, slots: ['art', 'wood'],
    build: (b, p) => {
      const frames = [[-0.45, 0.45, 0.4, 0.5], [0.05, 0.55, 0.5, 0.35], [0.05, 0.12, 0.35, 0.35], [0.5, 0.3, 0.3, 0.45], [-0.45, 0.0, 0.3, 0.3]];
      for (const [x, y, w, hh] of frames) {
        b.box('wood', w * (p.w / 1.4), hh * (p.h / 0.9), p.d, x * (p.w / 1.4), y * (p.h / 0.9), 0);
        b.plane('art', w * (p.w / 1.4) - 0.05, hh * (p.h / 0.9) - 0.05, x * (p.w / 1.4), y * (p.h / 0.9) + (hh * (p.h / 0.9)) / 2, p.d / 2 + 0.001, { cast: false });
      }
    },
    plan: (ctx, w, d) => rect2(ctx, -w / 2, -d / 2, w, d),
  });

  // ================================================================ lighting
  def({
    type: 'chandelier', name: 'Chandelier', cat: 'Lighting', w: 70, d: 70, h: 80, elev: -1, slots: ['metal', 'lampshade'],
    light: { y: -0.6, power: 1.2 },
    build: (b, p) => {
      b.cyl('metal', 0.006, 0.006, p.h - 0.35, 0, -(p.h - 0.35), 0, { cast: false });
      b.cyl('metal', 0.06, 0.06, 0.03, 0, -0.03, 0, { cast: false });
      b.torus('metal', p.w / 2 - 0.05, 0.01, 0, -p.h + 0.25, 0, { rx: Math.PI / 2, cast: false });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2, r = p.w / 2 - 0.05;
        b.cyl('lampshade', 0.035, 0.06, 0.12, Math.cos(a) * r, -p.h + 0.26, Math.sin(a) * r, { cast: false, open: true });
        b.box('metal', 0.008, 0.008, r, (Math.cos(a) * r) / 2, -p.h + 0.3, (Math.sin(a) * r) / 2, { ry: -a + Math.PI / 2, cast: false });
      }
    },
    plan: (ctx, w) => { circ2(ctx, 0, 0, w / 2); for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; circ2(ctx, Math.cos(a) * w * 0.4, Math.sin(a) * w * 0.4, 4); } },
  });
  def({
    type: 'downlight', name: 'Recessed downlight', cat: 'Lighting', w: 10, d: 10, h: 2, elev: -1, slots: ['metal', 'bulb'],
    light: { y: -0.05, power: 0.35 },
    build: (b, p) => { b.cyl('metal', p.w / 2 + 0.01, p.w / 2 + 0.01, 0.006, 0, -0.006, 0, { cast: false }); b.cyl('bulb', p.w / 2 - 0.01, p.w / 2 - 0.01, 0.004, 0, -0.009, 0, { cast: false }); },
    plan: (ctx, w) => { circ2(ctx, 0, 0, w / 2 + 2); line2(ctx, -w, 0, w, 0); line2(ctx, 0, -w, 0, w); },
  });
  def({
    type: 'track_light', name: 'Track spotlights', cat: 'Lighting', w: 150, d: 8, h: 20, elev: -1, slots: ['metal', 'bulb'],
    light: { y: -0.18, power: 0.7 },
    build: (b, p) => {
      b.box('metal', p.w, 0.03, 0.04, 0, -0.03, 0, { cast: false });
      for (let i = 0; i < 4; i++) {
        const x = -p.w / 2 + 0.15 + (i * (p.w - 0.3)) / 3;
        b.cyl('metal', 0.035, 0.035, 0.12, x, -0.17, 0, { rx: 0.4, cast: false });
      }
    },
    plan: (ctx, w, d) => { dashed(ctx, () => rect2(ctx, -w / 2, -d / 2, w, d)); for (let i = 0; i < 4; i++) circ2(ctx, -w / 2 + 15 + (i * (w - 30)) / 3, 0, 4); },
  });
  def({
    type: 'ceiling_fan', name: 'Ceiling fan with light', cat: 'Lighting', w: 130, d: 130, h: 40, elev: -1, slots: ['metal', 'wood', 'lampshade'],
    light: { y: -0.38, power: 0.8 },
    build: (b, p) => {
      b.cyl('metal', 0.015, 0.015, 0.22, 0, -0.22, 0, { cast: false });
      b.cyl('metal', 0.1, 0.09, 0.1, 0, -0.32, 0, { cast: false });
      b.sphere('lampshade', 0.08, 0, -0.36, 0, { sy: 0.6, cast: false });
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        b.box('wood', 0.13, 0.008, p.w / 2 - 0.1, Math.cos(a) * (p.w / 4), -0.29, Math.sin(a) * (p.w / 4), { ry: -a + Math.PI / 2, cast: false });
      }
    },
    plan: (ctx, w) => { circ2(ctx, 0, 0, 10); for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; ctx.save(); ctx.rotate(a); rect2(ctx, 10, -6, w / 2 - 10, 12); ctx.restore(); } },
  });
  def({
    type: 'arc_lamp', name: 'Arc floor lamp', cat: 'Lighting', w: 40, d: 170, h: 200, slots: ['metal', 'lampshade', 'ceramic'],
    light: { y: 1.7, power: 0.55 },
    build: (b, p) => {
      b.box('ceramic', 0.3, 0.08, 0.3, 0, 0, -p.d / 2 + 0.15);
      b.torus('metal', (p.d - 0.3) / 2, 0.012, 0, 0.08, -p.d / 2 + 0.15 + (p.d - 0.3) / 2, { arc: Math.PI, ry: Math.PI / 2, cast: false }).scale.set(1, (p.h - 0.1) / ((p.d - 0.3) / 2), 1);
      b.sphere('lampshade', 0.2, 0, p.h - 0.4, p.d / 2 - 0.2, { thetaLen: Math.PI / 2, cast: false }).rotation.x = Math.PI;
    },
    plan: (ctx, w, d) => { rect2(ctx, -15, -d / 2, 30, 30); dashed(ctx, () => line2(ctx, 0, -d / 2 + 15, 0, d / 2 - 20)); circ2(ctx, 0, d / 2 - 20, 20); },
  });
  def({
    type: 'pendant_linear', name: 'Linear pendant (over table)', cat: 'Lighting', w: 120, d: 12, h: 90, elev: -1, slots: ['metal', 'bulb'],
    light: { y: -0.85, power: 1 },
    build: (b, p) => {
      for (const s of [-1, 1]) b.cyl('metal', 0.003, 0.003, p.h - 0.05, s * (p.w / 2 - 0.1), -(p.h - 0.05), 0, { cast: false });
      b.box('metal', p.w, 0.05, p.d, 0, -p.h, 0, { cast: false });
      b.box('bulb', p.w - 0.04, 0.005, p.d - 0.03, 0, -p.h - 0.002, 0, { cast: false });
    },
    plan: (ctx, w, d) => dashed(ctx, () => rect2(ctx, -w / 2, -d / 2, w, d)),
  });

  // ================================================================ kitchen
  def({
    type: 'range_cooker', name: 'Range cooker 90 cm', cat: 'Kitchen', w: 90, d: 60, h: 92, slots: ['appliance', 'metal'],
    build: (b, p) => {
      b.rbox('appliance', p.w, p.h - 0.04, p.d - 0.02, 0.01, 0, 0, -0.01);
      b.box('screen', p.w - 0.02, 0.03, p.d, 0, p.h - 0.04, 0);
      for (const [x, z] of [[-0.25, -0.12], [0, -0.12], [0.25, -0.12], [-0.25, 0.12], [0.25, 0.12]]) b.cyl('metal', 0.07, 0.07, 0.015, x * (p.w / 0.9), p.h - 0.01, z, { cast: false });
      b.box('screen', p.w * 0.55, 0.4, 0.01, -p.w * 0.18, 0.18, p.d / 2 - 0.005);
      b.box('screen', p.w * 0.28, 0.4, 0.01, p.w * 0.3, 0.18, p.d / 2 - 0.005);
      b.box('metal', p.w - 0.1, 0.015, 0.03, 0, 0.63, p.d / 2 + 0.01);
      for (let i = 0; i < 6; i++) b.cyl('metal', 0.018, 0.018, 0.02, -p.w / 2 + 0.1 + i * ((p.w - 0.2) / 5), 0.76, p.d / 2 + 0.005, { rx: Math.PI / 2 });
    },
    plan: (ctx, w, d) => { counter2(ctx, w, d); for (const [x, y] of [[-0.28, -0.2], [0, -0.2], [0.28, -0.2], [-0.28, 0.2], [0.28, 0.2]]) circ2(ctx, x * w, y * d, 9); },
  });
  def({
    type: 'fridge_side', name: 'Side-by-side fridge', cat: 'Kitchen', w: 91, d: 72, h: 178, slots: ['appliance', 'metal'],
    build: (b, p) => {
      b.rbox('appliance', p.w, p.h, p.d, 0.015);
      b.box('screen', 0.004, p.h - 0.02, 0.003, 0, 0.01, p.d / 2 + 0.001, { cast: false });
      for (const s of [-1, 1]) b.box('metal', 0.02, 0.7, 0.03, s * 0.05, 0.6, p.d / 2 + 0.03);
      b.box('screen', 0.18, 0.25, 0.005, -0.2, 1.05, p.d / 2 + 0.002);
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); line2(ctx, 0, -d / 2, 0, d / 2); },
  });
  def({
    type: 'glass_wall_cabinet', name: 'Glass wall cabinet', cat: 'Kitchen', w: 80, d: 35, h: 70, elev: 145, slots: ['cabinet', 'glass', 'metal'],
    build: (b, p) => {
      b.box('cabinet', p.w, p.h, p.d - 0.02, 0, 0, -0.01);
      const n = p.w > 0.65 ? 2 : 1, fw = p.w / n;
      for (let i = 0; i < n; i++) {
        const x = -p.w / 2 + fw / 2 + i * fw;
        b.box('cabinet', fw - 0.006, 0.05, 0.02, x, 0.003, p.d / 2);
        b.box('cabinet', fw - 0.006, 0.05, 0.02, x, p.h - 0.053, p.d / 2);
        b.box('cabinet', 0.05, p.h - 0.1, 0.02, x - fw / 2 + 0.028, 0.05, p.d / 2);
        b.box('cabinet', 0.05, p.h - 0.1, 0.02, x + fw / 2 - 0.028, 0.05, p.d / 2);
        b.box('glass', fw - 0.1, p.h - 0.1, 0.006, x, 0.05, p.d / 2, { cast: false });
      }
      b.box('cabinet', p.w - 0.04, 0.015, p.d - 0.06, 0, p.h / 2, -0.01);
      b.cyl('ceramic', 0.05, 0.05, 0.1, -p.w / 4, p.h / 2 + 0.015, -0.02);
      b.cyl('ceramic', 0.05, 0.05, 0.1, p.w / 4, p.h / 2 + 0.015, -0.02);
    },
    plan: (ctx, w, d) => dashed(ctx, () => rect2(ctx, -w / 2, -d / 2, w, d)),
  });
  def({
    type: 'corner_cabinet', name: 'Corner base cabinet', cat: 'Kitchen', w: 90, d: 90, h: 90, slots: ['cabinet', 'countertop', 'metal'],
    build: (b, p) => {
      const arm = 0.6;
      b.box('cabinet', p.w, 0.1, arm - 0.08, 0, 0, -p.d / 2 + arm / 2 - 0.03);
      b.box('cabinet', arm - 0.08, 0.1, p.d - arm, -p.w / 2 + arm / 2 - 0.03, 0, arm / 2);
      b.box('cabinet', p.w, p.h - 0.14, arm - 0.02, 0, 0.1, -p.d / 2 + arm / 2 - 0.01);
      b.box('cabinet', arm - 0.02, p.h - 0.14, p.d - arm, -p.w / 2 + arm / 2 - 0.01, 0.1, arm / 2);
      b.box('cabinet', p.w - arm, p.h - 0.16, 0.018, arm / 2, 0.105, -p.d / 2 + arm - 0.01);
      b.box('cabinet', 0.018, p.h - 0.16, p.d - arm, -p.w / 2 + arm - 0.01, 0.105, arm / 2);
      b.box('countertop', p.w, 0.04, arm + 0.02, 0, p.h - 0.04, -p.d / 2 + arm / 2 + 0.01);
      b.box('countertop', arm + 0.02, 0.04, p.d - arm - 0.02, -p.w / 2 + arm / 2 + 0.01, p.h - 0.04, arm / 2 + 0.01);
    },
    plan: (ctx, w, d) => { ctx.beginPath(); ctx.moveTo(-w / 2, -d / 2); ctx.lineTo(w / 2, -d / 2); ctx.lineTo(w / 2, -d / 2 + 60); ctx.lineTo(-w / 2 + 60, -d / 2 + 60); ctx.lineTo(-w / 2 + 60, d / 2); ctx.lineTo(-w / 2, d / 2); ctx.closePath(); ctx.fill(); ctx.stroke(); },
  });
  def({
    type: 'breakfast_bar', name: 'Breakfast bar / peninsula', cat: 'Kitchen', w: 160, d: 60, h: 105, slots: ['cabinet', 'countertop', 'metal'],
    build: (b, p) => {
      b.box('cabinet', p.w - 0.1, p.h - 0.05, 0.3, 0, 0, -p.d / 2 + 0.15);
      b.box('countertop', p.w, 0.04, p.d, 0, p.h - 0.04, 0);
      b.box('metal', 0.05, p.h - 0.04, 0.05, p.w / 2 - 0.05, 0, p.d / 2 - 0.06);
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); dashed(ctx, () => line2(ctx, -w / 2, -d / 2 + 30, w / 2, -d / 2 + 30)); },
  });
  def({
    type: 'bar_table', name: 'High bar table', cat: 'Dining', w: 70, d: 70, h: 105, slots: ['wood', 'metal'],
    build: (b, p) => { b.cyl('wood', p.w / 2, p.w / 2, 0.03, 0, p.h - 0.03, 0, { seg: 40 }); b.cyl('metal', 0.03, 0.03, p.h - 0.03, 0, 0, 0); b.cyl('metal', 0.25, 0.27, 0.03, 0, 0, 0); },
    plan: (ctx, w) => circ2(ctx, 0, 0, w / 2),
  });

  // ================================================================ dining
  def({
    type: 'dining_chair_up', name: 'Upholstered dining chair', cat: 'Dining', w: 50, d: 56, h: 88, slots: ['fabric', 'wood'],
    build: (b, p) => {
      for (const x of [-1, 1]) for (const z of [-1, 1]) b.cyl('wood', 0.018, 0.013, 0.45, x * (p.w / 2 - 0.04), 0, z * (p.d / 2 - 0.05));
      b.rbox('fabric', p.w, 0.09, p.d, 0.03, 0, 0.42, 0);
      b.rbox('fabric', p.w - 0.02, p.h - 0.5, 0.08, 0.035, 0, 0.5, -p.d / 2 + 0.05, { rx: -0.12 });
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); rect2(ctx, -w / 2, -d / 2, w, 9); },
  });
  def({
    type: 'banquette', name: 'Banquette bench', cat: 'Dining', w: 160, d: 55, h: 90, slots: ['fabric', 'wood', 'accent'],
    build: (b, p) => {
      b.box('wood', p.w, 0.4, p.d - 0.02, 0, 0, 0);
      b.rbox('fabric', p.w, 0.08, p.d - 0.04, 0.03, 0, 0.4, 0.01);
      b.rbox('fabric', p.w, p.h - 0.48, 0.1, 0.04, 0, 0.48, -p.d / 2 + 0.06, { rx: -0.1 });
      b.rbox('accent', 0.4, 0.35, 0.12, 0.05, -p.w / 4, 0.48, -p.d / 2 + 0.15, { rx: -0.2 });
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); rect2(ctx, -w / 2, -d / 2, w, 10); },
  });
  def({
    type: 'hutch', name: 'Dining hutch / display cabinet', cat: 'Dining', w: 120, d: 45, h: 200, slots: ['cabinet', 'wood', 'glass', 'ceramic'],
    build: (b, p) => {
      b.box('cabinet', p.w, 0.85, p.d, 0, 0, 0);
      fronts(b, p.w, 0.8, p.d, 0.03, 3);
      b.box('wood', p.w + 0.02, 0.03, p.d + 0.02, 0, 0.85, 0);
      b.box('cabinet', p.w, p.h - 0.88, 0.3, 0, 0.88, -p.d / 2 + 0.15);
      for (let k = 1; k < 3; k++) b.box('cabinet', p.w - 0.04, 0.02, 0.28, 0, 0.88 + (k * (p.h - 0.88)) / 3, -p.d / 2 + 0.15);
      for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) b.cyl('ceramic', 0.08, 0.08, 0.015, -0.35 + i * 0.35, 0.9 + (k * (p.h - 0.88)) / 3, -p.d / 2 + 0.15, { rx: -1.2 });
      b.box('glass', p.w - 0.04, p.h - 0.92, 0.005, 0, 0.9, -p.d / 2 + 0.3, { cast: false });
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); line2(ctx, -w / 2, -d / 2 + 30, w / 2, -d / 2 + 30); },
  });

  // ================================================================ bedroom
  def({
    type: 'bunk_bed', name: 'Bunk bed', cat: 'Bedroom', w: 100, d: 205, h: 160, slots: ['wood', 'bedding', 'accent'],
    build: (b, p) => {
      for (const x of [-1, 1]) for (const z of [-1, 1]) b.box('wood', 0.06, p.h, 0.06, x * (p.w / 2 - 0.03), 0, z * (p.d / 2 - 0.03));
      for (const y of [0.25, 1.15]) {
        b.box('wood', p.w, 0.12, p.d, 0, y, 0);
        b.rbox('bedding', p.w - 0.08, 0.15, p.d - 0.1, 0.04, 0, y + 0.12, 0);
        b.rbox('accent', p.w - 0.06, 0.06, p.d * 0.55, 0.03, 0, y + 0.26, p.d * 0.18);
        b.rbox('bedding', p.w - 0.3, 0.1, 0.32, 0.04, 0, y + 0.27, -p.d / 2 + 0.25);
      }
      b.box('wood', 0.04, 0.2, p.d * 0.7, p.w / 2 - 0.02, 1.42, 0.05);
      for (let i = 0; i < 5; i++) b.box('wood', 0.03, 0.03, 0.4, p.w / 2 + 0.01, 0.35 + i * 0.22, p.d / 2 - 0.3);
    },
    plan: (ctx, w, d) => { bedPlan(ctx, w, d); line2(ctx, w / 2, d / 2 - 50, w / 2, d / 2 - 10); },
  });
  def({
    type: 'crib', name: 'Baby cot', cat: 'Bedroom', w: 66, d: 126, h: 90, slots: ['wood', 'bedding'],
    build: (b, p) => {
      for (const x of [-1, 1]) for (const z of [-1, 1]) b.box('wood', 0.045, p.h, 0.045, x * (p.w / 2 - 0.02), 0, z * (p.d / 2 - 0.02));
      b.box('wood', p.w, 0.04, p.d, 0, 0.3, 0);
      b.rbox('bedding', p.w - 0.06, 0.1, p.d - 0.06, 0.03, 0, 0.34, 0);
      for (const z of [-1, 1]) b.box('wood', p.w, 0.04, 0.03, 0, p.h - 0.04, z * (p.d / 2 - 0.02));
      for (const x of [-1, 1]) {
        b.box('wood', 0.03, 0.04, p.d, x * (p.w / 2 - 0.02), p.h - 0.04, 0);
        for (let i = 1; i < 11; i++) b.box('wood', 0.02, p.h - 0.36, 0.02, x * (p.w / 2 - 0.02), 0.32, -p.d / 2 + (i * p.d) / 11);
      }
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); dashed(ctx, () => rect2(ctx, -w / 2 + 4, -d / 2 + 4, w - 8, d - 8)); },
  });
  def({
    type: 'bed_bench', name: 'End-of-bed bench', cat: 'Bedroom', w: 130, d: 42, h: 45, slots: ['fabric', 'wood'],
    build: (b, p) => { for (const x of [-1, 1]) for (const z of [-1, 1]) b.cyl('wood', 0.02, 0.015, 0.3, x * (p.w / 2 - 0.06), 0, z * (p.d / 2 - 0.06)); b.rbox('fabric', p.w, p.h - 0.3, p.d, 0.04, 0, 0.3, 0); },
    plan: (ctx, w, d) => rect2(ctx, -w / 2, -d / 2, w, d),
  });
  def({
    type: 'headboard_panel', name: 'Upholstered headboard wall', cat: 'Bedroom', w: 220, d: 8, h: 130, elev: 20, slots: ['fabric'],
    build: (b, p) => { const n = Math.max(3, Math.round(p.w / 0.3)); for (let i = 0; i < n; i++) b.rbox('fabric', p.w / n - 0.01, p.h, p.d, 0.03, -p.w / 2 + p.w / n / 2 + (i * p.w) / n, 0, 0); },
    plan: (ctx, w, d) => rect2(ctx, -w / 2, -d / 2, w, d),
  });
  def({
    type: 'wardrobe_sliding', name: 'Sliding-door wardrobe', cat: 'Bedroom', w: 240, d: 62, h: 240, slots: ['cabinet', 'mirror', 'metal'],
    build: (b, p) => {
      b.box('cabinet', p.w, p.h, p.d - 0.04, 0, 0, -0.02);
      const n = p.w > 1.9 ? 3 : 2, pw = p.w / n + 0.02;
      for (let i = 0; i < n; i++) {
        const x = -p.w / 2 + pw / 2 + i * (p.w - pw) / (n - 1), z = p.d / 2 - (i % 2 ? 0.02 : 0.045);
        b.box(i === 1 ? 'mirror' : 'cabinet', pw, p.h - 0.06, 0.02, x, 0.03, z);
      }
      b.box('metal', p.w, 0.03, 0.06, 0, p.h - 0.03, p.d / 2 - 0.03);
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); line2(ctx, -w / 2, d / 2 - 4, w / 2, d / 2 - 4); line2(ctx, -w / 2, d / 2 - 8, w / 2, d / 2 - 8); },
  });

  // ================================================================ bathroom
  def({
    type: 'double_vanity', name: 'Double vanity', cat: 'Bathroom', w: 140, d: 50, h: 85, slots: ['cabinet', 'countertop', 'ceramic', 'metal'],
    build: (b, p) => {
      b.box('cabinet', p.w, 0.5, p.d - 0.02, 0, 0.3, -0.01);
      fronts(b, p.w, 0.5, p.d - 0.02, 0.3, 2, { drawers: true });
      b.box('countertop', p.w, 0.03, p.d, 0, p.h - 0.05, 0);
      for (const s of [-1, 1]) {
        b.lathe('ceramic', [[0.0, 0], [0.12, 0.0], [0.18, 0.08], [0.19, 0.12], [0.17, 0.12], [0.0, 0.03]], s * p.w / 4, p.h - 0.02, 0.03, { sx: 1.1, sz: 0.85 });
        b.cyl('metal', 0.014, 0.014, 0.22, s * p.w / 4, p.h - 0.02, -p.d / 2 + 0.06);
        b.box('metal', 0.02, 0.02, 0.14, s * p.w / 4, p.h + 0.18, -p.d / 2 + 0.12);
      }
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * w / 4, 3, 20, 15, 0, 0, Math.PI * 2); ctx.stroke(); } },
  });
  def({
    type: 'freestanding_tub', name: 'Freestanding bathtub', cat: 'Bathroom', w: 170, d: 80, h: 60, slots: ['ceramic', 'metal'],
    build: (b, p) => {
      const pts = [[0.0, 0.02], [0.3, 0.0], [0.36, 0.05], [0.4, p.h], [0.37, p.h], [0.32, 0.1], [0.0, 0.1]];
      b.lathe('ceramic', pts, 0, 0, 0, { sx: (p.w / 2) / 0.4, sz: (p.d / 2) / 0.4 });
      b.cyl('metal', 0.015, 0.02, 0.9, p.w / 2 + 0.1, 0, 0);
      b.box('metal', 0.18, 0.02, 0.02, p.w / 2 + 0.02, 0.88, 0);
    },
    plan: (ctx, w, d) => { ctx.beginPath(); ctx.ellipse(0, 0, w / 2, d / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, w / 2 - 8, d / 2 - 8, 0, 0, Math.PI * 2); ctx.stroke(); },
  });
  def({
    type: 'wall_basin', name: 'Wall-hung basin', cat: 'Bathroom', w: 55, d: 42, h: 15, elev: 70, slots: ['ceramic', 'metal'],
    build: (b, p) => {
      b.rbox('ceramic', p.w, p.h, p.d, 0.04);
      b.box('screen', p.w - 0.1, 0.005, p.d - 0.14, 0, p.h - 0.002, 0.03, { cast: false });
      b.cyl('metal', 0.013, 0.013, 0.18, 0, p.h, -p.d / 2 + 0.06);
      b.box('metal', 0.02, 0.02, 0.12, 0, p.h + 0.16, -p.d / 2 + 0.11);
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); ctx.beginPath(); ctx.ellipse(0, 3, w / 2 - 6, d / 2 - 8, 0, 0, Math.PI * 2); ctx.stroke(); },
  });
  def({
    type: 'bidet', name: 'Bidet (wall-hung)', cat: 'Bathroom', w: 37, d: 54, h: 40, slots: ['ceramic', 'metal'],
    build: (b, p) => {
      b.lathe('ceramic', [[0.0, 0], [0.13, 0.0], [0.18, 0.12], [0.19, 0.2], [0.17, 0.2], [0.0, 0.14]], 0, p.h - 0.2, 0.04, { sx: (p.w / 2) / 0.19, sz: 1.35 });
      b.rbox('ceramic', p.w * 0.9, 0.3, 0.16, 0.04, 0, p.h - 0.26, -p.d / 2 + 0.08);
      b.cyl('metal', 0.012, 0.012, 0.1, 0, p.h, -p.d / 2 + 0.12);
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, 14); ctx.beginPath(); ctx.ellipse(0, 6, w / 2, d / 2 - 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); },
  });
  def({
    type: 'mirror_cabinet', name: 'Mirror cabinet', cat: 'Bathroom', w: 80, d: 15, h: 70, elev: 110, slots: ['cabinet', 'mirror', 'bulb'],
    light: { y: 0.72, power: 0.2 },
    build: (b, p) => {
      b.box('cabinet', p.w, p.h, p.d - 0.02, 0, 0, -0.01);
      for (const s of [-1, 1]) b.box('mirror', p.w / 2 - 0.006, p.h - 0.01, 0.018, s * p.w / 4, 0.005, p.d / 2);
      b.box('bulb', p.w - 0.1, 0.012, 0.03, 0, p.h, p.d / 2 - 0.02, { cast: false });
    },
    plan: (ctx, w, d) => dashed(ctx, () => rect2(ctx, -w / 2, -d / 2, w, d)),
  });
  def({
    type: 'laundry_basket', name: 'Laundry basket', cat: 'Bathroom', w: 40, d: 40, h: 55, slots: ['wood'],
    build: (b, p) => { b.cyl('wood', p.w / 2, p.w / 2 - 0.03, p.h, 0, 0, 0, { seg: 24 }); },
    plan: (ctx, w) => circ2(ctx, 0, 0, w / 2),
  });
  def({
    type: 'bath_shelf', name: 'Shower shelf / niche', cat: 'Bathroom', w: 60, d: 12, h: 40, elev: 110, slots: ['ceramic', 'accent'],
    build: (b, p) => {
      b.box('ceramic', p.w, 0.02, p.d, 0, 0, 0);
      b.box('ceramic', p.w, 0.02, p.d, 0, p.h - 0.02, 0);
      b.cyl('accent', 0.03, 0.03, 0.17, -p.w / 4, 0.02, 0);
      b.cyl('fabric', 0.03, 0.03, 0.2, -p.w / 4 + 0.08, 0.02, 0);
    },
    plan: (ctx, w, d) => dashed(ctx, () => rect2(ctx, -w / 2, -d / 2, w, d)),
  });

  // ================================================================ office
  def({
    type: 'l_desk', name: 'L-shaped desk', cat: 'Office', w: 160, d: 140, h: 75, slots: ['wood', 'metal', 'screen'],
    build: (b, p) => {
      const t = 0.03, depth = 0.65;
      b.box('wood', p.w, t, depth, 0, p.h - t, -p.d / 2 + depth / 2);
      b.box('wood', depth, t, p.d - depth, -p.w / 2 + depth / 2, p.h - t, depth / 2);
      for (const [x, z] of [[p.w / 2 - 0.05, -p.d / 2 + 0.05], [p.w / 2 - 0.05, -p.d / 2 + depth - 0.05], [-p.w / 2 + 0.05, p.d / 2 - 0.05], [-p.w / 2 + depth - 0.05, p.d / 2 - 0.05], [-p.w / 2 + 0.05, -p.d / 2 + 0.05]])
        b.box('metal', 0.04, p.h - t, 0.04, x, 0, z);
      b.box('screen', 0.6, 0.35, 0.02, 0.1, p.h + 0.12, -p.d / 2 + 0.12);
      b.box('metal', 0.04, 0.12, 0.04, 0.1, p.h, -p.d / 2 + 0.1);
    },
    plan: (ctx, w, d) => { ctx.beginPath(); ctx.moveTo(-w / 2, -d / 2); ctx.lineTo(w / 2, -d / 2); ctx.lineTo(w / 2, -d / 2 + 65); ctx.lineTo(-w / 2 + 65, -d / 2 + 65); ctx.lineTo(-w / 2 + 65, d / 2); ctx.lineTo(-w / 2, d / 2); ctx.closePath(); ctx.fill(); ctx.stroke(); },
  });
  def({
    type: 'filing_cabinet', name: 'Filing cabinet', cat: 'Office', w: 40, d: 55, h: 70, slots: ['cabinet', 'metal'],
    build: (b, p) => { b.box('cabinet', p.w, p.h, p.d, 0, 0, 0); for (let k = 0; k < 3; k++) { b.box('cabinet', p.w - 0.02, p.h / 3 - 0.01, 0.01, 0, 0.005 + (k * p.h) / 3, p.d / 2 + 0.005); b.box('metal', 0.12, 0.012, 0.02, 0, (k * p.h) / 3 + p.h / 3 - 0.06, p.d / 2 + 0.015); } },
    plan: (ctx, w, d) => rect2(ctx, -w / 2, -d / 2, w, d),
  });
  def({
    type: 'shelving_unit', name: 'Open shelving unit', cat: 'Office', w: 80, d: 40, h: 180, slots: ['metal', 'wood', 'accent', 'fabric'],
    build: (b, p) => {
      for (const x of [-1, 1]) for (const z of [-1, 1]) b.box('metal', 0.025, p.h, 0.025, x * (p.w / 2 - 0.0125), 0, z * (p.d / 2 - 0.0125));
      for (let k = 0; k < 5; k++) {
        const y = 0.05 + (k * (p.h - 0.08)) / 4;
        b.box('wood', p.w, 0.025, p.d, 0, y, 0);
        if (k < 4) b.box(k % 2 ? 'accent' : 'fabric', 0.3, 0.2, 0.3, (k % 2 ? -1 : 1) * 0.15, y + 0.025, 0);
      }
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); line2(ctx, -w / 2, -d / 2, w / 2, d / 2); },
  });

  // ================================================================ utility & structure
  def({
    type: 'dryer', name: 'Tumble dryer', cat: 'Utility', w: 60, d: 60, h: 85, slots: ['appliance', 'metal'],
    build: (b, p) => {
      b.rbox('appliance', p.w, p.h, p.d, 0.012);
      const door = b.cyl('metal', 0.19, 0.19, 0.03, 0, 0, p.d / 2, { rx: Math.PI / 2 }); door.position.y = 0.42;
      const glass = b.cyl('appliance', 0.15, 0.15, 0.035, 0, 0, p.d / 2, { rx: Math.PI / 2 }); glass.position.y = 0.42;
      b.box('screen', 0.5, 0.08, 0.005, 0, p.h - 0.12, p.d / 2);
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); circ2(ctx, 0, 0, w * 0.32); },
  });
  def({
    type: 'water_heater', name: 'Water heater (wall)', cat: 'Utility', w: 45, d: 45, h: 90, elev: 130, slots: ['appliance', 'metal'],
    build: (b, p) => { b.cyl('appliance', p.w / 2, p.w / 2, p.h, 0, 0, 0, { seg: 32 }); b.cyl('metal', 0.012, 0.012, 0.2, -0.08, -0.2, 0); b.cyl('metal', 0.012, 0.012, 0.2, 0.08, -0.2, 0); },
    plan: (ctx, w) => dashed(ctx, () => circ2(ctx, 0, 0, w / 2)),
  });
  def({
    type: 'ac_unit', name: 'Air conditioner (split)', cat: 'Utility', w: 90, d: 25, h: 30, elev: 215, slots: ['appliance', 'screen'],
    build: (b, p) => { b.rbox('appliance', p.w, p.h, p.d, 0.04); b.box('screen', p.w - 0.1, 0.02, 0.06, 0, 0.03, p.d / 2 - 0.03); b.box('screen', 0.06, 0.012, 0.004, p.w / 2 - 0.1, p.h - 0.08, p.d / 2); },
    plan: (ctx, w, d) => dashed(ctx, () => rect2(ctx, -w / 2, -d / 2, w, d)),
  });
  def({
    type: 'ironing_board', name: 'Ironing board', cat: 'Utility', w: 38, d: 125, h: 90, slots: ['fabric', 'metal'],
    build: (b, p) => {
      b.rbox('fabric', p.w, 0.03, p.d, 0.015, 0, p.h - 0.03, 0);
      b.box('metal', 0.02, p.h * 1.12, 0.02, 0, 0, 0, { rx: 0.5 });
      b.box('metal', 0.02, p.h * 1.12, 0.02, 0, 0, 0, { rx: -0.5 });
    },
    plan: (ctx, w, d) => { ctx.beginPath(); ctx.moveTo(0, -d / 2); ctx.quadraticCurveTo(w / 2, -d / 2 + 20, w / 2, 0); ctx.lineTo(w / 2, d / 2); ctx.lineTo(-w / 2, d / 2); ctx.lineTo(-w / 2, 0); ctx.quadraticCurveTo(-w / 2, -d / 2 + 20, 0, -d / 2); ctx.fill(); ctx.stroke(); },
  });
  def({
    type: 'stairs', name: 'Staircase (straight)', cat: 'Utility', w: 100, d: 300, h: 270, slots: ['wood', 'metal', 'cabinet'],
    build: (b, p) => {
      const steps = Math.max(8, Math.round(p.h / 0.18)), run = p.d / steps, rise = p.h / steps;
      for (let i = 0; i < steps; i++) {
        b.box('wood', p.w, 0.04, run + 0.02, 0, (i + 1) * rise - 0.04, p.d / 2 - (i + 0.5) * run);
        b.box('cabinet', p.w, rise - 0.04, 0.02, 0, i * rise, p.d / 2 - i * run - 0.01);
      }
      for (let i = 0; i <= steps; i += 2) b.box('metal', 0.02, 0.9, 0.02, p.w / 2 - 0.03, i * rise, p.d / 2 - i * run);
      const rail = b.box('metal', 0.04, 0.03, Math.hypot(p.d, p.h), p.w / 2 - 0.03, 0, 0);
      rail.rotation.x = Math.atan2(p.h, p.d);
      rail.position.y = p.h / 2 + 0.9;
    },
    plan: (ctx, w, d) => {
      rect2(ctx, -w / 2, -d / 2, w, d);
      const steps = Math.max(8, Math.round(d / 25));
      for (let i = 1; i < steps; i++) line2(ctx, -w / 2, -d / 2 + (i * d) / steps, w / 2, -d / 2 + (i * d) / steps);
      line2(ctx, 0, d / 2 - 10, 0, -d / 2 + 15);
      line2(ctx, -8, -d / 2 + 30, 0, -d / 2 + 15); line2(ctx, 8, -d / 2 + 30, 0, -d / 2 + 15);
    },
  });
  def({
    type: 'planter_box', name: 'Planter box (balcony)', cat: 'Utility', w: 100, d: 35, h: 45, slots: ['wood', 'plant'],
    build: (b, p) => {
      b.box('wood', p.w, p.h - 0.1, p.d, 0, 0, 0);
      for (let i = 0; i < 5; i++) b.sphere('plant', 0.13, -p.w / 2 + 0.12 + i * ((p.w - 0.24) / 4), p.h - 0.05, 0, { sy: 0.8 });
    },
    plan: (ctx, w, d) => { rect2(ctx, -w / 2, -d / 2, w, d); for (let i = 0; i < 5; i++) circ2(ctx, -w / 2 + 12 + i * ((w - 24) / 4), 0, 9); },
  });
  def({
    type: 'bistro_set', name: 'Bistro table + 2 chairs', cat: 'Utility', w: 140, d: 70, h: 75, slots: ['metal', 'wood'],
    build: (b, p) => {
      b.cyl('wood', 0.3, 0.3, 0.03, 0, p.h - 0.03, 0, { seg: 32 });
      b.cyl('metal', 0.02, 0.02, p.h - 0.03, 0, 0, 0);
      b.cyl('metal', 0.2, 0.2, 0.02, 0, 0, 0);
      for (const s of [-1, 1]) {
        const x = s * 0.52;
        for (const dx of [-0.17, 0.17]) for (const dz of [-0.17, 0.17]) b.box('metal', 0.02, 0.45, 0.02, x + dx, 0, dz);
        b.box('wood', 0.4, 0.03, 0.4, x, 0.45, 0);
        b.box('metal', 0.4, 0.35, 0.02, x + s * 0.19, 0.48, 0, { ry: Math.PI / 2 });
      }
    },
    plan: (ctx, w, d) => { circ2(ctx, 0, 0, 30); rect2(ctx, -w / 2, -20, 40, 40); rect2(ctx, w / 2 - 40, -20, 40, 40); void d; },
  });

  void baseUnit; void sofaBody; void tableLegs; void bed;
}
