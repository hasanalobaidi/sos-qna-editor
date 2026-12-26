window.QNA.ready = async function ready() {
  for (const image of document.images) {
    if (!image.src) continue;
    try {
      await image.decode();
    } catch (_) {
      // A missing optional image must not block the template preview.
    }
  }
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  // v3.14.277: every export waits here, so the texts are centred once more with the final font, right before the picture
  window.QNA.center51Texts();
  if (typeof window.QNA.fitDateText === 'function') window.QNA.fitDateText();
};
