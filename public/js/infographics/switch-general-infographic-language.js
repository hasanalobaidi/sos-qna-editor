// v3.10.62 — «عام» infographics follow the editor language.
// Called from the two language hooks in editor.js, next to switchFixedInfographicLanguage.
// LTR content language (en, fr, de, es, ru) → the template's LTR edition, Arabic → the
// Arabic template. Templates without an LTR edition are left alone.
//
// The text is NOT carried across: each edition keeps its own text (the Arabic text would
// be wrong in the English layout and vice versa), and selectGeneralInfographic already
// restores each template's last values. The speaker photo and its size / position ARE
// carried, because it is the same person in both editions.
function switchGeneralInfographicLanguage(state, targetLang) {
  if (!state || typeof state.template !== 'string' || typeof window === 'undefined') return;
  var Q = window.QNA || {};
  var tpl = state.template;
  if (tpl.indexOf('infographic-') !== 0) return;
  if (typeof window.selectGeneralInfographic !== 'function') {
    console.warn('[QNA] switchGeneralInfographicLanguage: selectGeneralInfographic missing');
    return;
  }

  var isLtr = typeof Q.isLtrContent === 'function'
    ? Q.isLtrContent(targetLang)
    : String(targetLang || '').toLowerCase() === 'en';
  var target = isLtr
    ? (typeof Q.getGeneralLtrInfographicId === 'function' ? Q.getGeneralLtrInfographicId(tpl) : null)
    : (typeof Q.getGeneralRtlInfographicId === 'function' ? Q.getGeneralRtlInfographicId(tpl) : null);
  if (!target || target === tpl) return;

  var current = window.infographicValues || {};
  window.infographicValuesByTemplate = window.infographicValuesByTemplate || {};
  var saved = Object.assign({}, window.infographicValuesByTemplate[target] || {});
  ['image', 'imageScale', 'imageOffsetY'].forEach(function (key) {
    if (current[key] !== undefined && current[key] !== '') saved[key] = current[key];
  });
  window.infographicValuesByTemplate[target] = saved;

  window.selectGeneralInfographic(target);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.switchGeneralInfographicLanguage = switchGeneralInfographicLanguage;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = switchGeneralInfographicLanguage;
}
