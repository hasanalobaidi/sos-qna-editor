// The setter every template exposes so the editor (and the server renderers)
// can switch a post between English and Arabic through the same window.QNA.set*
// interface used by every other field.
//
// Templates with extra direction-sensitive parts register a hook by defining
// window.QNA.applyT2AnchorDirection (51) - this function calls whatever hooks
// exist, so templates without them need no code at all.
window.QNA = window.QNA || {};
window.QNA.setContentLanguage = function setTemplateContentLanguage(lang) {
  const validLangs = ['en', 'ar', 'fr', 'de', 'es', 'ru'];
  const normalized = validLangs.includes(String(lang || '').toLowerCase()) ? String(lang || '').toLowerCase() : 'ar';

  window.QNA.contentLang = normalized;

  window.QNA.applyContentDirectionToDocument(normalized);

  if (typeof window.QNA.applyT2AnchorDirection === 'function') {
    window.QNA.applyT2AnchorDirection(normalized);
  }
  // Logo and background are how a template expresses direction outside of text:
  // templates with a logo element mirror it, templates with the mark baked into
  // background.png swap to English artwork instead.
  window.QNA.applyMirroredQnaLogo(normalized);
  window.QNA.applyBackgroundLanguage(normalized);
  window.QNA.applyImagePlaceholderLanguage(normalized);
  if (typeof window.QNA.applyMirroredDatePill === 'function') {
    window.QNA.applyMirroredDatePill(normalized);
  }
  if (typeof window.QNA.applyPreviewPlaceholderLanguage === 'function') {
    window.QNA.applyPreviewPlaceholderLanguage(normalized);
  }

  // Text already on the page was laid out for the previous direction, so any
  // template that measures and re-wraps its own text must redo that work now.
  if (typeof window.QNA.setHeadline === 'function' && window.QNA.currentHeadlineText !== undefined) {
    window.QNA.setHeadline(window.QNA.currentHeadlineText);
  }
  if (typeof window.QNA.adjustT2FontSize === 'function') {
    window.QNA.adjustT2FontSize();
  }
  if (typeof window.QNA.fitDateText === 'function') {
    window.QNA.fitDateText();
  }

  return normalized;
};
