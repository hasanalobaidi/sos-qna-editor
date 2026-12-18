// True only for اتصال معاليه. Kept separate from اتصال الأمير's is-call-template.js so
// neither template depends on the other.
window.QNA = window.QNA || {};
window.QNA.isExcellencyCallTemplate = function(templateId) {
  return templateId === 'excellency-call-post';
};
