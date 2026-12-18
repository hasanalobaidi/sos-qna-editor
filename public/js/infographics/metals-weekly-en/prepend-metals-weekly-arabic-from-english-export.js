// v3.14.152 — «Weekly Metal Prices» English view: one click on «تصدير / حفظ» exports everything, as from the Arabic view
// (Hasan's الثوابت rule, 2 Oct 2026). When the export list is the English page alone, the Arabic copy «أسعار المعادن في
// الأسبوع» is put FIRST — its stored values with the English view's numbers (copy-metals-weekly-en-numbers-to-arabic.js)
// — and the English page stays second exactly as on screen (typed headline / week line kept). No stored Arabic values →
// the English page alone is exported and the editor is told. Exact ids; never added twice. Returns the same array.
// One function per file (Rule A1).

function prependMetalsWeeklyArabicFromEnglishExport(items) {
  if (!Array.isArray(items)) return items;
  const AR = 'infographic-metals-weekly';
  const EN = 'infographic-metals-weekly-en';
  const en = items.find(item => item && item.template === EN);
  if (!en || items.some(item => item && item.template === AR)) return items;
  const Q = (typeof window !== 'undefined' && window.QNA) || {};
  const store = (typeof window !== 'undefined' && window.infographicValuesByTemplate) || {};
  const stored = store[AR];
  if (!stored || typeof Q.copyMetalsWeeklyEnNumbersToArabic !== 'function') {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') Q.warnCompanionEnglishSkipped('النسخة العربية', ['لا توجد بيانات عربية لهذا القالب، فتم تصدير النسخة الإنجليزية فقط']);
    return items;
  }
  const base = String(en.filename || 'qna_metals_weekly').replace(/_(story|en)$/, '');
  const arFields = Q.copyMetalsWeeklyEnNumbersToArabic(en.infographicFields || {}, stored);
  store[AR] = Object.assign({}, arFields);
  const ar = Object.assign({}, en, { template: AR, contentLang: 'ar', isStory: false, filename: base, infographicFields: arFields });
  delete ar.orientation;
  en.filename = base + '_en';
  en.orientation = 'ltr';
  items.unshift(ar);
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.prependMetalsWeeklyArabicFromEnglishExport = prependMetalsWeeklyArabicFromEnglishExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = prependMetalsWeeklyArabicFromEnglishExport;
