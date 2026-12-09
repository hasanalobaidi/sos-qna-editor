window.QNA.ready = async function() {
  for (const image of document.images) {
    if (!image.src || image.src.endsWith('/')) continue;
    try {
      await image.decode();
    } catch (_) {
      // Failed decodes must not block rendering of other content
    }
  }
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
};
