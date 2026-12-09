window.QNA = window.QNA || {};

// Locates a template id anywhere in the sport catalogue and returns it together with the
// competition it belongs to, so callers never have to walk the nesting themselves.
window.QNA.findSportTemplate = function findSportTemplate(templateId) {
  for (const competition of (window.sportInfographicsCatalog || [])) {
    const template = (competition.templates || []).find(t => t.id === templateId);
    if (template) return { competition, template };
  }
  return null;
};
