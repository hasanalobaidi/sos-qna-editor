window.QNA = window.QNA || {};

// Single-function module: Configures high-DPR 2D canvas context with pixel-crisp arcade rendering.
window.QNA.initGameCanvasContext = function initGameCanvasContext(canvas, targetWidth, targetHeight) {
  if (!canvas) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = targetWidth || 960;
  const h = targetHeight || 540;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.imageSmoothingEnabled = false;
  return { ctx, width: w, height: h, dpr };
};
