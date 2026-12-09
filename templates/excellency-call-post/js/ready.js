window.QNA.ready = async function() {
  // The default anabi terms must be applied before any export capture
  if (window.QNA.anabiTermsReady) {
    try {
      await window.QNA.anabiTermsReady;
    } catch (_) {
      // A missing term list must never block a render
    }
  }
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
  if (window.QNA.refitExcellencyCallerLinesAfterFonts) window.QNA.refitExcellencyCallerLinesAfterFonts(); // v3.14.54 hook (re-fits with the real fonts)
  if (window.QNA.alignExcellencyCallerBaselines) window.QNA.alignExcellencyCallerBaselines(); // v3.14.53 hook
};
