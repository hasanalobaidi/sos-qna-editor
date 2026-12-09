// v3.12.08 — «القوالب الجديدة»: keep the card's visibility in step with the infographics card.
// The editor hides #generalInfographicsSection when a post template is opened (in several places,
// editor.js included), and «الرياضة» changes the section without reselecting a template, so the card
// watches both instead of each of those places being edited. Installed once.
// v3.12.09: also watches the right column's children so the card stays right under the current card.
// One function per file (Rule A1).

function installFixedNewPanelVisibilityWatch() {
  if (window.QNA && window.QNA.fixedNewPanelWatchInstalled) return;
  const host = document.getElementById('generalInfographicsSection');
  if (!host) {
    console.warn('[QNA] «القوالب الجديدة»: #generalInfographicsSection missing; visibility watch not installed');
    return;
  }
  window.QNA.fixedNewPanelWatchInstalled = true;
  const update = () => window.QNA?.applyFixedNewPanelVisibility?.();
  new MutationObserver(update).observe(host, { attributes: true, attributeFilter: ['style'] });
  // v3.12.09: keep the card directly under the current one when the editor moves the date card there.
  if (host.parentNode) new MutationObserver(() => window.QNA?.placeFixedNewPanel?.()).observe(host.parentNode, { childList: true });
  const section = document.getElementById('infographicSectionSelect');
  if (section) section.addEventListener('change', update);
  update();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installFixedNewPanelVisibilityWatch = installFixedNewPanelVisibilityWatch;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installFixedNewPanelVisibilityWatch;
