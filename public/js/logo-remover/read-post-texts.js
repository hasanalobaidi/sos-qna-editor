// Helium chat — the texts of the open post as the editor typed them (v3.14.220): { headline, t2, … }. headline / t2 = null when the
// template does not show the field; since v3.14.241 also the caller fields and the template's own fields (list-post-text-inputs.js).
function readPostTexts() {
  return Object.assign({ headline: null, t2: null }, Object.fromEntries(window.QNA.listPostTextInputs().map((one) => [one.key, one.input.value])));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readPostTexts = readPostTexts;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readPostTexts;
