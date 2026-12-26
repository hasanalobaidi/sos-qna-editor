// v3.10.51 — Official English name (Qatar Stock Exchange) of a listed company written in Arabic or English.
// 1) exact match (normalised) on the QSE Arabic name, an alias, or the official English name;
// 2) otherwise the «ختام البورصة» news-alias matcher (e.g. «سهم بنك قطر الوطني») gives the canonical
//    dropdown name, which is looked up the same way.
// Returns '' when the company is not recognised — the caller must skip + warn, never guess.
// One function per file (Rule A1).

function findQseCompanyOfficialEnglish(name) {
  var raw = String(name == null ? '' : name).trim();
  if (!raw) return '';
  var load = function (globalName, file) {
    if (typeof window !== 'undefined' && window.QNA && typeof window.QNA[globalName] === 'function') return window.QNA[globalName];
    if (typeof require === 'function') { try { return require('./' + file); } catch (e) { return null; } }
    return null;
  };
  var list = load('getQseListedCompanies', 'get-qse-listed-companies.js');
  var norm = load('normalizeArabicCompanyName', 'normalize-arabic-company-name.js');
  var matcher = load('matchStockClosingCompany', 'match-stock-closing-company.js');
  if (typeof list !== 'function' || typeof norm !== 'function') {
    console.warn('[QNA] official company list missing — English company name left empty');
    return '';
  }
  var companies = list();
  var lookup = function (text) {
    var key = norm(text);
    if (!key) return '';
    for (var i = 0; i < companies.length; i++) {
      var c = companies[i];
      var forms = [c.ar, c.en].concat(c.aliases || []);
      for (var j = 0; j < forms.length; j++) {
        if (norm(forms[j]) === key) return c.en;
      }
    }
    return '';
  };
  var found = lookup(raw);
  if (found) return found;
  if (typeof matcher === 'function') {
    var canonical = matcher(raw);
    if (canonical) return lookup(canonical);
  }
  return '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findQseCompanyOfficialEnglish = findQseCompanyOfficialEnglish;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findQseCompanyOfficialEnglish;
