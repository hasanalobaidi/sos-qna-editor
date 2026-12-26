window.QNA = window.QNA || {};

// v3.11.07 — 15 → ١٥, for Arabic notification text («منذ ١٥ دقيقة»). Non-digits are kept.
window.QNA.toArabicIndicDigits = function toArabicIndicDigits(value) {
  return String(value === undefined || value === null ? '' : value).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
};
