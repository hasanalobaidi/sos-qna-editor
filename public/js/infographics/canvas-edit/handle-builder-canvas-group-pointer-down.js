// v3.11.47 — Hasan (2026-10-19): select 2 or 3 (or more) objects / groups with Shift and move them together.
// Runs before handleBuilderCanvasPointerDown; returns true when it handled the mouse down:
//   Shift+click          adds the object to the selection (or takes it out) — and can drag them all at once
//   drag a selected one  moves every selected object (one undo step); a click without moving keeps only it
//   corner handle        sizes every selected object by the same ratio
//   bar 🗑 / ↺           hides / resets all of them; ⧉ duplicates the main one
// With one object selected (and no Shift) it returns false and the normal single editing runs.
function handleBuilderCanvasGroupPointerDown(event) {
  const QNA = window.QNA || {};
  if (event.button !== 0) return false;
  const doc = event.target && event.target.ownerDocument;
  if (!doc || doc !== QNA.getBuilderCanvasDoc()) return false;
  const win = doc.defaultView;
  let keys = QNA.getBuilderCanvasSelectedKeys();
  const act = event.target.closest && event.target.closest('.qna-cs__bar button');
  if (act) {
    if (act.dataset.act === 'image') return true; // v3.11.48: «📷 الصورة» opens the picker on its own click (ensure-builder-canvas-image-button.js)
    if (keys.length < 2) return false;
    event.preventDefault();
    if (act.dataset.act === 'delete') QNA.deleteBuilderCanvasKeys(keys);
    if (act.dataset.act === 'reset') QNA.commitBuilderCanvasGroupChange(Object.fromEntries(keys.map((k) => [k, { BoxX: 0, BoxY: 0, BoxSize: 100 }])));
    if (act.dataset.act === 'duplicate') QNA.duplicateBuilderCanvasKey(QNA.builderCanvasSelection);
    if (/^(align|dist)-/.test(act.dataset.act || '')) QNA.alignBuilderCanvasKeys?.(keys, act.dataset.act); // v3.11.60
    return true;
  }
  const handle = event.target.closest && event.target.closest('.qna-cs__h');
  if (handle && keys.length < 2) return false;
  let picked = '';
  if (!handle) {
    const t = QNA.findBuilderCanvasTarget(doc, event.clientX, event.clientY);
    if (event.shiftKey) {
      event.preventDefault();
      if (!t) { QNA.startBuilderCanvasMarquee?.(event, { add: true }); return true; } // Shift on an empty spot keeps the selection; v3.11.82: a dragged box adds to it
      if (!QNA.toggleBuilderCanvasKey(t.key)) return true; // taken out: nothing to drag
      keys = QNA.getBuilderCanvasSelectedKeys();
    } else {
      if (!t || keys.length < 2 || !keys.includes(t.key)) return false;
      picked = t.key;
      QNA.builderCanvasSelection = t.key;
      QNA.refreshBuilderCanvasSelection?.();
    }
  }
  event.preventDefault();
  if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
  win.focus();
  const canvas = doc.getElementById('canvas');
  const scale = canvas ? canvas.getBoundingClientRect().width / 1080 || 1 : 1;
  const bases = Object.fromEntries(keys.map((k) => [k, QNA.readBuilderBoxOptions(k)]));
  const sel = doc.getElementById('qnaCanvasSelection');
  const r = sel ? sel.getBoundingClientRect() : { width: 100, height: 100 };
  const x0 = event.clientX, y0 = event.clientY;
  let now = null;
  const move = (e) => {
    let dx = (e.clientX - x0) / scale, dy = (e.clientY - y0) / scale;
    if (!now && Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
    now = {};
    if (!handle) ({ dx, dy } = QNA.snapBuilderCanvasMove?.(doc, keys, dx, dy, e.altKey) || { dx, dy }); // v3.11.60: snap guides
    if (handle) {
      const h = handle.dataset.h;
      const out = (h.includes('e') ? dx : -dx) + (h.includes('s') ? dy : -dy);
      const f = 1 + out / ((r.width + r.height) / scale);
      for (const k of keys) now[k] = { BoxSize: Math.round(Math.min(200, Math.max(50, bases[k].BoxSize * f))) };
    } else {
      for (const k of keys) now[k] = { BoxX: Math.round(bases[k].BoxX + dx), BoxY: Math.round(bases[k].BoxY + dy) };
    }
    QNA.previewBuilderCanvasGroupChange(now);
  };
  const up = () => {
    win.removeEventListener('mousemove', move, true);
    win.removeEventListener('mouseup', up, true);
    QNA.clearBuilderCanvasSnapGuides?.(doc); // v3.11.60
    if (now) { QNA.commitBuilderCanvasGroupChange(now); return; }
    if (picked) QNA.selectBuilderCanvasKey(picked); // a plain click on one of them: only that one stays selected
  };
  win.addEventListener('mousemove', move, true);
  win.addEventListener('mouseup', up, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.handleBuilderCanvasGroupPointerDown = handleBuilderCanvasGroupPointerDown;
}
if (typeof module !== 'undefined' && module.exports) module.exports = handleBuilderCanvasGroupPointerDown;
