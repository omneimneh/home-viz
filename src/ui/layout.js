// App shell behaviour: resizable/collapsible side panels, split view, persisted UI
// preferences, the status bar and the plan's floating tool strip + zoom controls.
import { h, clamp } from '../util.js';
import { store } from '../store.js';
import { icon } from './icons.js';

const PREFS_KEY = 'homeviz.ui.v1';
const DEFAULTS = { leftW: 300, rightW: 320, split: 50, leftOpen: true, rightOpen: true, layout: 'split', leftTab: 'build' };

export const prefs = (() => {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') }; } catch { return { ...DEFAULTS }; }
})();
let saveT;
export function savePrefs(patch = {}) {
  Object.assign(prefs, patch);
  clearTimeout(saveT);
  saveT = setTimeout(() => { try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch { /* ignore */ } }, 250);
}

let editorRef, viewRef;
const listeners = new Set();
export function onLayoutChange(fn) { listeners.add(fn); }
function notify() { listeners.forEach((fn) => fn(prefs)); }

export function applyPanels() {
  const app = document.getElementById('app');
  app.style.setProperty('--left-w', prefs.leftW + 'px');
  app.style.setProperty('--right-w', prefs.rightW + 'px');
  app.style.setProperty('--split', prefs.split + '%');
  app.classList.toggle('left-closed', !prefs.leftOpen);
  app.classList.toggle('right-closed', !prefs.rightOpen);
  notify();
}
export function toggleLeft(force) { savePrefs({ leftOpen: force ?? !prefs.leftOpen }); applyPanels(); }
export function toggleRight(force) { savePrefs({ rightOpen: force ?? !prefs.rightOpen }); applyPanels(); }

function bindResizers() {
  for (const el of document.querySelectorAll('.resizer')) {
    const kind = el.dataset.for;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      el.classList.add('dragging');
      document.body.classList.add('resizing');
      const start = { x: e.clientX, leftW: prefs.leftW, rightW: prefs.rightW, split: prefs.split };
      const views = document.getElementById('views').getBoundingClientRect();
      const move = (ev) => {
        const dx = ev.clientX - start.x;
        if (kind === 'left') savePrefs({ leftW: clamp(start.leftW + dx, 220, 520) });
        if (kind === 'right') savePrefs({ rightW: clamp(start.rightW - dx, 240, 560) });
        if (kind === 'split') savePrefs({ split: clamp(((ev.clientX - views.left) / views.width) * 100, 18, 82) });
        applyPanels();
      };
      const up = () => {
        el.classList.remove('dragging');
        document.body.classList.remove('resizing');
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerup', up);
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
    });
    // double-click restores the default size
    el.addEventListener('dblclick', () => {
      if (kind === 'left') savePrefs({ leftW: DEFAULTS.leftW });
      if (kind === 'right') savePrefs({ rightW: DEFAULTS.rightW });
      if (kind === 'split') savePrefs({ split: 50 });
      applyPanels();
    });
  }
}

// ---------------------------------------------------------------- status bar
const TOOL_HINTS = {
  select: 'Click to select · drag to rubber-band · Shift+click to add · drag a selection to move it',
  wall: 'Click to place corners · Shift locks 45° · Alt disables snapping · Enter / double-click to finish',
  room: 'Drag a rectangle to create a room · Shift for a square',
  poly: 'Click each corner · click the first point or press Enter to close',
  door: 'Click a wall to place the door · Shift+click to place several',
  window: 'Click a wall to place the window · Shift+click to place several',
  item: 'Click to place · R rotates 90° · Esc cancels',
};

function buildStatusbar(editor) {
  const bar = document.getElementById('statusbar');
  const hint = h('span', { class: 'sb-hint' });
  const sel = h('span', { class: 'sb-item' });
  const coords = h('span', { class: 'sb-item mono' });
  const snap = h('button', { class: 'sb-item sb-btn', title: 'Snap step (click to change)' });
  const zoom = h('span', { class: 'sb-item mono' });
  const saved = h('span', { class: 'sb-item sb-saved' });
  bar.append(hint, h('span', { class: 'spacer' }), sel, coords, snap, zoom, saved);

  const steps = [1, 5, 10, 25, 50];
  snap.onclick = () => {
    const i = steps.indexOf(editor.toolOpts.snap);
    editor.toolOpts.snap = steps[(i + 1) % steps.length];
    update();
  };
  const update = () => {
    hint.textContent = TOOL_HINTS[editor.tool] || '';
    const m = store.multi;
    const n = store.multiCount();
    sel.textContent = n > 1 || (!n && m.verts.length) ? `${n} selected${m.verts.length ? ` · ${m.verts.length} corners` : ''}` : n === 1 ? '1 selected' : '';
    snap.replaceChildren(icon('magnet', 13), ` ${editor.toolOpts.snap} cm`);
    zoom.textContent = `${Math.round(editor.scale * 100)}%`;
  };
  editor.canvas.addEventListener('pointermove', () => {
    coords.textContent = `X ${(editor.mouse.wx / 100).toFixed(2)} m   Y ${(editor.mouse.wy / 100).toFixed(2)} m`;
  });
  editor.canvas.addEventListener('wheel', () => requestAnimationFrame(update));
  store.on('select', update);
  store.on('change', update);
  let savedT;
  store.on('saved', () => {
    saved.replaceChildren(icon('check', 13), ' Saved');
    saved.classList.add('flash');
    clearTimeout(savedT);
    savedT = setTimeout(() => saved.classList.remove('flash'), 1200);
  });
  saved.replaceChildren(icon('check', 13), ' Saved');
  return update;
}

// ---------------------------------------------------------------- plan overlay
function buildPlanOverlay(editor) {
  const pane = document.getElementById('plan-pane');
  const tools = [
    ['select', 'select', 'Select', 'V'], ['room', 'room', 'Room', 'B'], ['wall', 'wall', 'Wall', 'W'],
    ['poly', 'poly', 'Polygon room', 'P'], ['door', 'door', 'Door', 'D'], ['window', 'window', 'Window', 'N'],
  ];
  const strip = h('div', { class: 'tool-strip' });
  const zoomBox = h('div', { class: 'zoom-box' });
  const zoomLbl = h('button', { class: 'zoom-lbl', title: 'Fit plan (F)', onclick: () => editor.fit() });
  const zoomBy = (f) => {
    const ns = clamp(editor.scale * f, 0.08, 8);
    const cx = editor.w / 2, cy = editor.h / 2;
    editor.ox = cx - ((cx - editor.ox) * ns) / editor.scale;
    editor.oy = cy - ((cy - editor.oy) * ns) / editor.scale;
    editor.scale = ns;
    editor.draw();
    renderZoom();
  };
  const renderZoom = () => { zoomLbl.textContent = `${Math.round(editor.scale * 100)}%`; };
  zoomBox.append(
    h('button', { class: 'icon-btn', title: 'Zoom out', onclick: () => zoomBy(1 / 1.25) }, icon('minus', 16)),
    zoomLbl,
    h('button', { class: 'icon-btn', title: 'Zoom in', onclick: () => zoomBy(1.25) }, icon('plus', 16)),
    h('span', { class: 'zoom-sep' }),
    h('button', { class: 'icon-btn', title: 'Fit to view (F)', onclick: () => { editor.fit(); renderZoom(); } }, icon('fit', 16)),
  );
  const renderStrip = () => {
    strip.replaceChildren(...tools.map(([id, ic, label, key]) => h('button', {
      class: 'strip-btn' + (editor.tool === id ? ' active' : ''),
      title: `${label} (${key})`,
      onclick: () => editor.setTool(id),
    }, icon(ic, 18))));
  };
  pane.append(strip, zoomBox);
  renderStrip();
  renderZoom();
  editor.canvas.addEventListener('wheel', () => requestAnimationFrame(renderZoom));
  store.on('load', () => setTimeout(renderZoom, 50));
  return () => { renderStrip(); renderZoom(); };
}

export function initLayout(editor, view) {
  editorRef = editor; viewRef = view;
  applyPanels();
  bindResizers();
  const updStatus = buildStatusbar(editor);
  const updOverlay = buildPlanOverlay(editor);
  const prev = editor.onToolChange;
  editor.onToolChange = (t) => { prev?.(t); updStatus(); updOverlay(); };
  updStatus();

  // keyboard: [ and ] toggle the side panels
  window.addEventListener('keydown', (e) => {
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '[') { toggleLeft(); e.preventDefault(); }
    if (e.key === ']') { toggleRight(); e.preventDefault(); }
  });

  // narrow windows: start with panels folded so the views stay usable
  const w = window.innerWidth;
  if (w < 1100 && prefs.rightOpen && !localStorage.getItem(PREFS_KEY)) toggleRight(false);
  if (w < 820 && prefs.leftOpen && !localStorage.getItem(PREFS_KEY)) toggleLeft(false);
  void editorRef; void viewRef;
}
