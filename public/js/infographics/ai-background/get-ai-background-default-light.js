// v3.11.49 — Hasan (2026-10-19): «الساعة الذهبية» is the default «الإضاءة والوقت» in «توليد صورة الخلفية»
// (was «تلقائي»). Returns the light effect id the generator window starts with.
function getAiBackgroundDefaultLight() {
  return 'golden';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getAiBackgroundDefaultLight = getAiBackgroundDefaultLight;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getAiBackgroundDefaultLight;
