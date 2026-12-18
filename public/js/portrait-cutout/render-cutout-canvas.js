window.QNA = window.QNA || {};

// Draws the original pixels with the given alpha into a canvas (created once per dialog and reused).
window.QNA.renderCutoutCanvas = function renderCutoutCanvas(sourceCanvas, alpha, target) {
  const canvas = target || document.createElement('canvas');
  canvas.width = sourceCanvas.width; canvas.height = sourceCanvas.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(sourceCanvas, 0, 0);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  for (let p = 0; p < alpha.length; p++) data.data[p * 4 + 3] = alpha[p];
  ctx.putImageData(data, 0, 0);
  return canvas;
};
