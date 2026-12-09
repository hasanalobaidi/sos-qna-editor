// Clicking a UI language chip (العربية / English) must also drop an active
// Languages Unit selection.
//
// The click handler already calls updateForeignLangUiState(''), but that only
// clears the VISUAL state — the chip highlight and the "وحدة اللغات (Deutsch)"
// label. The chosen language stays in qnaContentLang, so applyLanguage() reads it
// straight back through getDefaultContentLanguage() (fr/de/es/ru are all valid LTR
// values) and the post keeps printing its date in German, Spanish, French or
// Russian while the interface claims to be English.
//
// Only a FOREIGN selection is cleared. An 'en' or 'ar' content language is left
// exactly as it is, so the deliberate independence of the two languages — writing
// an Arabic post from an English interface — is untouched.
function clearForeignContentLanguageOnUiChoice(uiLang, onChanged) {
  const FOREIGN_LANGS = ['fr', 'de', 'es', 'ru'];
  const getCurrent = window.QNA && window.QNA.getContentLanguage;
  const current = String((typeof getCurrent === 'function' ? getCurrent() : '') || '').toLowerCase();
  if (!FOREIGN_LANGS.includes(current)) return current;
  const next = uiLang === 'ar' ? 'ar' : 'en';
  return window.QNA.setContentLanguage(next, onChanged);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.clearForeignContentLanguageOnUiChoice = clearForeignContentLanguageOnUiChoice;
}
