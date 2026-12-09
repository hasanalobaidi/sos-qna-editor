window.QNA = window.QNA || {};

// Single-function module: Renders proportional QNA logos maintaining exact aspect ratios without stretching or distortion.
window.QNA.drawProportionalLogo = function drawProportionalLogo(ctx, img, targetX, targetY, targetWidth, targetHeight, align) {
  if (!ctx || !img || !img.complete || !img.naturalWidth || !img.naturalHeight) return false;

  const natW = img.naturalWidth;
  const natH = img.naturalHeight;
  const targetRatio = targetWidth / targetHeight;
  const imgRatio = natW / natH;

  let drawW = targetWidth;
  let drawH = targetHeight;

  if (imgRatio > targetRatio) {
    // Image is wider than bounding box: fit width, scale height
    drawW = targetWidth;
    drawH = targetWidth / imgRatio;
  } else {
    // Image is taller than bounding box: fit height, scale width
    drawH = targetHeight;
    drawW = targetHeight * imgRatio;
  }

  let posX = targetX;
  let posY = targetY;

  const alignment = align || 'center';
  if (alignment === 'center') {
    posX = targetX + (targetWidth - drawW) / 2;
    posY = targetY + (targetHeight - drawH) / 2;
  } else if (alignment === 'left') {
    posX = targetX;
    posY = targetY + (targetHeight - drawH) / 2;
  } else if (alignment === 'right') {
    posX = targetX + (targetWidth - drawW);
    posY = targetY + (targetHeight - drawH) / 2;
  }

  ctx.drawImage(img, posX, posY, drawW, drawH);
  return true;
};
