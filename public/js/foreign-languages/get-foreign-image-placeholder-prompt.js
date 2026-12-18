function getForeignImagePlaceholderPrompt(langCode) {
  const code = String(langCode || '').toLowerCase();
  const map = {
    fr: 'Placez une ou plusieurs images',
    de: 'Fügen Sie ein oder mehrere Bilder ein',
    es: 'Coloque una o más imágenes',
    ru: 'Поместите одно или несколько изображений'
  };
  return map[code] || '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getForeignImagePlaceholderPrompt = getForeignImagePlaceholderPrompt;
}
