// Resolve the official UN badge PNGs for both Arabic and LTR languages without changing other templates or stored values.
export function resolveUnStatementBadgeImages(meta, layers) {
  if (!['un-statement-portrait', 'un-statement-landscape'].includes(meta.name)) return layers;
  return layers.map(layer => {
    if (!layer.referenceBadgeImage) return layer;
    const text = String(layer.text || '').trim();
    const isLtr = layer.direction === 'ltr';
    let variant;
    if (isLtr) {
      variant = (text.toLowerCase().includes('interview') || text.includes('حوار')) ? 'hewar-en' : 'speaking';
    } else {
      variant = text.includes('حوار') ? 'hewar' : 'tasreeh';
    }
    let src = `/sos-qna-editor/templates/${meta.templateDir || meta.name}/assets/statement-badge-${variant}.png`;
    let assetWidth = variant === 'hewar-en' ? 440 : 340;
    const assetHeight = 71;
    let resolvedWidth = layer.width || (layer.height * (assetWidth / assetHeight));
    let resolvedX = layer.x;

    const isCustomText = isLtr
      ? (text && !text.toLowerCase().includes('speaking') && !text.toLowerCase().includes('interview'))
      : (text && !text.includes('تصريح') && !text.includes('حوار'));
    if (isCustomText && typeof document !== 'undefined') {
      try {
        const cvs = document.createElement('canvas');
        const testCtx = cvs.getContext('2d');
        testCtx.font = '500 25.5px "DINNextArabic-Medium", sans-serif';
        const measuredTextWidth = testCtx.measureText(text).width;
        const boxWidth = Math.max(330, Math.round(measuredTextWidth + 80));
        assetWidth = boxWidth + 10;
        cvs.width = assetWidth;
        cvs.height = assetHeight;
        const ctx = cvs.getContext('2d');
        ctx.fillStyle = '#dcddde';
        ctx.fillRect(5, 5, boxWidth, 55);
        ctx.fillStyle = '#6799d8';
        ctx.fillRect(7, 66, boxWidth - 4, 2);
        ctx.fillStyle = '#676566';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '500 25.5px "DINNextArabic-Medium", sans-serif';
        ctx.fillText(text, assetWidth / 2, 32.5);
        src = cvs.toDataURL('image/png');

        resolvedWidth = (layer.height || 54.671) * (assetWidth / assetHeight);
        if (meta.name === 'un-statement-landscape') {
          resolvedX = (1080 - resolvedWidth) / 2;
        }
      } catch (_) {}
    }
    return {
      ...layer,
      type: 'image',
      src,
      x: resolvedX != null ? resolvedX : layer.x,
      width: resolvedWidth,
      originalWidth: assetWidth,
      originalHeight: assetHeight,
      opacity: text ? 100 : 0,
      fitScale: 1,
      rotate: 0
    };
  });
}
