// Renders the 1080x1350 background canvas (solid color, gradient, or preset/uploaded background image with fit mode) for the Post Template Builder.
export function renderPostBuilderBackgroundCanvas(state) {
  const s = state || {};
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');

  if (s.bgMode === 'gradient') {
    const grad = ctx.createLinearGradient(0, 0, 0, 1350);
    grad.addColorStop(0, s.bgColor || '#8A1538');
    grad.addColorStop(1, s.bgGradientEnd || '#5A0C23');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);
  } else {
    ctx.fillStyle = s.bgColor || '#8A1538';
    ctx.fillRect(0, 0, 1080, 1350);
  }

  const img = s.bgImageElement;
  if ((s.bgMode === 'preset' || s.bgMode === 'upload') && img && img.complete && img.naturalWidth > 0) {
    const fitMode = s.bgFitMode || 'cover';
    if (fitMode === 'stretch') {
      ctx.drawImage(img, 0, 0, 1080, 1350);
    } else if (fitMode === 'contain') {
      const scale = Math.min(1080 / img.naturalWidth, 1350 / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const drawX = (1080 - drawW) / 2;
      const drawY = (1350 - drawH) / 2;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    } else {
      const scale = Math.max(1080 / img.naturalWidth, 1350 / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const drawX = (1080 - drawW) / 2;
      const drawY = (1350 - drawH) / 2;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    }
  }

  return canvas;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderPostBuilderBackgroundCanvas = renderPostBuilderBackgroundCanvas;
}
