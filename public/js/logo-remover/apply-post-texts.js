// Helium chat — puts new texts in the post like typing them, so the preview, limits and logs work as usual (v3.14.220).
// texts: { headline?, t2?, … } (keys of list-post-text-inputs.js); expected: the texts Helium saw. A field the editor changed meanwhile is never overwritten.
// Returns { changed: [{ field, before, after }], skipped: [field] }.
function applyPostTexts(texts, expected) {
  const inputs = Object.fromEntries(window.QNA.listPostTextInputs().map((one) => [one.key, one.input]));
  const now = window.QNA.readPostTexts();
  const result = { changed: [], skipped: [] };
  Object.keys(texts).forEach((field) => {
    if (typeof texts[field] !== 'string') return;
    if (!inputs[field] || now[field] !== expected[field]) { result.skipped.push(field); return; }
    const input = inputs[field];
    input.value = texts[field];
    input.dispatchEvent(new Event('input', { bubbles: true }));
    result.changed.push({ field, before: now[field], after: input.value }); // a template may clean the text
  });
  return result;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyPostTexts = applyPostTexts;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyPostTexts;
