window.QNA = window.QNA || {};

// True when the id belongs to the «رياضة» section.
window.QNA.isSportInfographic = function isSportInfographic(templateId) {
  return !!(window.QNA.findSportTemplate && window.QNA.findSportTemplate(templateId));
};
