function getForeignSubtitleDefault(langCode) {
  const code = String(langCode || '').toLowerCase();
  const map = {
    fr: 'Préliminaire',
    de: 'Vorläufig',
    es: 'Preliminar',
    ru: 'Предварительно'
  };
  return map[code] || '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getForeignSubtitleDefault = getForeignSubtitleDefault;
}
