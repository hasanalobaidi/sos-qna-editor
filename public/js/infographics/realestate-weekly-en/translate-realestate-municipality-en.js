// v3.14.188 — «التداولات العقارية الأسبوعية» English copy: one Qatari municipality name in English (QNA spelling).
// Reads the Ministry of Justice / editor spelling loosely (أ/إ/آ → ا, ة → ه, ى → ي, ظ/ض, «بلدية» dropped, tatweel / spaces
// ignored). An English name already typed is kept. Unknown → '' (the caller skips the English copy — never invented).
// One function per file (Rule A1).

function translateRealestateMunicipalityEn(name) {
  const raw = String(name == null ? '' : name).trim();
  if (!raw) return '';
  if (/^[A-Za-z][A-Za-z '&-]*$/.test(raw)) return raw;
  const key = raw.replace(/ـ/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ظ/g, 'ض')
    .replace(/^بلديه\s+/, '').replace(/\s+/g, '');
  const map = {
    'الدوحه': 'Doha',
    'الريان': 'Al Rayyan',
    'الوكره': 'Al Wakrah',
    'امصلال': 'Umm Slal',
    'الخوروالذخيره': 'Al Khor & Al Thakhira',
    'الخور': 'Al Khor & Al Thakhira',
    'الضعاين': 'Al Daayen',
    'الشمال': 'Al Shamal',
    'الشحانيه': 'Al Shahaniya',
    'الشيحانيه': 'Al Shahaniya'
  };
  return map[key] || '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.translateRealestateMunicipalityEn = translateRealestateMunicipalityEn;
}
if (typeof module !== 'undefined' && module.exports) module.exports = translateRealestateMunicipalityEn;
