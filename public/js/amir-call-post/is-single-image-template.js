// Templates that take exactly one image, so extra files from a multi-select,
// drag-drop or paste are ignored rather than queued.
// اتصال الأمير has a single portrait window for the other caller.
window.QNA = window.QNA || {};
window.QNA.isSingleImageTemplate = function(templateId) {
  return templateId === 'amir-call-post';
};
