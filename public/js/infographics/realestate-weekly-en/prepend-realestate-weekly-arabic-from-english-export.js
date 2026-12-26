// v3.14.188 (from the weekly metals English view, v3.14.152) — «Weekly Real Estate Transactions» English view: one click on «تصدير / حفظ» exports everything, as from the Arabic view
// (Hasan's الثوابت rule, 2 Oct 2026). When the export list is the English page alone, the Arabic copy «التداولات العقارية
// الأسبوعية» is put FIRST — its stored values with the English view's numbers (copy-realestate-weekly-en-numbers-to-arabic.js)
// — and the English page stays second exactly as on screen (typed week line / names kept). No stored Arabic values →
// the English page alone is exported and the editor is told. Exact ids; never added twice. Returns the same array.
// One function per file (Rule A1).

function prependRealestateWeeklyArabicFromEnglishExport(items) {
  if (!Array.isArray(items)) return items;
  const AR = 'infographic-realestate-weekly';
  const EN = 'infographic-realestate-weekly-en';
  const en = items.find(item => item && item.template === EN);
  if (!en || items.some(item => item && item.template === AR)) return items;
  const Q = (typeof window !== 'undefined' && window.QNA) || {};
  const store = (typeof window !== 'undefined' && window.infographicValuesByTemplate) || {};
  const stored = store[AR];
  if (!stored || typeof Q.copyRealestateWeeklyEnNumbersToArabic !== 'function') {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') Q.warnCompanionEnglishSkipped('النسخة العربية', ['لا توجد بيانات عربية لهذا القالب، فتم تصدير النسخة الإنجليزية فقط']);
    return items;
  }
  const base = String(en.filename || 'qna_realestate_weekly').replace(/_(story|en)$/, '');
  const arFields = Q.copyRealestateWeeklyEnNumbersToArabic(en.infographicFields || {}, stored);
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
  window.QNA.prependRealestateWeeklyArabicFromEnglishExport = prependRealestateWeeklyArabicFromEnglishExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = prependRealestateWeeklyArabicFromEnglishExport;
