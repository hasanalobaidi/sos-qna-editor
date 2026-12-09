// v3.10.40 — Translates Qatar Stock Exchange listed company names to their official English names.
// v3.10.51 (Claude, bug fix) — the old list here was partly guessed («Ahlibank», «Masraf Al Rayan»,
// «Mesaieed Petrochemical», «Qatar Gas Transport», «Nebras Qatar»…) and missed forms the exchange itself
// uses («ميـزة», «قطروعمان», «مساندة»), so the English copy was skipped and the warning listed Arabic names.
// Now the name comes ONLY from the official QSE list (get-qse-listed-companies.js) via
// findQseCompanyOfficialEnglish(). Unknown company → the original text is returned unchanged, so the
// callers' Arabic-text checks skip the English copy and warn (never a guessed or Arabic name in English).
// One function per file (Rule A1).

function translateStockClosingCompanyToEnglish(companyName) {
  if (!companyName || typeof companyName !== 'string') return '';
  var raw = companyName.trim();
  if (!raw) return '';
  var find = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.findQseCompanyOfficialEnglish === 'function')
    ? window.QNA.findQseCompanyOfficialEnglish
    : (typeof require === 'function' ? (function () {
        try { return require('./find-qse-company-official-english.js'); } catch (e) { return null; }
      })() : null);
  if (typeof find !== 'function') {
    console.warn('[QNA] findQseCompanyOfficialEnglish missing — company name not translated');
    return raw;
  }
  return find(raw) || raw;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.translateStockClosingCompanyToEnglish = translateStockClosingCompanyToEnglish;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = translateStockClosingCompanyToEnglish;
}
