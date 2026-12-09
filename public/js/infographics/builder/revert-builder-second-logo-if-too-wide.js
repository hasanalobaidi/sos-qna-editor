// v3.11.66 — The second logo («🏛️ الشعارات / الوزارات / أخرى») follows the same rule as the extra logos: if the
// newly chosen one makes the header wider than the infographic (with its protection margins), it is not accepted —
// the previous second logo comes back, the panel shows it again, and the warning appears.
// prev = { ministryLogo, ministryLogoSource } before the change.
async function revertBuilderSecondLogoIfTooWide(prev) {
  const scale = await window.QNA.checkBuilderLogoWidth();
  if (scale >= 1) return false;
  const v = (window.infographicValues ||= {});
  v.ministryLogo = (prev && prev.ministryLogo) || '';
  v.ministryLogoSource = (prev && prev.ministryLogoSource) || '';
  const id = window.state && window.state.template;
  if (id && window.infographicValuesByTemplate && window.infographicValuesByTemplate[id]) {
    window.infographicValuesByTemplate[id].ministryLogo = v.ministryLogo;
    window.infographicValuesByTemplate[id].ministryLogoSource = v.ministryLogoSource;
  }
  window.QNA.pushInfographicBuilderValuesToFrame?.();
  await window.QNA.renderInfographicBuilderPanels?.(); // the picker shows the previous logo again
  window.QNA.showBuilderLogoWidthWarning?.();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.revertBuilderSecondLogoIfTooWide = revertBuilderSecondLogoIfTooWide;
}
if (typeof module !== 'undefined' && module.exports) module.exports = revertBuilderSecondLogoIfTooWide;
