window.QNA = window.QNA || {};

// v3.13.25 (Hasan, 2 Nov 2026): the main text («مقاس الرئيسي») of
// «الأمير ومعاليه والعائلة الحاكمة» (amir-post) may go down to 6 pt.
// Every other template keeps its 10 pt minimum.
window.QNA.getMainTextSizeMin = function getMainTextSizeMin(templateId) {
  // v3.14.105 (Hasan, 2026-12-05): «make it accept 6 pt in LTR only, not Arabic» — Doha Forum templates carry
  // meta.mainTextLtrMin (6); it applies while the post language is English / LTR. Arabic keeps 10 pt.
  const meta = window.QNA.activeTemplateMeta;
  const lang = typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : 'ar';
  if (meta && meta.name === String(templateId || '') && Number(meta.mainTextLtrMin) > 0 && lang !== 'ar') return Number(meta.mainTextLtrMin);
  return String(templateId || '') === 'amir-post' ? 8 : 10; // v3.14.57: 8 pt (Hasan, 17 Nov; was 6 since v3.13.25)
};
