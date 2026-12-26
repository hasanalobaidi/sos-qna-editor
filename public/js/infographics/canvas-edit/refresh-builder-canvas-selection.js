// v3.11.20 — Draws (or removes) the selection frame around the selected key: outline, four corner
// handles (resize) and a small bar «name · 🗑 حذف · ↺ الافتراضي». Placed on the preview page's body,
// outside #canvas (never exported). Called after every change and when the page re-renders.
function refreshBuilderCanvasSelection() {
  const QNA = window.QNA || {};
  const doc = QNA.getBuilderCanvasDoc();
  const old = doc && doc.getElementById('qnaCanvasSelection');
  const key = QNA.builderCanvasSelection;
  const target = doc && key ? QNA.listBuilderCanvasTargets(doc).find((t) => t.key === key) : null;
  if (!doc || !target) { if (old) old.remove(); QNA.refreshBuilderCanvasMultiSelection?.(); return null; } // v3.11.47
  QNA.ensureBuilderCanvasEditStyle(doc);
  const box = old || doc.createElement('div');
  if (!old) {
    box.id = 'qnaCanvasSelection';
    box.className = 'qna-cs';
    for (const h of ['nw', 'ne', 'sw', 'se']) {
      const el = doc.createElement('span');
      el.className = 'qna-cs__h';
      el.dataset.h = h;
      box.append(el);
    }
    const bar = doc.createElement('div');
    bar.className = 'qna-cs__bar';
    const name = doc.createElement('span');
    name.className = 'qna-cs__name';
    const del = doc.createElement('button');
    del.type = 'button'; del.dataset.act = 'delete'; del.textContent = '🗑 حذف'; del.title = 'حذف (Delete) — يمكن التراجع بـ Cmd/Ctrl+Z';
    const reset = doc.createElement('button');
    reset.type = 'button'; reset.dataset.act = 'reset'; reset.textContent = '↺ الافتراضي'; reset.title = 'الموضع والحجم كما في التصميم';
    const dup = doc.createElement('button'); // v3.11.21
    dup.type = 'button'; dup.dataset.act = 'duplicate'; dup.textContent = '⧉ تكرار'; dup.title = 'تكرار (Cmd/Ctrl+D)';
    bar.append(name, dup, del, reset);
    box.append(bar);
    doc.body.append(box);
  }
  const r = target.el.getBoundingClientRect();
  const sx = doc.defaultView.scrollX, sy = doc.defaultView.scrollY;
  box.style.left = (r.left + sx) + 'px';
  box.style.top = (r.top + sy) + 'px';
  box.style.width = r.width + 'px';
  box.style.height = r.height + 'px';
  box.dataset.key = key;
  const canvas = doc.getElementById('canvas');
  const cTop = canvas ? canvas.getBoundingClientRect().top : 0;
  box.querySelector('.qna-cs__bar').classList.toggle('is-below', r.top - cTop < 60);
  box.dataset.kind = target.kind; // v3.11.47
  QNA.ensureBuilderCanvasMultiStyle?.(doc);
  const label = target.kind === 'object' || target.kind === 'portrait' || target.kind === 'photo' ? (target.label || 'عنصر') : (document.querySelector('label[for="info_field_' + CSS.escape(key) + '"]')?.textContent?.trim() || 'نص');
  box.querySelector('.qna-cs__name').textContent = label;
  QNA.refreshBuilderCanvasMultiSelection?.(); // v3.11.47: Shift multi-select
  QNA.ensureBuilderCanvasImageButton?.(box, target, (QNA.getBuilderCanvasSelectedKeys?.() || []).length > 1); // v3.11.48
  QNA.applyLinkedPortraitSelectionUi?.(box,target);
  QNA.ensureBuilderCanvasAlignButtons?.(box, (QNA.getBuilderCanvasSelectedKeys?.() || []).length); // v3.11.60
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.refreshBuilderCanvasSelection = refreshBuilderCanvasSelection;
}
if (typeof module !== 'undefined' && module.exports) module.exports = refreshBuilderCanvasSelection;
