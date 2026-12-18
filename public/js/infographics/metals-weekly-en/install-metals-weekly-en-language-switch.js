// v3.14.152 — install the «أسعار المعادن في الأسبوع» English view (make-metals-weekly-en-language-switch.js) around
// QNA.switchFixedInfographicLanguage, once. Must load after switch-fixed-infographic-language.js. One function per file.

function installMetalsWeeklyEnLanguageSwitch() {
  const Q = window.QNA || {};
  if (Q.metalsWeeklyEnLanguageSwitchInstalled) return true;
  if (typeof Q.makeMetalsWeeklyEnLanguageSwitch !== 'function') {
    console.warn('[QNA] «أسعار المعادن في الأسبوع» English view: make-metals-weekly-en-language-switch.js missing');
    return false;
  }
  if (typeof Q.switchFixedInfographicLanguage !== 'function') {
    console.warn('[QNA] «أسعار المعادن في الأسبوع» English view: switch-fixed-infographic-language.js must load first');
    return false;
  }
  Q.switchFixedInfographicLanguage = Q.makeMetalsWeeklyEnLanguageSwitch(Q.switchFixedInfographicLanguage);
  Q.metalsWeeklyEnLanguageSwitchInstalled = true;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMetalsWeeklyEnLanguageSwitch = installMetalsWeeklyEnLanguageSwitch;
  if (typeof document !== 'undefined') installMetalsWeeklyEnLanguageSwitch();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMetalsWeeklyEnLanguageSwitch;
