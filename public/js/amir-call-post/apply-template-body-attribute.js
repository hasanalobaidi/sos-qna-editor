// Mirrors the active template id onto <body data-template="…"> so panel visibility can be
// driven by CSS instead of imperative style/hidden toggles.
//
// Why: several code paths (template switch, archive load, layout transitions, logo detection)
// each set .style.display or .hidden on the same panels, so whichever ran last won — which is
// why رابط منشور X, الشعارات/الوزارات and محاذاة النص الرئيسي عمودياً showed up on اتصال الأمير
// most of the time but not always. A CSS rule keyed off this attribute cannot be undone by a
// later imperative call.
window.QNA = window.QNA || {};
window.QNA.applyTemplateBodyAttribute = function(templateId) {
  if (!document.body) return;
  document.body.setAttribute('data-template', String(templateId || ''));
};
