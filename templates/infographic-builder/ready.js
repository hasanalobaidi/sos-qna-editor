import waitForTemplateBackground from '/sos-qna-editor/public/js/infographics/wait-for-template-background.js';

// Export waits for fonts, the part drawing, the background plate and every picture.
export async function ready() {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  if (window.__builderRendering) await window.__builderRendering;
  await waitForTemplateBackground();
  if (window.__builderFooter) await window.__builderFooter; // v3.11.24: footer colour from the background
  if (window.__builderLogos) await window.__builderLogos; // v3.11.49: header logo group fitted
  for (const img of document.images) {
    if (!img.complete) { try { await img.decode(); } catch (_) {} }
  }
  return true;
}
