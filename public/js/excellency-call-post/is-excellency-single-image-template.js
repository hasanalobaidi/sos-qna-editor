// اتصال معاليه takes exactly one portrait of the other party, so extra files from a
// multi-select, drag-drop or paste are ignored rather than queued.
window.QNA = window.QNA || {};
window.QNA.isExcellencySingleImageTemplate = function(templateId) {
  return templateId === 'excellency-call-post';
};
