// Mirrors the active template id onto <body data-template="…"> so this template's panel
// visibility can be driven by CSS instead of imperative style/hidden toggles.
//
// اتصال الأمير sets the same attribute from its own file; both write the identical value,
// so whichever runs is correct and neither depends on the other. Keeping a copy here means
// اتصال معاليه still works if the other template is ever removed.
window.QNA = window.QNA || {};
window.QNA.applyExcellencyBodyAttribute = function(templateId) {
  if (!document.body) return;
  document.body.setAttribute('data-template', String(templateId || ''));
};
