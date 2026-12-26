// Turns a language code into the name an admin reading the log will recognise.
//
// The foreign desks are named in their own language (Deutsch, Español) because that is
// how they appear in the وحدة اللغات menu the editor actually clicked — a log that calls
// it "German" when the button said "الألمانية (German)" is one more thing to translate
// in your head.
(function () {
  const NAMES = {
    ar: 'Arabic',
    en: 'English',
    fr: 'French (Français)',
    de: 'German (Deutsch)',
    es: 'Spanish (Español)',
    ru: 'Russian (Русский)'
  };

  function getLanguageDisplayName(code) {
    const key = String(code || '').toLowerCase();
    return NAMES[key] || key || 'unknown';
  }

  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.getLanguageDisplayName = getLanguageDisplayName;
  }
})();
