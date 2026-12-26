function isLanguagesUnitVideoItem(item) {
  if (!item || typeof item !== 'object') return false;
  const variant = String(item.clipVariant || '').trim().toLowerCase();
  if (variant === 'insta-fr' || variant === 'insta-de' || variant === 'insta-es') return true;
  const lang = String(item.lang || '').trim().toLowerCase();
  if (lang === 'fr' || lang === 'de' || lang === 'es') return true;
  const idStr = String(item.id || '');
  return /-(insta-fr|insta-de|insta-es)\b/.test(idStr);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isLanguagesUnitVideoItem = isLanguagesUnitVideoItem;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = isLanguagesUnitVideoItem;
}
