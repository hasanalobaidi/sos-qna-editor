// v3.09.78 — Date-linked automatic data synchronizer for daily infographics.
// Fetches official QNA bulletins matching the selected date and updates template fields.
// One function per file (QNA rule).

var _infographicSyncSequence = 0;

async function syncInfographicDataByDate(targetDateStr) {
  if (typeof window === 'undefined') return;

  var template = (window.state && window.state.template) || '';
  if (!template) return;

  var dateStr = targetDateStr;
  if (!dateStr && window.QNA && typeof window.QNA.getSelectedInfographicIsoDate === 'function') {
    dateStr = window.QNA.getSelectedInfographicIsoDate();
  }
  if (!dateStr) return;

  var thisSeq = ++_infographicSyncSequence;
  var container = document.getElementById('fieldsContainer') || document.body;

  // Check which date-linked infographic is currently active
  if (template === 'infographic-stock-opening') {
    var qnaBtn = document.getElementById('qna-stock-opening-qna-btn');
    var pasteBox = document.getElementById('qna-stock-opening-paste-input');
    var statusDiv = document.getElementById('qna-stock-opening-status-box');

    if (window.QNA && typeof window.QNA.fetchQnaStockArticleClient === 'function') {
      window.QNA.fetchQnaStockArticleClient('opening', qnaBtn, pasteBox, statusDiv, container, dateStr);
    }
  } else if (template === 'infographic-stock-closing') {
    var qnaCloseBtn = document.getElementById('qna-stock-closing-qna-btn');
    var pasteCloseBox = document.getElementById('qna-stock-closing-paste-input');
    var statusCloseDiv = document.getElementById('qna-stock-closing-status-box');

    if (window.QNA && typeof window.QNA.fetchQnaStockArticleClient === 'function') {
      window.QNA.fetchQnaStockArticleClient('closing', qnaCloseBtn, pasteCloseBox, statusCloseDiv, container, dateStr);
    }
  } else if (template === 'infographic-daily-currency' || template === 'infographic-currency-rates') {
    var currBtn = document.getElementById('qna-currency-rates-qna-btn');
    var currPasteBox = document.getElementById('qna-currency-rates-paste-input');
    var currStatusDiv = document.getElementById('qna-currency-rates-status-box');

    if (window.QNA && typeof window.QNA.fetchCurrencyRatesAutoClient === 'function') {
      window.QNA.fetchCurrencyRatesAutoClient('qna', currBtn, currPasteBox, currStatusDiv, container, dateStr);
    }
  } else if (template === 'infographic-metal-prices') {
    var metalBtn = document.getElementById('qna-metal-prices-qna-btn');
    var metalPasteBox = document.getElementById('qna-metal-prices-paste-input');
    var metalStatusDiv = document.getElementById('qna-metal-prices-status-box');

    if (window.QNA && typeof window.QNA.fetchMetalPricesAutoClient === 'function') {
      window.QNA.fetchMetalPricesAutoClient('qna', metalBtn, metalPasteBox, metalStatusDiv, container, dateStr);
    }
  } else if (template === 'infographic-fuel-prices') {
    var fuelBtn = document.getElementById('qna-fuel-prices-qna-btn');
    var fuelPasteBox = document.getElementById('qna-fuel-prices-paste-input');
    var fuelStatusDiv = document.getElementById('qna-fuel-prices-status-box');

    if (window.QNA && typeof window.QNA.fetchFuelPricesAutoClient === 'function') {
      window.QNA.fetchFuelPricesAutoClient('qna', fuelBtn, fuelPasteBox, fuelStatusDiv, container, dateStr);
    }
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncInfographicDataByDate = syncInfographicDataByDate;
  window.syncInfographicDataByDate = syncInfographicDataByDate;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = syncInfographicDataByDate;
}
