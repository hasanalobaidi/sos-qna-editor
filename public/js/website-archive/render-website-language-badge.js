// v3.14.170 (Hasan, 2026-12-12: «a big clear badge with the web post used language» on each «ارشيف الموقع» post).
// HTML for the language badge on one website archive card, from the saved metadata.contentLang (ar / en / fr / de / es / ru).
// Only for «قوالب الموقع» items; no saved language → no badge (never guessed). One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.renderWebsiteLanguageBadge = function renderWebsiteLanguageBadge(metadata) {
  const isWebsite = typeof window.QNA.isWebsiteArchiveItem === 'function' && window.QNA.isWebsiteArchiveItem({ metadata });
  if (!isWebsite) return '';
  const code = String((metadata && metadata.contentLang) || '').trim().toLowerCase().slice(0, 2);
  const names = { ar: 'العربية', en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español', ru: 'Русский' };
  if (!names[code]) return '';
  const dir = code === 'ar' ? 'rtl' : 'ltr';
  return `<div class="website-lang-badge website-lang-badge--${code}" dir="${dir}" title="${names[code]}">`
    + `<span class="website-lang-badge__name">${names[code]}</span><span class="website-lang-badge__code">${code.toUpperCase()}</span></div>`;
};

if (typeof module !== 'undefined' && module.exports) module.exports = window.QNA.renderWebsiteLanguageBadge;
