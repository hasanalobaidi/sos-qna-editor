'use strict';

// Resolves an archive item's content language ('ar', 'en', 'fr', 'de', 'es') using
// exact markers (Rule C6: never substring match like '_en' inside '_energy').
function resolveArchiveItemLang(item) {
  if (!item || typeof item !== 'object') return 'ar';

  const meta = (item.metadata && typeof item.metadata === 'object') ? item.metadata : {};
  const explicitCandidates = [item.lang, item.language, meta.lang, meta.language];
  for (let i = 0; i < explicitCandidates.length; i += 1) {
    const code = String(explicitCandidates[i] || '').trim().toLowerCase();
    if (code === 'ar' || code === 'en' || code === 'fr' || code === 'de' || code === 'es') {
      return code;
    }
  }

  const variant = String(item.clipVariant || meta.clipVariant || '').trim().toLowerCase();
  if (variant === 'insta-ar' || variant === 'story-ar') return 'ar';
  if (variant === 'insta-en' || variant === 'story-en') return 'en';
  if (variant === 'insta-fr' || variant === 'story-fr') return 'fr';
  if (variant === 'insta-de' || variant === 'story-de') return 'de';
  if (variant === 'insta-es' || variant === 'story-es') return 'es';

  const templateId = String(item.template || meta.template || '').trim().toLowerCase();
  if (/-fr$/.test(templateId)) return 'fr';
  if (/-de$/.test(templateId)) return 'de';
  if (/-es$/.test(templateId)) return 'es';

  const idOrName = String(item.id || item.name || item.filename || '').trim().toLowerCase();
  if (/-(insta|story)-fr(\b|[._-])/.test(idOrName) || /(^|[^a-z])french([^a-z]|$)/.test(idOrName)) return 'fr';
  if (/-(insta|story)-de(\b|[._-])/.test(idOrName) || /(^|[^a-z])german([^a-z]|$)/.test(idOrName)) return 'de';
  if (/-(insta|story)-es(\b|[._-])/.test(idOrName) || /(^|[^a-z])spanish([^a-z]|$)/.test(idOrName)) return 'es';

  let checkEn = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isEnglishEditionFile === 'function')
    ? window.QNA.isEnglishEditionFile
    : null;
  if (!checkEn && typeof require === 'function') {
    try { checkEn = require('../is-english-edition-file'); } catch (_) {}
  }
  if (typeof checkEn === 'function' && checkEn(item)) {
    return 'en';
  }

  return 'ar';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveArchiveItemLang = resolveArchiveItemLang;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = resolveArchiveItemLang;
}
