// v3.12.04 — wiring only: every «عام» builder meta (QNA.buildInfographicBuilderMeta, unchanged) gets its
// text-background marks (mark-builder-meta-text-backgrounds.js), so the «⚙️ خيارات» menus know which fields
// can take «لون النص» / «لون الخلفية».
function installBuilderTextColorMeta() {
  const QNA = (window.QNA = window.QNA || {});
  const build = QNA.buildInfographicBuilderMeta;
  if (typeof build !== 'function') { console.warn('[QNA] text colours: buildInfographicBuilderMeta missing'); return; }
  if (build.__qnaTextColors) return;
  const wrapped = function (parts) {
    const meta = build.apply(this, arguments);
    return QNA.markBuilderMetaTextBackgrounds ? QNA.markBuilderMetaTextBackgrounds(meta, parts) : meta;
  };
  wrapped.__qnaTextColors = true;
  QNA.buildInfographicBuilderMeta = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderTextColorMeta = installBuilderTextColorMeta;
  installBuilderTextColorMeta();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderTextColorMeta;
