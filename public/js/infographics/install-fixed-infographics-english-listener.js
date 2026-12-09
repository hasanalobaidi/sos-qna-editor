function installFixedInfographicsEnglishListener() {
  if (typeof document === 'undefined') return;
  if (window.fixedInfographicsEnglishListenerInstalled) return;
  window.fixedInfographicsEnglishListenerInstalled = true;

  document.addEventListener('input', function (event) {
    var target = event.target;
    if (!target || !target.dataset || !target.dataset.field) return;
    var tpl = (window.state && window.state.template) || '';
    var isEn = (window.QNA && typeof window.QNA.isEnglishFixedTemplate === 'function')
      ? window.QNA.isEnglishFixedTemplate(tpl)
      : /-(?:en|story-en)$/.test(tpl);
    if (!isEn) return;

    if (window.QNA && typeof window.QNA.markFixedInfographicEnglishEdited === 'function') {
      window.QNA.markFixedInfographicEnglishEdited(tpl, target.dataset.field);
    }
  }, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installFixedInfographicsEnglishListener = installFixedInfographicsEnglishListener;
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', installFixedInfographicsEnglishListener);
    } else {
      installFixedInfographicsEnglishListener();
    }
  }
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = installFixedInfographicsEnglishListener;
}
