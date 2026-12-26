// v3.14.152 — «أسعار المعادن في الأسبوع»: the nine numbers of the English view («Weekly Metal Prices») copied into the Arabic
// copy's values — prices as they are (Latin digits, the Arabic page uses them too), changes back in Arabic order
// (to-metals-weekly-arabic-pct.js). Headline and week line stay the Arabic ones. An empty English box keeps the Arabic value.
// Returns a NEW object (the inputs are not changed). One function per file (Rule A1).

function copyMetalsWeeklyEnNumbersToArabic(enValues, arValues) {
  const node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  const Q = (typeof window !== 'undefined' && window.QNA) || {};
  const toPct = typeof Q.toMetalsWeeklyArabicPct === 'function' ? Q.toMetalsWeeklyArabicPct
    : (node ? require('./to-metals-weekly-arabic-pct.js') : (v => v));
  const en = enValues || {};
  const out = Object.assign({}, arValues || {});
  for (const k of ['1', '2', '0']) {
    for (const key of ['start' + k, 'end' + k]) {
      const value = String(en[key] == null ? '' : en[key]).trim();
      if (value) out[key] = value;
    }
    const pct = String(en['pct' + k] == null ? '' : en['pct' + k]).trim();
    if (pct) out['pct' + k] = toPct(pct);
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.copyMetalsWeeklyEnNumbersToArabic = copyMetalsWeeklyEnNumbersToArabic;
}
if (typeof module !== 'undefined' && module.exports) module.exports = copyMetalsWeeklyEnNumbersToArabic;
