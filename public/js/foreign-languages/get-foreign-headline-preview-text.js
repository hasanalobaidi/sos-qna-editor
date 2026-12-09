function getForeignHeadlinePreviewText(langCode) {
  const code = String(langCode || '').toLowerCase();
  const map = {
    fr: 'Texte principal',
    de: 'Haupttext',
    es: 'Texto principal',
    ru: 'Основной текст'
  };
  const word = map[code] || '';
  return word ? Array(11).fill(word).join(' ') : '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getForeignHeadlinePreviewText = getForeignHeadlinePreviewText;
}
