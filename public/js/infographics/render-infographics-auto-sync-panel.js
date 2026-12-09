// v3.09.80 — Unified Auto Data Sync panel renderer for infographics (placed on the right side below submenus & date).
// Renders the appropriate live bar, auto-update toolbar, or official bulletin paste card for the active infographic.
// One function per file (QNA rule).

function renderInfographicsAutoSyncPanel(container, templateId) {
  if (!container) return;

  var id = templateId || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  if (!id) {
    container.style.display = 'none';
    container.replaceChildren();
    return;
  }

  // Check if active template is supported by auto data sync
  var isClosing = (id === 'infographic-stock-closing');
  var isOpening = (id === 'infographic-stock-opening');
  var isCurrency = (id === 'infographic-daily-currency' || id === 'infographic-currency-rates');
  var isMetals = (id === 'infographic-metal-prices');
  var isFuel = (id === 'infographic-fuel-prices');
  var isPrayer = (id === 'infographic-prayer-times');

  if (!isClosing && !isOpening && !isCurrency && !isMetals && !isFuel && !isPrayer) {
    container.style.display = 'none';
    container.replaceChildren();
    return;
  }

  container.style.display = '';

  // Avoid duplicate re-mounting if correct panel is already present
  if (isClosing && container.querySelector('#qna-stock-closing-live-bar')) return;
  if (isOpening && container.querySelector('#qna-stock-opening-live-bar')) return;
  if (isCurrency && container.querySelector('#qna-currency-rates-paste-bar')) return;
  if (isMetals && container.querySelector('#qna-metal-prices-paste-bar')) return;
  if (isFuel && container.querySelector('#qna-fuel-prices-paste-bar')) return;
  if (isPrayer && container.querySelector('.prayer-sync-card')) return;

  container.replaceChildren();

  if (isClosing && window.QNA && typeof window.QNA.installStockClosingLiveBar === 'function') {
    window.QNA.installStockClosingLiveBar(container);
  } else if (isOpening && window.QNA && typeof window.QNA.installStockOpeningLiveBar === 'function') {
    window.QNA.installStockOpeningLiveBar(container);
  } else if (isCurrency && window.QNA && typeof window.QNA.installCurrencyRatesPasteBar === 'function') {
    window.QNA.installCurrencyRatesPasteBar(container);
  } else if (isMetals && window.QNA && typeof window.QNA.installMetalPricesPasteBar === 'function') {
    window.QNA.installMetalPricesPasteBar(container);
  } else if (isFuel) {
    if (window.QNA && typeof window.QNA.installFuelPricesPasteBar === 'function') {
      window.QNA.installFuelPricesPasteBar(container);
    }
    if (typeof window.renderFuelPricesSourcePanel === 'function') {
      window.renderFuelPricesSourcePanel(container);
    }
  } else if (isPrayer && typeof window.renderPrayerSyncControls === 'function') {
    window.renderPrayerSyncControls(container);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicsAutoSyncPanel = renderInfographicsAutoSyncPanel;
  window.renderInfographicsAutoSyncPanel = renderInfographicsAutoSyncPanel;
}
if (typeof module !== 'undefined') {
  module.exports = renderInfographicsAutoSyncPanel;
}
