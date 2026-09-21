// Popovers and dropdown menus anchored to a button. One open at a time;
// closes on outside click, Escape, or when the anchor is clicked again.
import { h } from '../util.js';
import { icon } from './icons.js';

let open = null;

export function closePopover() {
  if (!open) return;
  open.el.remove();
  open.anchor.classList.remove('open');
  document.removeEventListener('pointerdown', open.onDoc, true);
  document.removeEventListener('keydown', open.onKey, true);
  open = null;
}

/**
 * Show `content` under `anchor`. align: 'start' | 'end' | 'center'. Returns the popover element.
 * `host` lets popovers live inside a positioned container (e.g. the 3D pane) instead of <body>.
 */
export function popover(anchor, content, { align = 'start', cls = '', width } = {}) {
  if (open?.anchor === anchor) { closePopover(); return null; }
  closePopover();
  const el = h('div', { class: 'popover ' + cls, role: 'dialog' }, content);
  if (width) el.style.width = width + 'px';
  document.body.append(el);
  const place = () => {
    const r = anchor.getBoundingClientRect();
    const w = el.offsetWidth;
    let left = align === 'end' ? r.right - w : align === 'center' ? r.left + r.width / 2 - w / 2 : r.left;
    left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
    let top = r.bottom + 6;
    const hgt = el.offsetHeight;
    if (top + hgt > window.innerHeight - 8) top = Math.max(8, r.top - hgt - 6);
    el.style.left = left + 'px';
    el.style.top = top + 'px';
  };
  place();
  anchor.classList.add('open');
  const onDoc = (e) => { if (!el.contains(e.target) && !anchor.contains(e.target)) closePopover(); };
  const onKey = (e) => { if (e.key === 'Escape') closePopover(); };
  document.addEventListener('pointerdown', onDoc, true);
  document.addEventListener('keydown', onKey, true);
  open = { el, anchor, onDoc, onKey, place };
  return el;
}

/** Dropdown menu. items: [{icon, label, kbd, onClick, danger} | '-' ] */
export function menu(anchor, items, opts = {}) {
  const list = h('div', { class: 'menu-list' }, ...items.map((it) => {
    if (it === '-') return h('div', { class: 'menu-sep' });
    if (it.header) return h('div', { class: 'menu-header' }, it.header);
    return h('button', {
      class: 'menu-item' + (it.danger ? ' danger' : '') + (it.active ? ' active' : ''),
      onclick: () => { closePopover(); it.onClick?.(); },
    }, it.icon ? icon(it.icon, 16) : h('span', { class: 'ico-spacer' }), h('span', { class: 'menu-label' }, it.label), it.kbd ? h('kbd', {}, it.kbd) : null);
  }));
  return popover(anchor, list, { cls: 'menu', ...opts });
}

window.addEventListener('resize', () => open?.place());
