// v3.10.99 — one «⚙️ خيارات» menu per text box of a «عام» infographic panel.
function renderInfographicTextBoxMenus(container, meta) {
  if (!container || !meta || !meta.fields) return;
  for (const [key, field] of Object.entries(meta.fields)) {
    if (!field || field.type === 'image' || field.type === 'auto-date' || field.type === 'time' || key === 'date') continue;
    window.QNA.renderInfographicTextBoxMenu(container, meta, key);
    window.QNA.renderInfographicTextBoxColors?.(container, meta, key); // v3.12.04: text / background colour
    window.QNA.wrapInfographicTextBoxField?.(container, key); // v3.11.00: framed box per field
  }
  window.QNA.groupInfographicTextBoxFields?.(container, meta); // v3.11.07: number + its title in one frame
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicTextBoxMenus = renderInfographicTextBoxMenus;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicTextBoxMenus;
