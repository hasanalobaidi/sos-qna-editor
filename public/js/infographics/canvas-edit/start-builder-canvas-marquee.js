// v3.11.82 — Hasan (2026-10-20): select several objects by holding the mouse on an empty spot and dragging a box over
// them. Called on a mouse down that hit no object (handle-builder-canvas-pointer-down.js; with Shift from the group
// handler, options.add = keep the current selection and add to it). A dashed Anabi box follows the mouse — on the
// preview page's <body>, outside #canvas, so it is never exported. On release, every object at least half inside the
// box is selected (find-builder-canvas-keys-in-rect.js) with the existing multi-selection: frames, «محاذاة» bar, group
// move / size / delete. A click without dragging changes nothing more; Esc cancels.
function startBuilderCanvasMarquee(event, options) {
  const QNA = window.QNA || {};
  const opts = options || {};
  const doc = event && event.target && event.target.ownerDocument;
  if (!doc || doc !== QNA.getBuilderCanvasDoc?.()) return false;
  const win = doc.defaultView;
  const x0 = event.clientX;
  const y0 = event.clientY;
  const before = opts.add ? QNA.getBuilderCanvasSelectedKeys() : [];
  let box = null;
  event.preventDefault();
  const rect = (e) => ({ left: Math.min(x0, e.clientX), top: Math.min(y0, e.clientY), right: Math.max(x0, e.clientX), bottom: Math.max(y0, e.clientY) });
  const move = (e) => {
    if (!box && Math.abs(e.clientX - x0) < 4 && Math.abs(e.clientY - y0) < 4) return;
    if (!box) {
      box = doc.createElement('div');
      box.id = 'qnaCanvasMarquee';
      box.style.cssText = 'position:fixed;z-index:2147483646;pointer-events:none;border:1.5px dashed #8A1538;background:rgba(138,21,56,0.08);border-radius:2px;';
      doc.body.appendChild(box);
    }
    const r = rect(e);
    Object.assign(box.style, { left: r.left + 'px', top: r.top + 'px', width: (r.right - r.left) + 'px', height: (r.bottom - r.top) + 'px' });
  };
  const stop = () => {
    win.removeEventListener('mousemove', move, true);
    win.removeEventListener('mouseup', up, true);
    win.removeEventListener('keydown', key, true);
    if (box) box.remove();
  };
  const up = (e) => {
    const dragged = !!box;
    stop();
    if (!dragged) return;
    const targets = QNA.listBuilderCanvasTargets(doc).map((t) => {
      const r = t.el.getBoundingClientRect();
      return { key: t.key, rect: { left: r.left, top: r.top, right: r.right, bottom: r.bottom } };
    });
    const found = QNA.findBuilderCanvasKeysInRect(targets, rect(e));
    const keys = [...new Set([...found, ...before])];
    if (!keys.length) { if (!opts.add) QNA.selectBuilderCanvasKey(''); return; }
    QNA.builderCanvasSelection = keys[0];
    QNA.builderCanvasSelectionKeys = keys;
    QNA.refreshBuilderCanvasSelection?.();
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    win.focus(); // arrows / Delete now act on the selection
  };
  const key = (e) => { if (e.key === 'Escape') { e.preventDefault(); stop(); } };
  win.addEventListener('mousemove', move, true);
  win.addEventListener('mouseup', up, true);
  win.addEventListener('keydown', key, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.startBuilderCanvasMarquee = startBuilderCanvasMarquee;
}
if (typeof module !== 'undefined' && module.exports) module.exports = startBuilderCanvasMarquee;
