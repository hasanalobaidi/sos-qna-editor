window.QNA = window.QNA || {};

// Appends the companion English Instagram size (1080x1080) export item when exporting the
// main Arabic infographic-fuel-prices template, translating month and summary to English.
// One function per file (QNA rule).
window.QNA.appendFuelPricesEnglishExport = function appendFuelPricesEnglishExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  const mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-fuel-prices') return items;
  if (window.QNA && window.QNA.fixedEnglishSkippedFor && window.QNA.fixedEnglishSkippedFor === mainItem.template) return items; // v3.10.45 — edited English was skipped + warned; don't replace it with the automatic one
  if (items.some(item => item && item.template === 'infographic-fuel-prices-en')) return items;

  const fields = mainItem.infographicFields || {};
  // v3.10.24 — no invented fallbacks ("April 2026", "Diesel prices remained stable."): if the English
  // month or summary cannot be produced reliably, the English copy is SKIPPED and the editor is warned;
  // the Arabic 1080×1080 and Story copies export normally.
  const translateMonth = window.QNA?.translateFuelPricesMonthToEnglish;
  const translateSummary = window.QNA?.translateFuelPricesSummaryToEnglish;
  const monthEn = (fields.monthEn && String(fields.monthEn).trim())
    ? String(fields.monthEn).trim()
    : (typeof translateMonth === 'function' ? String(translateMonth(fields.month) || '').trim() : '');
  const summaryEn = (fields.summaryEn && String(fields.summaryEn).trim())
    ? String(fields.summaryEn).trim()
    : (typeof translateSummary === 'function' ? String(translateSummary(fields.summary) || '').trim() : '');

  if (!monthEn || !summaryEn) {
    const missing = [!monthEn ? 'month' : '', !summaryEn ? 'summary' : ''].filter(Boolean);
    if (typeof window.QNA?.warnFuelPricesEnglishSkipped === 'function') {
      window.QNA.warnFuelPricesEnglishSkipped(missing);
    }
    return items;
  }

  const baseFilename = mainItem.filename || 'qna_fuel_prices';
  const enFilename = baseFilename.endsWith('_en') ? baseFilename : `${baseFilename}_en`;

  const englishItem = {
    ...mainItem,
    template: 'infographic-fuel-prices-en',
    filename: enFilename,
    orientation: 'ltr',
    isStory: false,
    infographicFields: {
      ...fields,
      monthEn: monthEn,
      summaryEn: summaryEn,
      price95: fields.price95 || '',
      price91: fields.price91 || '',
      priceDiesel: fields.priceDiesel || ''
    }
  };

  items.push(englishItem);
  return items;
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.QNA.appendFuelPricesEnglishExport;
}
