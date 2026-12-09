import { getLayerCornerRadii } from './get-layer-corner-radii.js';
export function drawFeatheredLayerToCanvas(ctx, layer, img, scaleFactor = 2) {
  const fullW = Math.max(1, Math.round(layer.width * scaleFactor));
  const fullH = Math.max(1, Math.round(layer.height * scaleFactor));

  const cT = Math.max(0, Math.min(99, layer.cropTop || 0)) / 100;
  const cB = Math.max(0, Math.min(99, layer.cropBottom || 0)) / 100;
  const cL = Math.max(0, Math.min(99, layer.cropLeft || 0)) / 100;
  const cR = Math.max(0, Math.min(99, layer.cropRight || 0)) / 100;

  const fT = Math.max(0, Math.min(100, layer.featherTop || 0)) / 100;
  const fB = Math.max(0, Math.min(100, layer.featherBottom || 0)) / 100;
  const fL = Math.max(0, Math.min(100, layer.featherLeft || 0)) / 100;
  const fR = Math.max(0, Math.min(100, layer.featherRight || 0)) / 100;
  const fRad = Math.max(0, Math.min(100, layer.featherRadial || 0)) / 100;

  // Create an offscreen buffer for the layer
  const offCanvas = document.createElement('canvas');
  offCanvas.width = fullW;
  offCanvas.height = fullH;
  const offCtx = offCanvas.getContext('2d');

  // Apply filters on offscreen context
  const filters = [];
  if ((layer.invert || 0) > 0) filters.push(`invert(${layer.invert}%)`);
  if (layer.brightness !== undefined && layer.brightness !== 100) filters.push(`brightness(${layer.brightness}%)`);
  if (layer.contrast !== undefined && layer.contrast !== 100) filters.push(`contrast(${layer.contrast}%)`);
  if ((layer.grayscale || 0) > 0) filters.push(`grayscale(${layer.grayscale}%)`);
  if (filters.length > 0) {
    offCtx.filter = filters.join(' ');
  }

  // Draw base image or shape fill onto buffer
  if (layer.type === 'shape') {
    const fOp = (layer.fillOpacity !== undefined ? layer.fillOpacity : 100) / 100;
    offCtx.save();
    offCtx.globalAlpha = fOp;
    offCtx.fillStyle = layer.fillColor || '#8a1538';
    offCtx.fillRect(0, 0, fullW, fullH);
    offCtx.restore();
  } else if (img) {
    offCtx.drawImage(img, 0, 0, fullW, fullH);
  }
  offCtx.filter = 'none';

  // Apply border radius / rounded corners clipping on offscreen buffer if set
  // roundRect takes an ARRAY of four radii, which is exactly what the descriptor returns — so
  // the canvas expresses per-corner rounding natively rather than approximating it.
  const radiusPx = getLayerCornerRadii(layer, fullW, fullH);
  if (radiusPx.some(r => r > 0)) {
    offCtx.globalCompositeOperation = 'destination-in';
    offCtx.beginPath();
    if (typeof offCtx.roundRect === 'function') {
      offCtx.roundRect(0, 0, fullW, fullH, radiusPx);
    } else {
      offCtx.ellipse(fullW / 2, fullH / 2, fullW / 2, fullH / 2, 0, 0, Math.PI * 2);
    }
    offCtx.fillStyle = '#000000';
    offCtx.fill();
    offCtx.globalCompositeOperation = 'source-over';
  }

  // Apply cropping by clearing outside the cropped region
  if (cT > 0) {
    offCtx.clearRect(0, 0, fullW, fullH * cT);
  }
  if (cB > 0) {
    offCtx.clearRect(0, fullH * (1 - cB), fullW, fullH * cB);
  }
  if (cL > 0) {
    offCtx.clearRect(0, 0, fullW * cL, fullH);
  }
  if (cR > 0) {
    offCtx.clearRect(fullW * (1 - cR), 0, fullW * cR, fullH);
  }

  // Calculate remaining uncropped rectangle
  const unX = fullW * cL;
  const unY = fullH * cT;
  const unW = Math.max(1, fullW * (1 - cL - cR));
  const unH = Math.max(1, fullH * (1 - cT - cB));

  // Apply directional gradient feathering masks
  const fLen = (layer.featherLength !== undefined ? layer.featherLength : 100) / 100;
  if (fT > 0 || fB > 0 || fL > 0 || fR > 0 || fRad > 0) {
    offCtx.globalCompositeOperation = 'destination-in';

    if (fT > 0) {
      const gradT = offCtx.createLinearGradient(0, unY, 0, unY + unH * fT * fLen);
      gradT.addColorStop(0, 'rgba(0, 0, 0, 0)');
      gradT.addColorStop(1, 'rgba(0, 0, 0, 1)');
      offCtx.fillStyle = gradT;
      offCtx.fillRect(0, 0, fullW, fullH);
    }

    if (fB > 0) {
      const gradB = offCtx.createLinearGradient(0, unY + unH, 0, unY + unH * (1 - fB * fLen));
      gradB.addColorStop(0, 'rgba(0, 0, 0, 0)');
      gradB.addColorStop(1, 'rgba(0, 0, 0, 1)');
      offCtx.fillStyle = gradB;
      offCtx.fillRect(0, 0, fullW, fullH);
    }

    if (fL > 0) {
      const gradL = offCtx.createLinearGradient(unX, 0, unX + unW * fL * fLen, 0);
      gradL.addColorStop(0, 'rgba(0, 0, 0, 0)');
      gradL.addColorStop(1, 'rgba(0, 0, 0, 1)');
      offCtx.fillStyle = gradL;
      offCtx.fillRect(0, 0, fullW, fullH);
    }

    if (fR > 0) {
      const gradR = offCtx.createLinearGradient(unX + unW, 0, unX + unW * (1 - fR * fLen), 0);
      gradR.addColorStop(0, 'rgba(0, 0, 0, 0)');
      gradR.addColorStop(1, 'rgba(0, 0, 0, 1)');
      offCtx.fillStyle = gradR;
      offCtx.fillRect(0, 0, fullW, fullH);
    }

    if (fRad > 0) {
      const cX = unX + unW / 2;
      const cY = unY + unH / 2;
      const rMax = Math.max(unW, unH) / 2;
      const rInner = Math.max(0, rMax * (1 - fRad * fLen));
      const gradRad = offCtx.createRadialGradient(cX, cY, rInner, cX, cY, rMax);
      gradRad.addColorStop(0, 'rgba(0, 0, 0, 1)');
      gradRad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      offCtx.fillStyle = gradRad;
      offCtx.fillRect(0, 0, fullW, fullH);
    }

    offCtx.globalCompositeOperation = 'source-over';
  }

  // Draw offscreen buffer to main canvas with rotation, scale, flip, shadow, and opacity
  ctx.save();
  const targetX = layer.x * scaleFactor;
  const targetY = layer.y * scaleFactor;
  const centerX = targetX + fullW / 2;
  const centerY = targetY + fullH / 2;

  ctx.globalAlpha = Math.max(0, Math.min(1, (layer.opacity || 100) / 100));

  // Configure Shadow
  if ((layer.shadowBlur || 0) > 0) {
    ctx.shadowBlur = (layer.shadowBlur || 0) * scaleFactor;
    ctx.shadowOffsetX = (layer.shadowX || 0) * scaleFactor;
    ctx.shadowOffsetY = (layer.shadowY || 4) * scaleFactor;
    ctx.shadowColor = layer.shadowColor || '#000000';
  }

  ctx.translate(centerX, centerY);
  ctx.rotate(((layer.rotate || 0) * Math.PI) / 180);

  const scaleX = layer.flipX ? -1 : 1;
  const scaleY = layer.flipY ? -1 : 1;
  ctx.scale(scaleX, scaleY);

  ctx.drawImage(offCanvas, -fullW / 2, -fullH / 2, fullW, fullH);

  // Draw Stroke if configured
  const strokeW = (layer.strokeWidth || 0) * scaleFactor;
  if (strokeW > 0) {
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = strokeW;
    ctx.strokeStyle = layer.strokeColor || '#8a1538';
    // Same shared radius as the fill and the preview, so a stroked rounded rectangle
    // does not trace a different curve from the shape it outlines.
    const strokeRadPx = getLayerCornerRadii(layer, fullW, fullH);
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(-fullW / 2, -fullH / 2, fullW, fullH, strokeRadPx);
    } else {
      ctx.rect(-fullW / 2, -fullH / 2, fullW, fullH);
    }
    ctx.stroke();
  }

  ctx.restore();
}
