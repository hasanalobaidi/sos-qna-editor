// v3.14.138 — «افتتاح البورصة» / «افتتاحية البورصة»: fills the values the QNA article gives, marks every value
// it does NOT give (never guessed), and tells the editor in the status box when the QNA article is wrong or
// incomplete, so they can check / fix it before export:
//  - a value missing from the article → red field + «خبر قنا لا يتضمن …» (yellow status box);
//  - points written «بالمئة» instead of «نقطة» but matching index × percent → filled + yellow warning.
// Returns { count, missing } — missing = keys left empty. Used by the QNA fetch button and the paste button.
// One function per file (QNA rule).

function applyStockOpeningArticleWithNotice(parsed, container, statusDiv, headText) {
  var KEYS = ['direction', 'change', 'index', 'sector0', 'sector1', 'sector2', 'sector3', 'sector4', 'sector5', 'sector6'];
  var missing = KEYS.filter(function(k) { return parsed[k] === undefined || parsed[k] === null || parsed[k] === ''; });
  var applied = (window.QNA && typeof window.QNA.applyStockOpeningData === 'function')
    ? window.QNA.applyStockOpeningData(parsed, container) : null;
  var count = applied && applied.count ? applied.count : 0;
  var names = (window.QNA && typeof window.QNA.markStockOpeningMissingFields === 'function')
    ? window.QNA.markStockOpeningMissingFields(missing, container) : [];

  var warnings = [];
  if (parsed.changeFromPercentTypo) {
    warnings.push('⚠ خطأ في خبر قنا: كُتب عدد النقاط «' + parsed.changeFromPercentTypo + '» بدل «نقطة». اعتُمد ' + parsed.change
      + ' نقطة لأنه يطابق مستوى المؤشر ونسبة التغير — تحقق منه في الخبر قبل التصدير.');
  }
  if (names.length) {
    warnings.push('⚠ خبر قنا ناقص: لا يتضمن ' + names.join('، ') + '. الحقول المؤشرة بالأحمر فارغة — أدخلها يدوياً من الخبر أو المصدر الرسمي قبل التصدير.');
  }

  if (statusDiv) {
    statusDiv.style.display = 'block';
    statusDiv.style.background = warnings.length ? '#fff3cd' : '#e6f7ec';
    statusDiv.style.color = warnings.length ? '#664d03' : '#0e703c';
    statusDiv.style.whiteSpace = 'pre-line';
    statusDiv.textContent = (headText ? headText + '\n' : '') + (warnings.length ? warnings.join('\n') : 'تمت تعبئة جميع الحقول من الخبر آلياً.');
  }
  return { count: count, missing: missing };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyStockOpeningArticleWithNotice = applyStockOpeningArticleWithNotice;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyStockOpeningArticleWithNotice;
}
