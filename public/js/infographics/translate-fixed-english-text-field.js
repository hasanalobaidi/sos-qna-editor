// v3.10.45 — Automatic English for ONE linked text field of an English الثوابت template, from the
// Arabic values. Returns '' when it cannot be produced reliably (never Arabic, never a default).
// Linked text fields: stock closing company names, stock opening movement word, fuel month and summary.
// Returns null when the field is not a linked text field (the editor's English text is kept as typed).
// One function per file (Rule A1).

function translateFixedEnglishTextField(enTemplateId, key, arabic) {
  var Q = (typeof window !== 'undefined' && window.QNA) || {};
  var a = arabic || {};
  var clean = function (v) {
    var s = String(v == null ? '' : v).trim();
    return (!s || /[؀-ۿ]/.test(s)) ? '' : s;
  };
  if (enTemplateId === 'infographic-stock-closing-en' && /^(gainer|loser)_name_\d$/.test(key)) {
    if (!String(a[key] || '').trim()) return '';
    return clean(typeof Q.translateStockClosingCompanyToEnglish === 'function' ? Q.translateStockClosingCompanyToEnglish(a[key]) : '');
  }
  if (enTemplateId === 'infographic-stock-opening-story-en' && key === 'direction') {
    return clean(typeof Q.detectStockOpeningDirectionEn === 'function' ? Q.detectStockOpeningDirectionEn(a.direction, a.change) : '');
  }
  if (enTemplateId === 'infographic-fuel-prices-en' && key === 'monthEn') {
    return clean(typeof Q.translateFuelPricesMonthToEnglish === 'function' ? Q.translateFuelPricesMonthToEnglish(a.month) : '');
  }
  if (enTemplateId === 'infographic-fuel-prices-en' && key === 'summaryEn') {
    return clean(typeof Q.translateFuelPricesSummaryToEnglish === 'function' ? Q.translateFuelPricesSummaryToEnglish(a.summary) : '');
  }
  return null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.translateFixedEnglishTextField = translateFixedEnglishTextField;
}
if (typeof module !== 'undefined' && module.exports) module.exports = translateFixedEnglishTextField;
