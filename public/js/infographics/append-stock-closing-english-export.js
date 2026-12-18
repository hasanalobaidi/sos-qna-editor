window.QNA = window.QNA || {};

// Appends the companion English Instagram size (1080x1350) export item when exporting the
// main Arabic infographic-stock-closing template, ensuring English edition renders, archives,
// and downloads together with identical trading figures and translated company names.
// One function per file (Rule A1).
window.QNA.appendStockClosingEnglishExport = function appendStockClosingEnglishExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  var mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-stock-closing') return items;
  if (window.QNA && window.QNA.fixedEnglishSkippedFor && window.QNA.fixedEnglishSkippedFor === mainItem.template) return items; // v3.10.45 — edited English was skipped + warned; don't replace it with the automatic one
  if (items.some(function (item) { return item && item.template === 'infographic-stock-closing-en'; })) return items;

  var fields = mainItem.infographicFields || {};
  var translateCompany = window.QNA?.translateStockClosingCompanyToEnglish;

  // v3.10.42 (Claude) — no guessing: skip + warn when the date cannot be read.
  var Q = window.QNA || {};
  var dateEn = typeof Q.resolveCompanionEnglishDate === 'function'
    ? Q.resolveCompanionEnglishDate(fields.date, 'infographic-stock-closing-en') : '';

  var baseFilename = mainItem.filename || 'qna_stock_closing';
  var cleanBase = baseFilename.replace(/_story$/, '').replace(/_en$/, '');
  var enFilename = cleanBase + '_en';

  var enFields = {
    ...fields,
    date: dateEn || '',
    index: fields.index || '',
    change_points: fields.change_points || '',
    change_percent: fields.change_percent || '',
    volume: fields.volume || '',
    value: fields.value || '',
    trades: fields.trades || '',
    gainers_count: fields.gainers_count || '',
    losers_count: fields.losers_count || '',
    unchanged_count: fields.unchanged_count || ''
  };

  for (var i = 0; i < 5; i++) {
    var gKey = 'gainer_name_' + i;
    var gPctKey = 'gainer_pct_' + i;
    var lKey = 'loser_name_' + i;
    var lPctKey = 'loser_pct_' + i;

    var rawGName = fields[gKey] || '';
    var rawLName = fields[lKey] || '';

    enFields[gKey] = (typeof translateCompany === 'function') ? translateCompany(rawGName) : rawGName;
    enFields[gPctKey] = fields[gPctKey] || '';
    enFields[lKey] = (typeof translateCompany === 'function') ? translateCompany(rawLName) : rawLName;
    enFields[lPctKey] = fields[lPctKey] || '';
  }

  // v3.10.42 (Claude) — a company with no official English name stayed in Arabic on the English copy.
  // Now: skip + warn, naming the companies, so nothing Arabic or invented is published.
  var untranslated = [];
  var hasArabic = Q.hasArabicLetters;
  if (typeof hasArabic === 'function') {
    Object.keys(enFields).forEach(function (k) {
      if (!/^(gainer|loser)_(name|pct)_\d$|^(index|change_points|change_percent|volume|value|trades|gainers_count|losers_count|unchanged_count)$/.test(k)) return;
      if (hasArabic(enFields[k])) untranslated.push(String(enFields[k]).trim());
    });
  }
  if (!dateEn || untranslated.length) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('ختام البورصة', [
        !dateEn ? 'تعذّرت قراءة التاريخ' : '',
        untranslated.length ? 'لا يوجد اسم إنجليزي معتمد لـ: ' + untranslated.join('، ') : ''
      ]);
    }
    return items;
  }

  var englishItem = {
    ...mainItem,
    template: 'infographic-stock-closing-en',
    filename: enFilename,
    orientation: 'ltr',
    isStory: false,
    infographicFields: enFields
  };

  items.push(englishItem);
  return items;
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.QNA.appendStockClosingEnglishExport;
}
