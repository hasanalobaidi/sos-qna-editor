// v3.12.95 — «أسعار أهم العملات»: exporting the Arabic Instagram copy (infographic-currencies-daily) also exports the
// English Instagram 1080×1350 (infographic-currencies-daily-en): the same eighteen prices, the date translated from
// the Arabic date (resolveCompanionEnglishDate — the day name must match the date). No guessing (Rule C6): when the
// date cannot be read or a price is empty / still the 0.00000 placeholder / contains Arabic text, the English copy is
// SKIPPED and the editor is warned (warnCompanionEnglishSkipped); the Arabic copies still export.
// Exact ids only; an English copy already in the list is not added twice. One function per file (Rule A1).

function appendCurrenciesDailyEnglishExport(items) {
  if (!Array.isArray(items)) return items;
  const main = items.find(item => item && item.template === 'infographic-currencies-daily');
  if (!main || items.some(item => item && item.template === 'infographic-currencies-daily-en')) return items;
  const Q = window.QNA || {};
  const fields = main.infographicFields || {};
  const dateEn = typeof Q.resolveCompanionEnglishDate === 'function'
    ? Q.resolveCompanionEnglishDate(fields.date, 'infographic-currencies-daily-en') : '';
  const bad = [];
  for (const code of ['usd', 'eur', 'gbp', 'sar', 'try', 'egp', 'inr', 'cny', 'jpy']) {
    for (const key of ['sell_' + code, 'buy_' + code]) {
      const value = String(fields[key] == null ? '' : fields[key]).trim();
      if (!value || /^[0.,\s]+$/.test(value) || /[؀-ۿ]/.test(value)) bad.push(key);
    }
  }
  if (!dateEn || bad.length) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('أسعار أهم العملات', [
        !dateEn ? 'تعذّرت قراءة التاريخ' : '',
        bad.length ? 'أسعار فارغة أو غير مكتملة: ' + bad.join('، ') : ''
      ]);
    }
    return items;
  }
  items.push({ ...main, template: 'infographic-currencies-daily-en',
    filename: String(main.filename || 'qna_currencies_daily').replace(/_(story|en)$/, '') + '_en',
    orientation: 'ltr', isStory: false, infographicFields: { ...fields, date: dateEn } });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendCurrenciesDailyEnglishExport = appendCurrenciesDailyEnglishExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendCurrenciesDailyEnglishExport;
