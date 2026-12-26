// v3.12.11 — «أسعار المعادن اليوم»: the renderInfographicsAutoSyncPanel that
// install-metals-daily-auto-sync-panel.js installs. On «أسعار المعادن اليوم» it mounts the SAME card as
// «أسعار المعادن» (installMetalPricesPasteBar); every other template goes to the previous renderer unchanged.
// One function per file (Rule A1).

function makeMetalsDailyAutoSyncPanelWrapper(original) {
  return function (container, templateId) {
    const id = templateId || (window.state && window.state.template) || '';
    if (id !== 'infographic-metals-daily') return original(container, templateId);
    if (!container) return undefined;
    container.style.display = '';
    if (container.querySelector('#qna-metal-prices-paste-bar')) return undefined;
    container.replaceChildren();
    if (typeof window.QNA.installMetalPricesPasteBar === 'function') window.QNA.installMetalPricesPasteBar(container);
    else console.warn('[QNA] installMetalPricesPasteBar missing');
    return undefined;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeMetalsDailyAutoSyncPanelWrapper = makeMetalsDailyAutoSyncPanelWrapper;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeMetalsDailyAutoSyncPanelWrapper;
