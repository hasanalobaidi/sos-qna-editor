// v3.13.01 — The «الثوابت» template opened by default (choosing «الثوابت» in the Infographics menu). Hasan (2026-11-01):
// «أسعار المعادن اليوم» — the NEW template from «القوالب الجديدة بدءًا من ١ نوفمبر» (was «مواقيت الصلاة», an old one).
// v3.13.52 — Hasan (2026-11-04): «افتتاح البورصة» (infographic-qse-index, also from «القوالب الجديدة بدءًا من ١ نوفمبر»).
// Change the default here only (same idea as get-default-general-infographic-id.js). One function per file (Rule A1).
function getDefaultFixedInfographicId() {
  return 'infographic-qse-index';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getDefaultFixedInfographicId = getDefaultFixedInfographicId;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getDefaultFixedInfographicId;
