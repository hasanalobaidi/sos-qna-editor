function syncFixedInfographicFieldsOnLanguageSwitch(fromTemplateId, toTemplateId) {
  if (!fromTemplateId || !toTemplateId || typeof window === 'undefined') return;
  window.infographicValuesByTemplate = window.infographicValuesByTemplate || {};
  var Q = window.QNA || {};

  var isFromEn = (typeof Q.isEnglishFixedTemplate === 'function')
    ? Q.isEnglishFixedTemplate(fromTemplateId)
    : /-(?:en|story-en)$/.test(fromTemplateId);
  var isToEn = (typeof Q.isEnglishFixedTemplate === 'function')
    ? Q.isEnglishFixedTemplate(toTemplateId)
    : /-(?:en|story-en)$/.test(toTemplateId);

  // v3.10.45 (Claude) — the template being left is the one on screen: its LIVE values are the current ones
  // (the stored copy is from the last time it was left, so it can be older).
  var isOnScreen = window.state && window.state.template === fromTemplateId && window.infographicValues;
  var fromValues = (isOnScreen ? window.infographicValues : window.infographicValuesByTemplate[fromTemplateId]) || window.infographicValues || {};
  var toValues = window.infographicValuesByTemplate[toTemplateId] || {};

  if (!isFromEn && isToEn) {
    // Switching Arabic -> English.
    // v3.10.45 (Claude) — numbers and date always follow the CURRENT Arabic post; linked text (company names,
    // movement, fuel month/summary) keeps the editor's English only while its Arabic source is unchanged;
    // nothing is guessed (no default "Gains", no Arabic names) — an unknown value stays empty for the editor.
    // Gemini v3.10.44 kept older English numbers once the English was edited and defaulted the movement to "Gains".
    if (typeof Q.resolveEditedEnglishFixedFields === 'function') {
      toValues = Q.resolveEditedEnglishFixedFields(toTemplateId, fromValues, toValues).fields;
    }
    if (typeof Q.snapshotFixedEnglishArabicSource === 'function') {
      Q.snapshotFixedEnglishArabicSource(toTemplateId, fromValues);
    }
    window.infographicValuesByTemplate[toTemplateId] = toValues;
  } else if (isFromEn && !isToEn) {
    // Switching English -> Arabic: numbers stay linked
    var numberFields = [
      'buy0', 'sell0', 'buy1', 'sell1', 'buy2', 'sell2',
      'change', 'index', 'sector0', 'sector1', 'sector2', 'sector3', 'sector4', 'sector5', 'sector6',
      'change_points', 'change_percent', 'volume', 'value', 'trades', 'gainers_count', 'losers_count', 'unchanged_count',
      'gainer_pct_0', 'gainer_pct_1', 'gainer_pct_2', 'gainer_pct_3', 'gainer_pct_4',
      'loser_pct_0', 'loser_pct_1', 'loser_pct_2', 'loser_pct_3', 'loser_pct_4',
      'price95', 'price91', 'priceDiesel'
    ];
    numberFields.forEach(function (k) {
      if (fromValues[k] !== undefined && fromValues[k] !== '') {
        // v3.10.51 (Claude) — numbers typed on the English (LTR) view go back in Arabic order («-0.07%» → «0.07- %»).
        // Unchanged numbers (the English is just the Arabic number in LTR order) keep the Arabic text as it was.
        var sameNumber = typeof Q.formatFixedEnglishNumber === 'function' && toValues[k] !== undefined &&
          Q.formatFixedEnglishNumber(fromTemplateId, k, toValues[k]) === Q.formatFixedEnglishNumber(fromTemplateId, k, fromValues[k]);
        if (!sameNumber) {
          toValues[k] = (typeof Q.formatFixedArabicNumber === 'function') ? Q.formatFixedArabicNumber(toTemplateId, k, fromValues[k]) : fromValues[k];
        }
      }
    });
    window.infographicValuesByTemplate[toTemplateId] = toValues;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncFixedInfographicFieldsOnLanguageSwitch = syncFixedInfographicFieldsOnLanguageSwitch;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = syncFixedInfographicFieldsOnLanguageSwitch;
}
