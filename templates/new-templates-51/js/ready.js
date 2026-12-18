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
};
