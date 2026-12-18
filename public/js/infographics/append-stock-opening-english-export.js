window.QNA = window.QNA || {};

// Appends the companion English Story size (1080x1920) export item when exporting the
// main Arabic infographic-stock-opening template, ensuring English Story renders, archives,
// and downloads together with identical daily index and sector performance.
// One function per file (Rule A1).
window.QNA.appendStockOpeningEnglishExport = function appendStockOpeningEnglishExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  var mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-stock-opening') return items;
  if (window.QNA && window.QNA.fixedEnglishSkippedFor && window.QNA.fixedEnglishSkippedFor === mainItem.template) return items; // v3.10.45 — edited English was skipped + warned; don't replace it with the automatic one
  if (items.some(function (item) { return item && item.template === 'infographic-stock-opening-story-en'; })) return items;

  var fields = mainItem.infographicFields || {};
  // v3.10.42 (Claude) — no guessing: skip + warn when the date or the movement word cannot be read,
  // or a number still contains Arabic text.
  var Q = window.QNA || {};
  var dateEn = typeof Q.resolveCompanionEnglishDate === 'function'
    ? Q.resolveCompanionEnglishDate(fields.date, 'infographic-stock-opening-story-en') : '';
  var baseFilename = mainItem.filename || 'qna_stock_opening';
  var cleanBase = baseFilename.replace(/_story$/, '').replace(/_en$/, '');
  var enFilename = cleanBase + '_story_en';

  var rawChg = String(fields.change || '').trim();
  var cleanChange = rawChg.replace(/[-+\u2212]/g, '').trim();
  var dirEn = typeof Q.detectStockOpeningDirectionEn === 'function'
    ? Q.detectStockOpeningDirectionEn(fields.direction, rawChg) : '';
  var numberKeys = ['change', 'index', 'sector0', 'sector1', 'sector2', 'sector3', 'sector4', 'sector5', 'sector6'];
  var arabicNumber = typeof Q.hasArabicLetters === 'function' && numberKeys.some(function (k) {
    return Q.hasArabicLetters(fields[k]);
  });
  if (!dateEn || !dirEn || arabicNumber) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('افتتاحية البورصة', [
        !dateEn ? 'تعذّرت قراءة التاريخ' : '',
        !dirEn ? 'تعذّر تحديد الحركة (ربح / خسر)' : '',
        arabicNumber ? 'أحد الأرقام يحتوي على نص عربي' : ''
      ]);
    }
    return items;
  }

  var englishItem = {
    ...mainItem,
    template: 'infographic-stock-opening-story-en',
    filename: enFilename,
    orientation: 'ltr',
    isStory: true,
    infographicFields: {
      ...fields,
      date: dateEn || '',
      direction: dirEn,
      change: cleanChange || fields.change || '',
      index: fields.index || '',
      sector0: fields.sector0 || '',
      sector1: fields.sector1 || '',
      sector2: fields.sector2 || '',
      sector3: fields.sector3 || '',
      sector4: fields.sector4 || '',
      sector5: fields.sector5 || '',
      sector6: fields.sector6 || ''
    }
  };

  items.push(englishItem);
  return items;
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.QNA.appendStockOpeningEnglishExport;
}
