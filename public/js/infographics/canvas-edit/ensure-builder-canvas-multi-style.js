// v3.11.47 — Styles for Shift multi-select on the builder preview page (outside #canvas, never exported):
// the outline of every other selected object, and no ⧉ «تكرار» on a portrait (a portrait is not copied).
function ensureBuilderCanvasMultiStyle(doc) {
  if (!doc || doc.getElementById('qnaCanvasMultiStyle')) return;
  const st = doc.createElement('style');
  st.id = 'qnaCanvasMultiStyle';
  st.textContent = `
  .qna-cs-more { position: absolute; z-index: 2147482999; pointer-events: none; outline: 2px solid #8A1538; outline-offset: 2px; box-shadow: 0 0 0 1px rgba(255,255,255,.9); }
  .qna-cs[data-kind="portrait"]:not(.is-multi) .qna-cs__bar button[data-act="duplicate"],
  .qna-cs[data-kind="photo"]:not(.is-multi) .qna-cs__bar button[data-act="duplicate"] { display: none; }`;
  doc.head.append(st);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureBuilderCanvasMultiStyle = ensureBuilderCanvasMultiStyle;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureBuilderCanvasMultiStyle;
