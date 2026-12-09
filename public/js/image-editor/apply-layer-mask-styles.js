export function applyLayerMaskStyles(layer) {
  if (!layer || !layer.el) return;
  const el = layer.el;
  
  const cT = Math.max(0, Math.min(100, layer.cropTop || 0));
  const cR = Math.max(0, Math.min(100, layer.cropRight || 0));
  const cB = Math.max(0, Math.min(100, layer.cropBottom || 0));
  const cL = Math.max(0, Math.min(100, layer.cropLeft || 0));
  
  // Apply CSS clip-path for cropping
  if (cT > 0 || cR > 0 || cB > 0 || cL > 0) {
    el.style.clipPath = `inset(${cT}% ${cR}% ${cB}% ${cL}%)`;
    el.style.webkitClipPath = `inset(${cT}% ${cR}% ${cB}% ${cL}%)`;
  } else {
    el.style.clipPath = 'none';
    el.style.webkitClipPath = 'none';
  }
  
  const fT = Math.max(0, Math.min(100, layer.featherTop || 0));
  const fB = Math.max(0, Math.min(100, layer.featherBottom || 0));
  const fL = Math.max(0, Math.min(100, layer.featherLeft || 0));
  const fR = Math.max(0, Math.min(100, layer.featherRight || 0));
  const fRad = Math.max(0, Math.min(100, layer.featherRadial || 0));
  const fLen = (layer.featherLength !== undefined ? layer.featherLength : 100) / 100;
  
  const masks = [];
  if (fT > 0) {
    const stop = Math.max(1, fT * fLen);
    masks.push(`linear-gradient(to bottom, transparent 0%, black ${stop}%)`);
  }
  if (fB > 0) {
    const stop = Math.max(1, fB * fLen);
    masks.push(`linear-gradient(to top, transparent 0%, black ${stop}%)`);
  }
  if (fL > 0) {
    const stop = Math.max(1, fL * fLen);
    masks.push(`linear-gradient(to right, transparent 0%, black ${stop}%)`);
  }
  if (fR > 0) {
    const stop = Math.max(1, fR * fLen);
    masks.push(`linear-gradient(to left, transparent 0%, black ${stop}%)`);
  }
  if (fRad > 0) {
    const innerStop = Math.max(0, 100 - fRad * fLen);
    masks.push(`radial-gradient(ellipse at center, black ${innerStop}%, transparent 100%)`);
  }
  
  if (masks.length > 0) {
    const maskStr = masks.join(', ');
    el.style.maskImage = maskStr;
    el.style.webkitMaskImage = maskStr;
    el.style.maskComposite = 'intersect';
    el.style.webkitMaskComposite = 'source-in';
  } else {
    el.style.maskImage = 'none';
    el.style.webkitMaskImage = 'none';
    el.style.maskComposite = 'add';
    el.style.webkitMaskComposite = 'source-over';
  }
}
