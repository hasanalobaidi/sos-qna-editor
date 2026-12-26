// The subtitle (T2) a new post starts with, in the language of the post text.
//
// This is a real starting *value*, not a placeholder: it is written into
// state.t2 and into the T2 input, and it is what prints on the post if the
// editor never touches the field. That is why it has to follow the content
// language - an English post was otherwise stamped with the Arabic word
// التمهيدي before a single key was pressed.
function getDefaultSubtitleText(contentLang) {
  const lang = String(contentLang || (window.QNA && window.QNA.getContentLanguage
    ? window.QNA.getContentLanguage()
    : 'ar')).toLowerCase();

  const map = {
    fr: 'Préliminaire',
    de: 'Vorläufig',
    es: 'Preliminar',
    ru: 'Предварительно',
    en: 'Preliminary',
    ar: 'التمهيدي'
  };
  if (map[lang]) return map[lang];

  if (window.QNA && typeof window.QNA.getForeignSubtitleDefault === 'function') {
    const foreignSubtitle = window.QNA.getForeignSubtitleDefault(lang);
    if (foreignSubtitle) return foreignSubtitle;
  }

  return window.QNA.isLtrContent(lang) ? 'Preliminary' : 'التمهيدي';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getDefaultSubtitleText = getDefaultSubtitleText;
}
