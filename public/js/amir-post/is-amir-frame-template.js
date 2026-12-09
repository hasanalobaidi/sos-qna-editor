window.QNA = window.QNA || {};

// Which templates offer the image-frame controls (colour and vertical position).
//
// Only «الأمير ومعاليه والعائلة الحاكمة» draws a bordered frame around the picture, so only it
// gets the controls. Kept as its own answer rather than an inline string comparison because
// four separate places ask the question - the payload, the export URL, the control wiring and
// the reset - and four copies of a template id is how one of them gets missed.
window.QNA.isAmirFrameTemplate = function isAmirFrameTemplate(templateId) {
  return String(templateId || '') === 'amir-post';
};
