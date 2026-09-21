// Central app state: the plan, selection, undo/redo, persistence.
import { deepClone, debounce } from './util.js';
import { normalizePlan } from './plan/model.js';

const AUTOSAVE_KEY = 'homeviz.autosave.v1';
const SAVES_KEY = 'homeviz.saves.v1';

export const emptyMulti = () => ({ items: [], walls: [], rooms: [], openings: [], verts: [] });

class Store extends EventTarget {
  constructor() {
    super();
    this.plan = null;
    this.selection = null; // {type:'wall'|'room'|'opening'|'item', id, focus?}
    // multi-selection; mirrors `selection` when a single thing is selected.
    // `verts` holds wall/room corner positions (shared corners count once).
    this.multi = emptyMulti();
    this.undoStack = [];
    this.redoStack = [];
    this.saveSoon = debounce(() => this.autosave(), 600);
  }

  load(plan, { keepHistory = false } = {}) {
    this.plan = normalizePlan(deepClone(plan));
    this.selection = null;
    this.multi = emptyMulti();
    if (!keepHistory) { this.undoStack = []; this.redoStack = []; }
    this.emit('load');
    this.emit('change', { reason: 'load' });
    this.emit('select');
    this.saveSoon();
  }

  /** Snapshot for undo before a mutation. */
  checkpoint() {
    this.undoStack.push(JSON.stringify(this.plan));
    if (this.undoStack.length > 120) this.undoStack.shift();
    this.redoStack = [];
  }

  /** Mutate the plan with an undo checkpoint and notify listeners. */
  update(fn, reason = 'edit') {
    this.checkpoint();
    fn(this.plan);
    this.changed(reason);
  }

  /** Notify without creating a checkpoint (for live drags after checkpoint()). */
  changed(reason = 'edit', live = false) {
    this.emit('change', { reason, live });
    if (!live) this.saveSoon();
  }

  undo() {
    if (!this.undoStack.length) return;
    this.redoStack.push(JSON.stringify(this.plan));
    this.plan = JSON.parse(this.undoStack.pop());
    this.validateSelection();
    this.changed('undo');
  }
  redo() {
    if (!this.redoStack.length) return;
    this.undoStack.push(JSON.stringify(this.plan));
    this.plan = JSON.parse(this.redoStack.pop());
    this.validateSelection();
    this.changed('redo');
  }

  select(sel) {
    this.selection = sel;
    this.multi = emptyMulti();
    if (sel) {
      const key = { item: 'items', wall: 'walls', room: 'rooms', opening: 'openings' }[sel.type];
      if (key) this.multi[key] = [sel.id];
    }
    this.emit('select');
  }

  /** Replace the multi-selection. The primary selection follows when exactly one thing is picked. */
  setMulti(m) {
    this.multi = { ...emptyMulti(), ...m };
    const single = this.singleOf(this.multi);
    this.selection = single;
    this.emit('select');
  }
  singleOf(m) {
    const all = [
      ...m.items.map((id) => ({ type: 'item', id })),
      ...m.walls.map((id) => ({ type: 'wall', id })),
      ...m.rooms.map((id) => ({ type: 'room', id, focus: 'floor' })),
      ...m.openings.map((id) => ({ type: 'opening', id })),
    ];
    return all.length === 1 && m.verts.length <= 2 ? all[0] : null;
  }
  /** Add or remove one thing from the multi-selection. */
  toggleSel(sel) {
    const key = { item: 'items', wall: 'walls', room: 'rooms', opening: 'openings' }[sel.type];
    if (!key) return;
    const m = { ...this.multi, [key]: [...this.multi[key]] };
    const i = m[key].indexOf(sel.id);
    if (i >= 0) {
      m[key].splice(i, 1);
      if (sel.type === 'wall') {
        const w = this.find('wall', sel.id);
        if (w) m.verts = m.verts.filter((v) => Math.hypot(v.x - w.a.x, v.y - w.a.y) > 0.6 && Math.hypot(v.x - w.b.x, v.y - w.b.y) > 0.6);
      }
    } else {
      m[key].push(sel.id);
      if (sel.type === 'wall') {
        const w = this.find('wall', sel.id);
        if (w) m.verts = dedupeVerts([...m.verts, { ...w.a }, { ...w.b }]);
      }
    }
    this.setMulti(m);
  }
  /** Add or remove a single corner. Walls keep "whole wall" status only while both corners are in. */
  toggleVert(p) {
    const verts = [...this.multi.verts];
    const i = verts.findIndex((v) => Math.abs(v.x - p.x) < 0.6 && Math.abs(v.y - p.y) < 0.6);
    if (i >= 0) verts.splice(i, 1);
    else verts.push({ x: p.x, y: p.y });
    const has = (q) => verts.some((v) => Math.abs(v.x - q.x) < 0.6 && Math.abs(v.y - q.y) < 0.6);
    const walls = this.multi.walls.filter((id) => {
      const w = this.find('wall', id);
      return w && has(w.a) && has(w.b);
    });
    const rooms = this.multi.rooms.filter((id) => {
      const r = this.find('room', id);
      return r && r.points.every(has);
    });
    this.setMulti({ ...this.multi, verts, walls, rooms });
  }
  isSelected(type, id) {
    const key = { item: 'items', wall: 'walls', room: 'rooms', opening: 'openings' }[type];
    return key ? this.multi[key].includes(id) : false;
  }
  isVertSelected(p, tol = 0.6) {
    return this.multi.verts.some((v) => Math.abs(v.x - p.x) < tol && Math.abs(v.y - p.y) < tol);
  }
  multiCount() {
    const m = this.multi;
    return m.items.length + m.walls.length + m.rooms.length + m.openings.length;
  }
  hasMultiSelection() {
    return this.multiCount() > 1 || (this.multiCount() === 0 && this.multi.verts.length > 0);
  }

  validateSelection() {
    const s = this.selection;
    this.multi = emptyMulti();
    if (s && !this.find(s.type, s.id)) this.select(null);
    else this.select(s);
  }
  find(type, id) {
    const p = this.plan;
    const list = { wall: p.walls, room: p.rooms, opening: p.openings, item: p.items }[type];
    return list?.find((x) => x.id === id) || null;
  }
  selected() {
    return this.selection ? this.find(this.selection.type, this.selection.id) : null;
  }

  emit(type, detail = {}) {
    this.dispatchEvent(new CustomEvent(type, { detail }));
  }
  on(type, fn) {
    this.addEventListener(type, (e) => fn(e.detail));
  }

  // ---------- persistence ----------
  autosave() {
    try { localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(this.plan)); this.emit('saved'); }
    catch (e) { console.warn('autosave failed (storage full?)', e); }
  }
  restore() {
    try {
      const s = localStorage.getItem(AUTOSAVE_KEY);
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  }
  listSaves() {
    try { return JSON.parse(localStorage.getItem(SAVES_KEY) || '[]'); } catch { return []; }
  }
  saveAs(name) {
    const saves = this.listSaves().filter((s) => s.name !== name);
    this.plan.name = name;
    saves.unshift({ name, date: new Date().toISOString(), plan: this.plan });
    try {
      localStorage.setItem(SAVES_KEY, JSON.stringify(saves));
      return true;
    } catch (e) {
      console.warn(e);
      return false;
    }
  }
  deleteSave(name) {
    localStorage.setItem(SAVES_KEY, JSON.stringify(this.listSaves().filter((s) => s.name !== name)));
  }
}

export function dedupeVerts(list, tol = 0.6) {
  const out = [];
  for (const v of list) if (!out.some((o) => Math.abs(o.x - v.x) < tol && Math.abs(o.y - v.y) < tol)) out.push({ x: v.x, y: v.y });
  return out;
}

export const store = new Store();
