// v3.12.08 — «القوالب الجديدة»: the card shows only while the الثوابت section is open, i.e. the
// infographics card (#generalInfographicsSection) is visible AND «الانفوجرافيك» = الثوابت.
// Leaving to a post template, «عام», «الرياضة» … hides it; nothing else is touched.
// One function per file (Rule A1).

function applyFixedNewPanelVisibility() {
  const panel = document.getElementById('fixedNewTemplatesPanel');
  if (!panel) return;
  const host = document.getElementById('generalInfographicsSection');
  const section = document.getElementById('infographicSectionSelect');
  const hostVisible = !!host && host.style.display !== 'none';
  const isFixed = panel.dataset.fixed === '1' && (!section || section.value === 'fixed');
  panel.style.display = hostVisible && isFixed ? '' : 'none';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyFixedNewPanelVisibility = applyFixedNewPanelVisibility;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyFixedNewPanelVisibility;
