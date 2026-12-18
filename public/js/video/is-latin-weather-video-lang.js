function isLatinWeatherVideoLang(langOrClipId) {
  const raw = String(langOrClipId || '').trim().toLowerCase();
  if (!raw) return false;
  if (raw === 'en' || raw === 'fr' || raw === 'de' || raw === 'es') return true;
  return /-(en|fr|de|es)$/.test(raw);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isLatinWeatherVideoLang = isLatinWeatherVideoLang;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = isLatinWeatherVideoLang;
}
