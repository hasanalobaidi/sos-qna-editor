// v3.11.34 — Hasan (2026-10-19): «في حوار خاص مع وكالة الأنباء القطرية» is a real, final title — when a box
// still shows it, it counts as edited (no «نص لم يُعدَّل» problem). Punctuation (: « » " ' ـ) and extra
// spaces are ignored, so «: في حوار خاص مع وكالة الأنباء القطرية» also passes. Add more accepted phrases here.
function isAcceptedInfographicSampleText(text) {
  const clean = (s) => String(s == null ? '' : s).replace(/[ـ:«»"'“”.,،؛;()\[\]-]/g, ' ').replace(/\s+/g, ' ').trim();
  const accepted = ['في حوار خاص مع وكالة الأنباء القطرية'];
  const value = clean(text);
  return !!value && accepted.some((phrase) => clean(phrase) === value);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isAcceptedInfographicSampleText = isAcceptedInfographicSampleText;
}
if (typeof module !== 'undefined' && module.exports) module.exports = isAcceptedInfographicSampleText;
