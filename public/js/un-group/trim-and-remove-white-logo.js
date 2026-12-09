import { removeWhiteFromImageData } from '../image-editor/remove-white-from-image-data.js';

// Detects the non-white bounding box of a logo, trims unnecessary white margins,
// makes pure and near-white pixels transparent, and centers the logo in a target box with equal padding.
export function trimAndRemoveWhiteLogo(imageSource, targetWidth = 880, targetHeight = 480) {
  if (!imageSource) return null;

  const srcW = imageSource.naturalWidth || imageSource.width || 400;
  const srcH = imageSource.naturalHeight || imageSource.height || 300;

  // Step 1: Draw source onto temporary canvas to inspect pixels
  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = srcW;
  tempCanvas.height = srcH;
  const tempCtx = tempCanvas.getContext('2d');
  tempCtx.drawImage(imageSource, 0, 0, srcW, srcH);

  const imgData = tempCtx.getImageData(0, 0, srcW, srcH);
  const data = imgData.data;

  // Step 2: Detect non-white content bounding box
  let minX = srcW;
  let maxX = 0;
  let minY = srcH;
  let maxY = 0;
  let hasWhiteBg = false;

  // Check border pixels to verify if image has a light/white background
  let borderLightCount = 0;
  let borderTotal = 0;
  for (let x = 0; x < srcW; x += Math.max(1, Math.floor(srcW / 20))) {
    // top row
    const topIdx = (0 * srcW + x) * 4;
    if (data[topIdx] > 225 && data[topIdx + 1] > 225 && data[topIdx + 2] > 225) borderLightCount++;
    // bottom row
    const botIdx = ((srcH - 1) * srcW + x) * 4;
    if (data[botIdx] > 225 && data[botIdx + 1] > 225 && data[botIdx + 2] > 225) borderLightCount++;
    borderTotal += 2;
  }
  hasWhiteBg = (borderLightCount / borderTotal) > 0.6;

  for (let y = 0; y < srcH; y++) {
    for (let x = 0; x < srcW; x++) {
      const idx = (y * srcW + x) * 4;
      const alpha = data[idx + 3];
      if (alpha === 0) continue;

      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const isWhite = (r >= 232 && g >= 232 && b >= 232);

      if (!isWhite) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  // If no content detected or already transparent, return processed image
  if (maxX < minX || maxY < minY) {
    removeWhiteFromImageData(imgData, 12, 8);
    tempCtx.putImageData(imgData, 0, 0);
    return tempCanvas;
  }

  // Step 3: Crop to content bounding box with a small breathing margin
  const pad = 6;
  const cropX = Math.max(0, minX - pad);
  const cropY = Math.max(0, minY - pad);
  const cropW = Math.min(srcW - cropX, (maxX - minX + 1) + pad * 2);
  const cropH = Math.min(srcH - cropY, (maxY - minY + 1) + pad * 2);

  const croppedCanvas = document.createElement('canvas');
  croppedCanvas.width = cropW;
  croppedCanvas.height = cropH;
  const croppedCtx = croppedCanvas.getContext('2d');
  croppedCtx.drawImage(tempCanvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

  // Step 4: Remove white pixels so no white background remains
  const croppedData = croppedCtx.getImageData(0, 0, cropW, cropH);
  removeWhiteFromImageData(croppedData, 15, 8);
  croppedCtx.putImageData(croppedData, 0, 0);

  // Step 5: Fit into target bounding box with equal transparent margin
  const finalCanvas = document.createElement('canvas');
  finalCanvas.width = targetWidth;
  finalCanvas.height = targetHeight;
  const finalCtx = finalCanvas.getContext('2d');

  const fitScale = Math.min(targetWidth / cropW, targetHeight / cropH);
  const drawW = Math.round(cropW * fitScale);
  const drawH = Math.round(cropH * fitScale);
  const drawX = Math.round((targetWidth - drawW) / 2);
  const drawY = Math.round((targetHeight - drawH) / 2);

  finalCtx.drawImage(croppedCanvas, drawX, drawY, drawW, drawH);
  return finalCanvas;
}
