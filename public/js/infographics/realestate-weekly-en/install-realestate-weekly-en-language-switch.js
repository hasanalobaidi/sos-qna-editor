// v3.14.188 (from the weekly metals English view, v3.14.152) — install the «التداولات العقارية الأسبوعية» English view (make-realestate-weekly-en-language-switch.js) around
// QNA.switchFixedInfographicLanguage, once. Must load after switch-fixed-infographic-language.js. One function per file.

function installRealestateWeeklyEnLanguageSwitch() {
  const Q = window.QNA || {};
  if (Q.realestateWeeklyEnLanguageSwitchInstalled) return true;
  if (typeof Q.makeRealestateWeeklyEnLanguageSwitch !== 'function') {
    console.warn('[QNA] «التداولات العقارية الأسبوعية» English view: make-realestate-weekly-en-language-switch.js missing');
    return false;
  }
  if (typeof Q.switchFixedInfographicLanguage !== 'function') {
    console.warn('[QNA] «التداولات العقارية الأسبوعية» English view: switch-fixed-infographic-language.js must load first');
    return false;
  }
  Q.switchFixedInfographicLanguage = Q.makeRealestateWeeklyEnLanguageSwitch(Q.switchFixedInfographicLanguage);
  Q.realestateWeeklyEnLanguageSwitchInstalled = true;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installRealestateWeeklyEnLanguageSwitch = installRealestateWeeklyEnLanguageSwitch;
  if (typeof document !== 'undefined') installRealestateWeeklyEnLanguageSwitch();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installRealestateWeeklyEnLanguageSwitch;
