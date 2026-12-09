// Creates the official QNA maroon rounded badge capsule for statements-post in LTR languages.
export function resolveStatementsBadgeImages(meta, layers, isLtr, scale = 1) {
  if (!meta || meta.name !== 'statements-post' || !isLtr) return layers;

  return layers.map(layer => {
    if (layer.fieldName !== 'badge') return layer;
    const text = String(layer.text || '').trim() || 'Speaking to QNA';
    const scaleFactor = scale || 2.25;

    let src = '';
    const targetHeightCanvas = 48.3;
    let targetWidthCanvas = 353.22;

    if (typeof document !== 'undefined') {
      try {
        const cvs = document.createElement('canvas');
        const ctx = cvs.getContext('2d');
        if (ctx) {
          ctx.font = 'bold 30px "DINNextArabic-Bold", "DIN Next LT W23", sans-serif';
          const measured = ctx.measureText(text).width;
          targetWidthCanvas = Math.max(353.22, Math.min(520, Math.round(measured + 60)));

          // Render at 2x resolution for ultra-sharp canvas export
          const renderScale = 2;
          cvs.width = Math.round(targetWidthCanvas * renderScale);
          cvs.height = Math.round(targetHeightCanvas * renderScale);

          ctx.scale(renderScale, renderScale);
          ctx.beginPath();
          const r = 20;
          if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(0, 0, targetWidthCanvas, targetHeightCanvas, r);
          } else {
            ctx.rect(0, 0, targetWidthCanvas, targetHeightCanvas);
          }
          ctx.fillStyle = '#8A1538';
          ctx.fill();

          ctx.font = 'bold 30px "DINNextArabic-Bold", "DIN Next LT W23", sans-serif';
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(text, targetWidthCanvas / 2, targetHeightCanvas / 2 + 1);

          src = cvs.toDataURL('image/png');
        }
      } catch (_) {}
    }

    const widthWorkspace = targetWidthCanvas / scaleFactor;
    const heightWorkspace = targetHeightCanvas / scaleFactor;
    const xWorkspace = 526.11 / scaleFactor;
    const yWorkspace = 573.00 / scaleFactor;

    return {
      ...layer,
      type: 'image',
      src: src || layer.src,
      x: xWorkspace,
      y: yWorkspace,
      width: widthWorkspace,
      height: heightWorkspace,
      boxWidth: widthWorkspace,
      originalWidth: targetWidthCanvas,
      originalHeight: targetHeightCanvas,
      opacity: 100,
      fitScale: 1,
      rotate: 0,
      shadowBlur: 0
    };
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveStatementsBadgeImages = resolveStatementsBadgeImages;
}
