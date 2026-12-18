'use strict';
{
function getGeneralInfographicExportItems(items, template) {
  if (template !== 'infographic-builder') return null;
  if (!Array.isArray(items) || !items[0]) { console.warn('[QNA] main general infographic export missing'); return []; }
  return [items[0]];
}
window.QNA ||= {}; window.QNA.getGeneralInfographicExportItems = getGeneralInfographicExportItems;
}
