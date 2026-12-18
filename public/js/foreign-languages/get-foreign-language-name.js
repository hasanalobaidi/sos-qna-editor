function getForeignLanguageName(code) {
  const map = {
    fr: 'الفرنسية',
    de: 'الألمانية',
    es: 'الإسبانية',
    ru: 'الروسية'
  };
  return map[String(code || '').toLowerCase()] || '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getForeignLanguageName = getForeignLanguageName;
}
