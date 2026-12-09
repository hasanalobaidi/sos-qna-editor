window.QNA = window.QNA || {};

// Appends the companion English Instagram size (1080x1350) export item when exporting the
// main Arabic infographic-metal-prices template, ensuring English edition renders, archives,
// and downloads together with identical daily figures.
// One function per file (Rule A1).
window.QNA.appendMetalPricesEnglishExport = function appendMetalPricesEnglishExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  var mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-metal-prices') return items;
  if (window.QNA && window.QNA.fixedEnglishSkippedFor && window.QNA.fixedEnglishSkippedFor === mainItem.template) return items; // v3.10.45 — edited English was skipped + warned; don't replace it with the automatic one
  if (items.some(function (item) { return item && item.template === 'infographic-metal-prices-en'; })) return items;

  var fields = mainItem.infographicFields || {};
  // v3.10.42 (Claude) — no guessing: the English copy is SKIPPED (and the editor warned) when the date
  // cannot be read or a price is empty / still the 0000 placeholder / contains Arabic text.
  var Q = window.QNA || {};
  var dateEn = typeof Q.resolveCompanionEnglishDate === 'function'
    ? Q.resolveCompanionEnglishDate(fields.date, 'infographic-metal-prices-en') : '';
  var priceKeys = ['buy1', 'sell1', 'buy0', 'sell0', 'buy2', 'sell2'];
  var badPrice = priceKeys.some(function (k) {
    var v = String(fields[k] == null ? '' : fields[k]).trim();
    return !v || /^[0.,\s]+$/.test(v) || (typeof Q.hasArabicLetters === 'function' && Q.hasArabicLetters(v));
  });
  if (!dateEn || badPrice) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('أسعار المعادن', [
        !dateEn ? 'تعذّرت قراءة التاريخ' : '',
        badPrice ? 'أحد الأسعار فارغ أو غير مكتمل' : ''
      ]);
    }
    return items;
  }

  var baseFilename = mainItem.filename || 'qna_metal_prices';
  var cleanBase = baseFilename.replace(/_story$/, '').replace(/_en$/, '');
  var enFilename = cleanBase + '_en';

  var englishItem = {
    ...mainItem,
    template: 'infographic-metal-prices-en',
    filename: enFilename,
    orientation: 'ltr',
    isStory: false,
    infographicFields: {
      ...fields,
      date: dateEn || '',
      buy0: fields.buy0 || '',
      sell0: fields.sell0 || '',
      buy1: fields.buy1 || '',
      sell1: fields.sell1 || '',
      buy2: fields.buy2 || '',
      sell2: fields.sell2 || ''
    }
  };

  items.push(englishItem);
  return items;
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.QNA.appendMetalPricesEnglishExport;
}
