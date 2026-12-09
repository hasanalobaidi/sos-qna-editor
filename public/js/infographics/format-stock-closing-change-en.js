// v3.10.39 — Formatter for «ختام البورصة (إنجليزي)» change metrics in upper data bar.
// Formats negative/positive signs in standard English LTR notation (-103.500, -1.100%).
// One function per file (Rule A1).

export default function formatStockClosingChangeEn(val, isPercent) {
  if (val === null || val === undefined) return '';
  const str = String(val).trim();
  if (!str) return '';

  const isNeg = str.includes('-') || str.includes('−');
  const hasPlus = str.includes('+');

  const match = str.match(/[\d,]+\.?\d*/);
  if (!match) return str;
  const num = match[0];

  const prefix = isNeg ? '-' : (hasPlus ? '+' : '');
  const suffix = isPercent ? '%' : '';

  return prefix + num + suffix;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatStockClosingChangeEn = formatStockClosingChangeEn;
}
