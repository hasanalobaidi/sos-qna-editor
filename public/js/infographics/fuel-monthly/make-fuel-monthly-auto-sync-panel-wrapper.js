// v3.14.87 — «أسعار الوقود» (الشهري): the renderInfographicsAutoSyncPanel that install-fuel-monthly-auto-sync-panel.js
// installs. On 'infographic-fuel-monthly' it mounts the SAME data card as the old «أسعار الوقود»
// (installFuelPricesPasteBar: QatarEnergy X / QNA article / paste, + renderFuelPricesSourcePanel); every other
// template goes to the previous renderer unchanged. v3.14.88: its X button pulls from QatarEnergy's X
// (fetchFuelMonthlyFromX) instead of «فحص». One function per file (Rule A1).

function makeFuelMonthlyAutoSyncPanelWrapper(original) {
  return function (container, templateId) {
    const id = templateId || (window.state && window.state.template) || '';
    if (id !== 'infographic-fuel-monthly') return original(container, templateId);
    if (!container) return undefined;
    container.style.display = '';
    if (container.querySelector('#qna-fuel-prices-paste-bar')) return undefined;
    container.replaceChildren();
    if (typeof window.QNA.installFuelPricesPasteBar === 'function') window.QNA.installFuelPricesPasteBar(container);
    else console.warn('[QNA] installFuelPricesPasteBar missing');
    if (typeof window.renderFuelPricesSourcePanel === 'function') window.renderFuelPricesSourcePanel(container);
    // v3.14.88 (Hasan): the X button PULLS from QatarEnergy's X account (was «فحص» → QNA first); only on this template.
    const oldX = container.querySelector('#qna-fuel-prices-x-btn');
    if (oldX && typeof window.QNA.fetchFuelMonthlyFromX === 'function') {
      const xBtn = oldX.cloneNode(false);
      xBtn.innerHTML = '⚡ جلب من حساب قطر للطاقة (منصة X)';
      xBtn.title = 'جلب آخر إعلان أسعار الوقود من حساب قطر للطاقة الرسمي على X وقراءة الأسعار من صورة المنشور وتعبئة الحقول';
      oldX.replaceWith(xBtn);
      xBtn.addEventListener('click', function () {
        window.QNA.fetchFuelMonthlyFromX(xBtn, container.querySelector('#qna-fuel-prices-paste-input'), container.querySelector('#qna-fuel-prices-status-box'), container);
      });
    }
    return undefined;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeFuelMonthlyAutoSyncPanelWrapper = makeFuelMonthlyAutoSyncPanelWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeFuelMonthlyAutoSyncPanelWrapper;
