window.QNA = window.QNA || {};

// The two Amir templates (قالب الأمير ومعاليه والعائلة الحاكمة / قالب الأمير رمادي) get the
// logo-centering treatment: gov/ministry logos are processed to Full HD with a safe white
// protection area, centered in the white frame, and the X/Y/frame-height sliders stay visible
// in logo mode. All 51 templates (colored and gray) are excluded on purpose.
window.QNA.isAmirLogoCenteringTemplate = function isAmirLogoCenteringTemplate(templateId) {
  const id = String(templateId || '').trim();
  return id === 'amir-post' || id === 'amir-post-grey';
};
