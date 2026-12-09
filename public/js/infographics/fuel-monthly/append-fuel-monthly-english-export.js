// v3.14.87 — «أسعار الوقود» (الشهري): exporting the Arabic Instagram copy (infographic-fuel-monthly) also exports the
// English Instagram 1080×1350 (infographic-fuel-monthly-en): the same three prices and the month in English
// («December», as the artwork's «for October» — no year). No guessing (Rule C6): when the month cannot be read or a
// price is empty / not a number, the English copy is SKIPPED and the editor is warned (warnCompanionEnglishSkipped);
// the Arabic copy still exports. Exact ids only, never added twice. One function per file (Rule A1).

function appendFuelMonthlyEnglishExport(items) {
  if (!Array.isArray(items)) return items;
  const main = items.find(item => item && item.template === 'infographic-fuel-monthly');
  if (!main || items.some(item => item && item.template === 'infographic-fuel-monthly-en')) return items;
  const Q = window.QNA || {};
  const fields = main.infographicFields || {};
  const translate = Q.translateFuelPricesMonthToEnglish || window.translateFuelPricesMonthToEnglish;
  const monthFull = typeof translate === 'function' ? String(translate(String(fields.month || '')) || '') : '';
  const monthEn = (monthFull.match(/^(January|February|March|April|May|June|July|August|September|October|November|December)\b/) || [])[1] || '';
  const names = { price91: 'ممتاز 91', price95: 'سوبر 95', priceDiesel: 'ديزل' };
  const bad = Object.keys(names).filter(key => !/^\d+(\.\d+)?$/.test(String(fields[key] == null ? '' : fields[key]).trim())).map(key => names[key]);
  if (!monthEn || bad.length) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('أسعار الوقود', [
        !monthEn ? 'تعذّرت قراءة الشهر' : '',
        bad.length ? 'أسعار فارغة أو غير رقمية: ' + bad.join('، ') : ''
      ]);
    }
    return items;
  }
  items.push({ ...main, template: 'infographic-fuel-monthly-en',
    filename: String(main.filename || 'qna_fuel_monthly').replace(/_(story|en)$/, '') + '_en',
    orientation: 'ltr', isStory: false, infographicFields: { monthEn, price91: fields.price91, price95: fields.price95, priceDiesel: fields.priceDiesel } });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendFuelMonthlyEnglishExport = appendFuelMonthlyEnglishExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendFuelMonthlyEnglishExport;
