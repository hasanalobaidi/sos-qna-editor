// Signals when the template DOM, fonts, and flags are fully loaded for capture.
export async function readyGulfStandings() {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  const images = Array.from(document.querySelectorAll('.canvas img'));
  await Promise.all(images.map(img => {
    if (img.complete) return Promise.resolve();
    return new Promise(resolve => {
      img.addEventListener('load', resolve, { once: true });
      img.addEventListener('error', resolve, { once: true });
    });
  }));
  // Double-frame delay to ensure kashida text elongation and subpixel layout finish
  // without hanging when exported from a background Chrome tab.
  if (window.parent && window.parent !== window && window.parent.QNA && typeof window.parent.QNA.waitExportAnimationFrames === 'function') {
    await window.parent.QNA.waitExportAnimationFrames(window, 2);
  } else if (document.hidden || document.visibilityState === 'hidden') {
    if (document.documentElement) void document.documentElement.offsetHeight;
    await new Promise(r => setTimeout(r, 0));
  } else {
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  }
  return true;
}
