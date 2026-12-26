window.QNA = window.QNA || {};

// Keeps «✂️ إزالة الخلفية» buttons on infographic image slots, which are re-drawn on every template change.
window.QNA.installPortraitCutoutButtons = function installPortraitCutoutButtons() {
  if (window.QNA.portraitCutoutObserver) return;
  const target = document.getElementById('generalInfographicsSection') || document.body;
  window.QNA.addPortraitCutoutButtons(target);
  window.QNA.portraitCutoutObserver = new MutationObserver(() => window.QNA.addPortraitCutoutButtons(target));
  window.QNA.portraitCutoutObserver.observe(target, { childList: true, subtree: true });
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', window.QNA.installPortraitCutoutButtons);
else window.QNA.installPortraitCutoutButtons();
