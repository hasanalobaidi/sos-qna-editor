import waitForTemplateBackground from '/sos-qna-editor/public/js/infographics/wait-for-template-background.js';

export async function ready() {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  // v3.09.48: the plate is a CSS background, not an <img>, so document.images below
  // never covers it — wait for it explicitly or the export can beat it to the paint.
  await waitForTemplateBackground();
  for (const img of document.images) {
    if (!img.complete) {
      try { await img.decode(); } catch (_) {}
    }
  }
  return true;
}
