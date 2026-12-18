// v3.10.51 — The reverse of formatFixedEnglishNumber: when a number edited on the English (LTR) view is
// copied back to the Arabic الثوابت post, write it the way the Arabic template expects it:
//   «ختام البورصة»  change_points «-103.500» → «103.500-», change_percent «-1.100%» → «%1.100-»,
//                   gainers / losers keep «+3.226» / «-4.706» (that is how the exchange feed writes them)
//   «افتتاحية البورصة» sectors «-0.07%» → «0.07- %», «0.58%» → «0.58 %»
// Every other field, and anything that is not a plain number, is returned unchanged.
// One function per file (Rule A1).

function formatFixedArabicNumber(arTemplateId, key, value) {
  if (value == null) return value;
  var original = String(value);
  var s = original.replace(/[‎‏‪-‮⁦-⁩]/g, '').replace(/−/g, '-').trim();
  if (!s || !/^[-+%\s]*\d[\d,]*(?:\.\d+)?[-+%\s]*$/.test(s)) return original;
  var digits = s.match(/\d[\d,]*(?:\.\d+)?/)[0];
  var negative = s.indexOf('-') !== -1;
  if (arTemplateId === 'infographic-stock-closing' && key === 'change_points') return digits + (negative ? '-' : '');
  if (arTemplateId === 'infographic-stock-closing' && key === 'change_percent') return '%' + digits + (negative ? '-' : '');
  if (arTemplateId === 'infographic-stock-opening' && /^sector\d$/.test(key)) return digits + (negative ? '-' : '') + ' %';
  return original;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatFixedArabicNumber = formatFixedArabicNumber;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatFixedArabicNumber;
