// The 51 subtitle badge falls back to a default label when the editor has not
// typed one. That default has to follow the content language - an English post
// showing the Arabic word "التمهيدي" was the most visible leak of the old
// Arabic-only assumption.
//
// A subtitle the user actually typed is never replaced; this only supplies the
// placeholder.
window.QNA.getT2DefaultText = function getT2DefaultText(contentLang) {
  const lang = String(contentLang || (window.QNA.getContentLanguage
    ? window.QNA.getContentLanguage()
    : window.QNA.contentLang)).toLowerCase();

  const map = {
    fr: 'Préliminaire',
    de: 'Vorläufig',
    es: 'Preliminar',
    ru: 'Предварительно',
    en: 'Preliminary',
    ar: 'التمهيدي'
  };
  if (map[lang]) return map[lang];

  if (typeof window.QNA.getForeignSubtitleDefault === 'function') {
    const foreignSubtitle = window.QNA.getForeignSubtitleDefault(lang);
    if (foreignSubtitle) return foreignSubtitle;
  }

  return window.QNA.isLtrContent(lang) ? 'Preliminary' : 'التمهيدي';
};
