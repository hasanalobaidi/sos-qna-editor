// Wiring only: wraps window.renderInfographicsTemplatesSubmenu so that every time the «عام»
// list is drawn (and only in «عام»), it is folded into «القوالب الجاهزة ▸» and the «بناء الإنفوجرافيك» card is drawn
// above it. The original renderer is called unchanged. Load right after
// render-infographics-templates-submenu.js and the builder helpers; runs once on load.
function installInfographicBuilderPanel() {
  const original = window.renderInfographicsTemplatesSubmenu;
  if (typeof original !== 'function') { console.warn('[QNA] infographic builder: submenu renderer missing'); return; }
  if (original.qnaBuilderWrapped) return;
  const wrapped = (container, activeId, onSelect) => {
    const result = original(container, activeId, onSelect);
    try {
      // The builder belongs to «عام» only. The section <select> can be stale for a moment
      // (see render-infographics-templates-submenu.js), so a «عام» template id also counts.
      const section = document.getElementById('infographicSectionSelect')?.value || '';
      const getter = window.getInfographicsTemplatesList || (window.QNA && window.QNA.getInfographicsTemplatesList);
      const generalIds = getter ? getter('general').map((tpl) => tpl.id) : [];
      const isGeneral = section === 'general' || generalIds.includes(activeId) || activeId === 'infographic-builder';
      const oldCard = document.getElementById('infographicBuilderCard');
      if (!isGeneral) { if (oldCard) oldCard.remove(); return result; }
      // v3.10.82: ready-made templates as one dropdown above «نمط التوزيع صورة الخلفية» (builder = default flow).
      if (typeof window.QNA.convertReadyMadeListToDropdown === 'function') window.QNA.convertReadyMadeListToDropdown();
      else window.QNA.collapseInfographicsTemplatesSubmenu();
      // v3.11.29: only «الإحاطة الأسبوعية» in the dropdown; «نمط التوزيع صورة الخلفية» hidden.
      if (typeof window.QNA.keepOnlyWeeklyBriefingReadyMade === 'function') window.QNA.keepOnlyWeeklyBriefingReadyMade();
      window.QNA.renderInfographicBuilderCard(container);
    } catch (error) {
      console.warn('[QNA] infographic builder panel failed; ready-made list left as it was', error);
    }
    return result;
  };
  wrapped.qnaBuilderWrapped = true;
  window.renderInfographicsTemplatesSubmenu = wrapped;
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicsTemplatesSubmenu = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderPanel = installInfographicBuilderPanel;
  installInfographicBuilderPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderPanel;
