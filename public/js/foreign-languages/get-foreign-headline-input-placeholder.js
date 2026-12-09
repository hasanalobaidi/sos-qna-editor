function getForeignHeadlineInputPlaceholder(langCode) {
  const code = String(langCode || '').toLowerCase();
  const map = {
    fr: 'Rédigez le titre principal ici...',
    de: 'Schreiben Sie hier die Hauptüberschrift...',
    es: 'Escriba el titular principal aquí...',
    ru: 'Напишите заголовок здесь...'
  };
  return map[code] || '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getForeignHeadlineInputPlaceholder = getForeignHeadlineInputPlaceholder;
}
