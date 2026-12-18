// v3.11.20 — Mouse down on the builder preview page: select what is under the pointer and drag it
// (move), drag a corner handle (resize, 50–200 %), or use the selection bar (🗑 حذف / ↺ الافتراضي).
// A click on an empty spot clears the selection. Texts also bring their field on the left into view.
function handleBuilderCanvasPointerDown(event) {
  const QNA = window.QNA || {};
  if (event.button !== 0) return;
  if (QNA.handleBuilderCanvasGroupPointerDown?.(event)) return; // v3.11.47: Shift multi-select
  const doc = event.target && event.target.ownerDocument;
  if (!doc || doc !== QNA.getBuilderCanvasDoc()) return;
  const win = doc.defaultView;
  const canvas = doc.getElementById('canvas');
  const scale = canvas ? canvas.getBoundingClientRect().width / 1080 || 1 : 1;
  const act = event.target.closest && event.target.closest('.qna-cs__bar button');
  if (act) {
    event.preventDefault();
    const key = QNA.builderCanvasSelection;
    if (act.dataset.act === 'duplicate') { QNA.duplicateBuilderCanvasKey(key); return; } // v3.11.21
    if (act.dataset.act === 'delete') {
      if (QNA.readBuilderExtras().some((e) => e.key === key)) { QNA.removeBuilderCanvasCopy(key); return; } // v3.11.21: a copy goes for good
      QNA.commitBuilderCanvasChange(key, { Hidden: true }); QNA.selectBuilderCanvasKey('');
    }
    if (act.dataset.act === 'reset') QNA.commitBuilderCanvasChange(key, { BoxX: 0, BoxY: 0, BoxSize: 100 });
    return;
  }
  const handle = event.target.closest && event.target.closest('.qna-cs__h');
  let key = QNA.builderCanvasSelection;
  if (!handle) {
    const t = QNA.findBuilderCanvasTarget(doc, event.clientX, event.clientY);
    if (!t) { QNA.selectBuilderCanvasKey(''); QNA.startBuilderCanvasMarquee?.(event); return; } // v3.11.82: drag a box to select several
    key = t.key;
    QNA.selectBuilderCanvasKey(key);
    if (t.kind === 'portrait' || t.kind === 'photo') QNA.focusBuilderPanelImage?.(key); // v3.11.48: its options on the panel
    else if (t.kind !== 'object') QNA.focusBuilderPanelField?.(key);
  }
  if (!key) return;
  event.preventDefault();
  // preventDefault keeps the keyboard where it was (often a text field on the left): give it to the canvas
  if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
  win.focus();
  const base = QNA.readBuilderBoxOptions(key);
  const sel = doc.getElementById('qnaCanvasSelection');
  const r = sel ? sel.getBoundingClientRect() : { width: 100, height: 100 };
  const x0 = event.clientX, y0 = event.clientY;
  let now = null;
  const move = (e) => {
    let dx = (e.clientX - x0) / scale, dy = (e.clientY - y0) / scale;
    if (!now && Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
    if (handle) {
      const h = handle.dataset.h;
      const out = (h.includes('e') ? dx : -dx) + (h.includes('s') ? dy : -dy);
      const size = Math.min(200, Math.max(50, base.BoxSize * (1 + out / ((r.width + r.height) / scale))));
      now = { BoxSize: Math.round(size) };
    } else {
      ({ dx, dy } = QNA.snapBuilderCanvasMove?.(doc, [key], dx, dy, e.altKey) || { dx, dy }); // v3.11.60: snap guides
      now = { BoxX: Math.round(base.BoxX + dx), BoxY: Math.round(base.BoxY + dy) };
    }
    QNA.previewBuilderCanvasChange(key, now);
  };
  const up = () => {
    win.removeEventListener('mousemove', move, true);
    win.removeEventListener('mouseup', up, true);
    QNA.clearBuilderCanvasSnapGuides?.(doc); // v3.11.60
    if (now) QNA.commitBuilderCanvasChange(key, now);
  };
  win.addEventListener('mousemove', move, true);
  win.addEventListener('mouseup', up, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.handleBuilderCanvasPointerDown = handleBuilderCanvasPointerDown;
}
if (typeof module !== 'undefined' && module.exports) module.exports = handleBuilderCanvasPointerDown;
