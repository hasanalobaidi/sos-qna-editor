// v3.12.96 — «أسعار المعادن اليوم»: exporting the Arabic Instagram copy (infographic-metals-daily) also exports the
// English Instagram 1080×1350 (infographic-metals-daily-en): the same six prices and three changes (the English page
// writes a change as «- 0.56»), the date translated from the Arabic date (resolveCompanionEnglishDate — the day name
// must match the date). No guessing (Rule C6): when the date cannot be read, a price is empty / still the placeholder /
// contains Arabic text, or a change has no number, the English copy is SKIPPED and the editor is warned
// (warnCompanionEnglishSkipped); the Arabic copies still export. Exact ids only, never added twice.
// One function per file (Rule A1).

function appendMetalsDailyEnglishExport(items) {
  if (!Array.isArray(items)) return items;
  const main = items.find(item => item && item.template === 'infographic-metals-daily');
  if (!main || items.some(item => item && item.template === 'infographic-metals-daily-en')) return items;
  const Q = window.QNA || {};
  const fields = main.infographicFields || {};
  const dateEn = typeof Q.resolveCompanionEnglishDate === 'function'
    ? Q.resolveCompanionEnglishDate(fields.date, 'infographic-metals-daily-en') : '';
  const bad = [];
  for (const i of ['1', '2', '0']) {
    for (const key of ['buy' + i, 'sell' + i]) {
      const value = String(fields[key] == null ? '' : fields[key]).trim();
      if (!value || /^[0.,\s]+$/.test(value) || /[؀-ۿ]/.test(value)) bad.push(key);
    }
    const change = String(fields['change' + i] == null ? '' : fields['change' + i]).trim();
    if (!/\d/.test(change) || /[؀-ۿ]/.test(change)) bad.push('change' + i);
  }
  if (!dateEn || bad.length) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('أسعار المعادن اليوم', [
        !dateEn ? 'تعذّرت قراءة التاريخ' : '',
        bad.length ? 'قيم فارغة أو غير مكتملة: ' + bad.join('، ') : ''
      ]);
    }
    return items;
  }
  items.push({ ...main, template: 'infographic-metals-daily-en',
    filename: String(main.filename || 'qna_metals_daily').replace(/_(story|en)$/, '') + '_en',
    orientation: 'ltr', isStory: false, infographicFields: { ...fields, date: dateEn } });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendMetalsDailyEnglishExport = appendMetalsDailyEnglishExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendMetalsDailyEnglishExport;
