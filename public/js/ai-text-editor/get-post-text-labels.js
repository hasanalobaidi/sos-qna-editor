// «✨ تحرير النص AI» — { key: label } of the text fields of the open post, as the panel names them (v3.14.241). For Helium and the chat lines.
function getPostTextLabels() {
  return Object.fromEntries(window.QNA.listPostTextInputs().map((one) => [one.key, one.label]));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getPostTextLabels = getPostTextLabels;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getPostTextLabels;
