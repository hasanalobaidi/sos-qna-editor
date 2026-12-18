// v3.10.83 — The «عام» template opened by default (choosing «عام» in the Infographics menu and on page
// load). Hasan (2026-10-12): «نموذج ١ (محاور مع صورة سفلية)» with the lower image is the default for now
// (it was «تصريح مسؤول واحد»). Its own meta.json sets the lower image (defaultBackgroundId old-doha-port).
// Change the default here only.
// v3.11.06 — Hasan (2026-10-17): «عام» opens a BLANK infographic — the 3-part builder with no part
// chosen («اختيار» on each area); ready-made templates stay in «القوالب الجاهزة».
function getDefaultGeneralInfographicId() {
  return 'infographic-builder';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getDefaultGeneralInfographicId = getDefaultGeneralInfographicId;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getDefaultGeneralInfographicId;
