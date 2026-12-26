// v3.09.82 — Formatter for «ختام البورصة» change metrics in upper data bar.
// Ensures minus sign is on the right of the number and percentage sign is on the left.
// One function per file (QNA rule).

export default function formatStockClosingChange(val, isPercent) {
  if (val === null || val === undefined) return '';
  var str = String(val).trim();
  if (!str) return '';

  var isNeg = str.indexOf('-') !== -1 || str.indexOf('−') !== -1;
  var hasPlus = str.indexOf('+') !== -1;

  var match = str.match(/[\d,]+\.?\d*/);
  if (!match) return str;
  var num = match[0];

  if (isPercent) {
    if (isNeg) return '%' + num + '-';
    return '%' + num;
  }

  if (isNeg) return num + '-';
  return num;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatStockClosingChange = formatStockClosingChange;
}


