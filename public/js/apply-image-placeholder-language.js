// Translates the "drop an image here" prompt shown inside an empty photo frame.
//
// This prompt is never exported - it disappears the moment an image is added,
// and is hidden during render - but it is the largest piece of text on an empty
// canvas, so leaving it in Arabic made the whole preview look untranslated even
// when everything around it had been done.
//
// The wording differs per template (a flag, one image, several images), so the
// English text lives in the template's own markup as data-placeholder-en rather
// than in a table here. This function only performs the swap. The authored
// Arabic is captured into data-placeholder-ar on first run, so switching back
// restores it exactly rather than reconstructing it.
function applyImagePlaceholderLanguage(contentLang) {
  const el = document.getElementById('placeholder');
  if (!el) return;

  if (!el.dataset.placeholderAr) el.dataset.placeholderAr = el.textContent.trim();

  const lang = String(contentLang || '').toLowerCase();
  if (window.QNA && typeof window.QNA.getForeignImagePlaceholderPrompt === 'function') {
    const foreignPrompt = window.QNA.getForeignImagePlaceholderPrompt(lang);
    if (foreignPrompt) {
      el.textContent = foreignPrompt;
      return;
    }
  }

  const english = el.dataset.placeholderEn;
  if (!english) return;

  el.textContent = window.QNA.isLtrContent(lang)
    ? english
    : el.dataset.placeholderAr;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyImagePlaceholderLanguage = applyImagePlaceholderLanguage;
}
