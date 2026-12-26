// Pre-export repair step for the verified export method. If the DOM fit
// report says a headline line escapes its background box, it: (1) waits for
// the iframe fonts, (2) re-runs the template's own setHeadline so lines are
// re-measured with the real font, and (3) as a last resort shrinks the
// rendered font size 1px at a time (down to 24px) until the DOM reports a
// clean fit. Returns the final fit report.
window.QNA = window.QNA || {};
window.QNA.refitHeadlineForExport = async function refitHeadlineForExport(previewFrame) {
  const win = previewFrame && previewFrame.contentWindow;
  const doc = win && win.document;
  const waitFrames = count => {
    if (window.QNA && typeof window.QNA.waitExportAnimationFrames === 'function') {
      return window.QNA.waitExportAnimationFrames(win || window, count);
    }
    return new Promise(resolve => {
      const raf = (win && win.requestAnimationFrame) ? win.requestAnimationFrame.bind(win) : requestAnimationFrame;
      const next = remaining => (remaining <= 0 ? resolve() : raf(() => next(remaining - 1)));
      next(count);
    });
  };

  let report = window.QNA.getHeadlineFitReport(previewFrame);
  if (!report.applicable || report.fits || !doc) return report;

  // Step 1 — make sure the real font is in, then let the template re-wrap.
  try {
    if (doc.fonts && doc.fonts.ready) await doc.fonts.ready;
  } catch (_) { /* best-effort */ }
  if (win.QNA && typeof win.QNA.setHeadline === 'function') {
    win.QNA.setHeadline(win.QNA.currentHeadlineText || '');
  }
  await waitFrames(2);
  report = window.QNA.getHeadlineFitReport(previewFrame);
  if (report.fits) return report;

  // Step 2 — emergency shrink: reduce the rendered font size until the DOM
  // says every line fits. Justified lines stretch back to full box width,
  // so the layout stays visually correct, just slightly smaller.
  const headlineText = doc.getElementById('headlineText');
  if (!headlineText) return report;
  let size = parseFloat(win.getComputedStyle(headlineText).fontSize) || 52;
  const minFontSize = 24;
  while (!report.fits && size > minFontSize) {
    size -= 1;
    headlineText.style.fontSize = size + 'px';
    await waitFrames(1);
    report = window.QNA.getHeadlineFitReport(previewFrame);
  }
  if (win.QNA && typeof win.QNA.center51Texts === 'function') win.QNA.center51Texts(); // the smaller text back in the middle
  return report;
};
