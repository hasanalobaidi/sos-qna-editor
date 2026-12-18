window.QNA = window.QNA || {};

// Small JPEG thumbnail for a template card (≈30 KB instead of the 1 MB full preview PNG).
// /images/template-previews/<name>.png → /images/template-previews/thumbs/<name>.jpg; other URLs are returned unchanged.
window.QNA.getPostTemplateThumbUrl = function getPostTemplateThumbUrl(url) {
  const match = String(url || '').match(/^\/images\/template-previews\/([^/?#]+)\.png$/);
  return match ? '/sos-qna-editor/images/template-previews/thumbs/' + match[1] + '.jpg' : url;
};
