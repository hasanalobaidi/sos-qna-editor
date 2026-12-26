// v3.11.47 — With several objects selected (Shift+click): a thin Anabi outline around each one besides the main
// frame, and the main frame's bar reads «n عناصر». Outlines live on the preview page's body, outside #canvas
// (never exported). Called by refreshBuilderCanvasSelection.
function refreshBuilderCanvasMultiSelection() {
  const QNA = window.QNA || {};
  const doc = QNA.getBuilderCanvasDoc?.();
  if (!doc) return 0;
  const keys = QNA.getBuilderCanvasSelectedKeys();
  const main = QNA.builderCanvasSelection;
  const others = keys.filter((k) => k !== main);
  const targets = QNA.listBuilderCanvasTargets(doc);
  const old = new Map([...doc.querySelectorAll('.qna-cs-more')].map((el) => [el.dataset.key, el]));
  if (others.length) QNA.ensureBuilderCanvasMultiStyle?.(doc);
  const sx = doc.defaultView.scrollX, sy = doc.defaultView.scrollY;
  for (const k of others) {
    const t = targets.find((x) => x.key === k);
    if (!t) continue;
    const box = old.get(k) || doc.createElement('div');
    old.delete(k);
    if (!box.isConnected) { box.className = 'qna-cs-more'; box.dataset.key = k; doc.body.append(box); }
    const r = t.el.getBoundingClientRect();
    box.style.left = (r.left + sx) + 'px';
    box.style.top = (r.top + sy) + 'px';
    box.style.width = r.width + 'px';
    box.style.height = r.height + 'px';
  }
  for (const el of old.values()) el.remove();
  const frame = doc.getElementById('qnaCanvasSelection');
  if (frame) {
    frame.classList.toggle('is-multi', keys.length > 1);
    if (keys.length > 1) frame.querySelector('.qna-cs__name').textContent = `${keys.length} عناصر`;
  }
  return keys.length;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.refreshBuilderCanvasMultiSelection = refreshBuilderCanvasMultiSelection;
}
if (typeof module !== 'undefined' && module.exports) module.exports = refreshBuilderCanvasMultiSelection;
