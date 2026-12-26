// Measures whether the rendered headline lines actually fit inside the
// #headline background box of the preview iframe, using real DOM layout
// (getBoundingClientRect / scrollWidth) instead of canvas.measureText —
// so measurement always matches what the browser will paint.
// Returns { applicable, fits, overflowPx, box, exclusions } where box and
// exclusions are rects in 1080×1350 canvas coordinates (used later by the
// exported-pixels verification).
window.QNA = window.QNA || {};
window.QNA.getHeadlineFitReport = function getHeadlineFitReport(previewFrame) {
  const notApplicable = { applicable: false, fits: true, overflowPx: 0, box: null, exclusions: [] };
  const win = previewFrame && previewFrame.contentWindow;
  const doc = win && win.document;
  if (!doc) return notApplicable;

  const canvasEl = doc.getElementById('canvas');
  const headline = doc.getElementById('headline');
  const headlineText = doc.getElementById('headlineText');
  if (!canvasEl || !headline || !headlineText) return notApplicable;

  const style = win.getComputedStyle(headline);
  if (style.display === 'none' || style.visibility === 'hidden') return notApplicable;

  const lineEls = Array.from(headlineText.querySelectorAll('.headline-line'));
  if (!lineEls.length) return notApplicable;

  const canvasRect = canvasEl.getBoundingClientRect();
  if (!canvasRect.width || !canvasRect.height) return notApplicable;
  const scale = canvasRect.width / 1080;

  const toCanvasRect = rect => ({
    left: (rect.left - canvasRect.left) / scale,
    top: (rect.top - canvasRect.top) / scale,
    right: (rect.right - canvasRect.left) / scale,
    bottom: (rect.bottom - canvasRect.top) / scale
  });

  const boxRect = toCanvasRect(headline.getBoundingClientRect());
  const padLeft = (parseFloat(style.paddingLeft) || 0);
  const padRight = (parseFloat(style.paddingRight) || 0);
  const innerWidth = (boxRect.right - boxRect.left) - padLeft - padRight;

  let overflowPx = 0;

  // Horizontal: a line wider than its container (kashida-inflated line
  // rendered with a wider font than it was measured with).
  lineEls.forEach(el => {
    overflowPx = Math.max(overflowPx, el.scrollWidth - el.clientWidth);
    const r = toCanvasRect(el.getBoundingClientRect());
    overflowPx = Math.max(overflowPx, (r.right - r.left) - innerWidth - 1);
  });

  // Vertical: wrong-font wraps produce extra visual lines that spill past
  // the box top/bottom (the text block is vertically centered).
  const textRect = toCanvasRect(headlineText.getBoundingClientRect());
  overflowPx = Math.max(
    overflowPx,
    textRect.bottom - boxRect.bottom,
    boxRect.top - textRect.top
  );

  // Areas legitimately painted outside the headline box that the pixel
  // verification must ignore (date box, T2 preamble band).
  const exclusions = [];
  ['dateBox', 't2Background'].forEach(id => {
    const el = doc.getElementById(id);
    if (!el) return;
    const s = win.getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden') return;
    exclusions.push(toCanvasRect(el.getBoundingClientRect()));
  });

  return {
    applicable: true,
    fits: overflowPx <= 1.5,
    overflowPx: Math.max(0, overflowPx),
    box: boxRect,
    exclusions
  };
};
