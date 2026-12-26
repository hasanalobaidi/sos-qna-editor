function isStatementPhotoOnlyTemplate(template) {
  return ['statements-post', 'statements-landscape-post', 'un-statement-portrait', 'un-statement-landscape', 'un-df-statement-portrait', 'un-df-statement-landscape', 'un-qnd-statement-portrait', 'un-qnd-statement-landscape'].includes(template);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isStatementPhotoOnlyTemplate = isStatementPhotoOnlyTemplate;
}
if (typeof module !== 'undefined') module.exports = isStatementPhotoOnlyTemplate;
