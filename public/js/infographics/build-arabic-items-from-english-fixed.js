// v3.10.45 — «جميع اللغات والمقاسات المرتبطة» chosen on the ENGLISH view of a الثوابت infographic:
// turns the export list into the Arabic main item (Arabic values + the numbers as they are now), so the
// usual appenders add the Arabic Story size and the English copy — exactly like exporting from Arabic.
// The English on screen is stored and marked edited, so it is the English copy that exports (through the
// v3.10.45 linked checks). Returns the new items array, or the original one (English only) when the Arabic
// data is not available. One function per file (Rule A1).

function buildArabicItemsFromEnglishFixed(items, state) {
  var Q = (typeof window !== 'undefined' && window.QNA) || {};
  if (!Array.isArray(items) || !items[0] || !state) return items;
  var enId = state.template;
  var arId = typeof Q.getBaseArabicTemplateId === 'function' ? Q.getBaseArabicTemplateId(enId) : null;
  var store = window.infographicValuesByTemplate || {};
  var arValues = arId ? store[arId] : null;
  if (!arId || !arValues) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('النسخة العربية', ['لا توجد بيانات عربية لهذا القالب، فتم تصدير النسخة الإنجليزية فقط']);
    }
    return items;
  }
  var enFields = Object.assign({}, items[0].infographicFields || {});
  store[enId] = Object.assign({}, enFields);
  window.infographicValuesByTemplate = store;
  if (typeof Q.markFixedInfographicEnglishEdited === 'function') Q.markFixedInfographicEnglishEdited(enId, '*');

  var arFields = Object.assign({}, arValues);
  (typeof Q.getFixedEnglishNumberKeys === 'function' ? Q.getFixedEnglishNumberKeys(enId) : []).forEach(function (k) {
    if (enFields[k] === undefined || String(enFields[k]).trim() === '') return;
    // v3.10.55 (bug fix) — the English numbers are in LTR order since v3.10.51; the Arabic files must keep
    // Arabic order («0.07- %», «9,238»), not «-0.07%» / «9238».
    arFields[k] = typeof Q.getArabicNumberFromEnglish === 'function' ? Q.getArabicNumberFromEnglish(arId, enId, k, enFields[k], arFields[k]) : enFields[k];
  });
  store[arId] = Object.assign({}, arFields);

  var arItem = Object.assign({}, items[0], {
    template: arId,
    contentLang: 'ar',
    isStory: false,
    infographicFields: arFields,
    filename: String(items[0].filename || ('qna_' + arId.replace(/^infographic-/, ''))).replace(/_story$/, '').replace(/_en$/, '')
  });
  delete arItem.orientation;
  return [arItem];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildArabicItemsFromEnglishFixed = buildArabicItemsFromEnglishFixed;
}
if (typeof module !== 'undefined' && module.exports) module.exports = buildArabicItemsFromEnglishFixed;
