// Checks whether a given template ID is a UN template that supports Logo Mode.
window.QNA = window.QNA || {};

window.QNA.isUnLogoSupportingTemplate = function isUnLogoSupportingTemplate(templateId) {
  const id = String(templateId || '').trim();
  // v3.13.45 — templates made with «🆕 New Post Template» are blue-UN based and support Logo Mode too.
  return id === 'un-ameer-post' || (window.QNA && typeof window.QNA.isUnNewsBlueBased === 'function' ? window.QNA.isUnNewsBlueBased(id) : id === 'un-news-blue');
};
