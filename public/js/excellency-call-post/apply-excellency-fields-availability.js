// Shows this template's own الطرف الثاني panel only on اتصال معاليه, and restores the
// multi-select file picker for every other template.
//
// Availability only — no labels. All label text lives in apply-excellency-editor-ui.js so
// there is exactly one writer.
window.QNA.applyExcellencyFieldsAvailability = function(templateId, lang) {
  const section = document.getElementById('excellencyFieldsSection');
  const isExcellency = window.QNA.isExcellencyCallTemplate && window.QNA.isExcellencyCallTemplate(templateId);
  if (section) {
    section.hidden = !isExcellency;
  }

  const lineHeightSection = document.getElementById('excellencyLineHeightSection');
  if (lineHeightSection) lineHeightSection.hidden = !isExcellency;

  const xOffsetSection = document.getElementById('excellencyXOffsetSection');
  if (xOffsetSection) xOffsetSection.hidden = !isExcellency;

  const fileInput = document.getElementById('fileInput');
  if (fileInput) {
    const singleOnly = !!(window.QNA.isExcellencySingleImageTemplate
      && window.QNA.isExcellencySingleImageTemplate(templateId));
    if (!singleOnly) fileInput.setAttribute('multiple', '');
  }

  // The panel headings are static Arabic in index.html; translate when the UI is English.
  if (lang !== 'en') return;
  const english = {
    excellencyFieldsTitle: 'Other party:',
    exT1Label: 'Title',
    exT2Label: 'Name',
    exT3Label: 'Official capacity'
  };
  Object.keys(english).forEach(function(id) {
    const el = document.getElementById(id);
    if (el) el.textContent = english[id];
  });
};
