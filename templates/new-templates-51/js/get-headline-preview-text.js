// Grey filler shown in the headline box before the editor types anything. It
// exists to show the real line rhythm of the box, so it has to be in the same
// script as the post being written - Arabic filler under an English layout
// would demonstrate wrapping the editor will never actually get.
window.QNA.getHeadlinePreviewText = function getHeadlinePreviewText() {
  const lang = String(window.QNA.contentLang || '').toLowerCase();
  const map = {
    fr: 'Texte principal',
    de: 'Haupttext',
    es: 'Texto principal',
    ru: 'Основной текст',
    en: 'Main text',
    ar: 'النص الرئيسي'
  };

  const word = map[lang] || (typeof window.QNA.getForeignHeadlinePreviewText === 'function' ? window.QNA.getForeignHeadlinePreviewText(lang) : '');
  if (word) {
    return word.includes(' ') && word.split(' ').length > 2 ? word : Array(11).fill(word).join(' ');
  }

  const ltr = window.QNA.isLtrContent && window.QNA.isLtrContent(lang);
  return Array(11).fill(ltr ? 'Main text' : 'النص الرئيسي').join(' ');
};
