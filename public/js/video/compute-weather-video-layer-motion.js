function computeWeatherVideoLayerMotion(t, item, kind) {
  const time = Number.isFinite(Number(t)) ? Number(t) : 0;
  const cfg = item && typeof item === 'object' ? item : {};
  if (kind === 'title') {
    const start = Number.isFinite(Number(cfg.start)) ? Number(cfg.start) : 0;
    const enter = Math.max(0.08, Number.isFinite(Number(cfg.enter)) ? Number(cfg.enter) : 0.56);
    const slideDy = Number.isFinite(Number(cfg.slideDy)) ? Number(cfg.slideDy) : -104;
    if (time < start) {
      return { visible: false, opacity: 0, dy: slideDy, blur: 0 };
    }
    const u = Math.max(0, Math.min(1, (time - start) / enter));
    const smooth = u * u * (3 - 2 * u);
    const dy = Math.round(slideDy * (1 - smooth) * 100) / 100;
    return { visible: true, opacity: 1, dy, blur: 0 };
  }
  if (kind === 'date') {
    const start = Number.isFinite(Number(cfg.start)) ? Number(cfg.start) : 0.56;
    const enter = Math.max(0.08, Number.isFinite(Number(cfg.enter)) ? Number(cfg.enter) : 0.84);
    const maxBlur = Number.isFinite(Number(cfg.maxBlur)) ? Number(cfg.maxBlur) : 18;
    if (time < start) {
      return { visible: false, opacity: 0, dy: 0, blur: maxBlur };
    }
    const u = Math.max(0, Math.min(1, (time - start) / enter));
    const inv = 1 - u;
    const opacity = Math.round((1 - Math.pow(inv, 5)) * 1000) / 1000;
    const blur = Math.round(maxBlur * inv * inv * 100) / 100;
    return { visible: true, opacity, dy: 0, blur };
  }
  const scale = Number.isFinite(Number(cfg.scale)) ? Number(cfg.scale) : 0.9;
  const pillStart = Number.isFinite(Number(cfg.start)) ? Number(cfg.start) : 1.56;
  const enter = Math.max(0.08, Number.isFinite(Number(cfg.enter)) ? Number(cfg.enter) : 0.40);
  const tempStart = pillStart + 0.08;
  let pillVisible = false;
  let pillDy = Math.round(74.5 * scale * 100) / 100;
  let cityNameDy = Math.round(66.4 * scale * 100) / 100;
  if (time >= pillStart) {
    pillVisible = true;
    const uP = Math.max(0, Math.min(1, (time - pillStart) / enter));
    const sP = uP * uP * (3 - 2 * uP);
    pillDy = Math.round(74.5 * scale * (1 - sP) * 100) / 100;
    cityNameDy = Math.round(66.4 * scale * (1 - sP) * 100) / 100;
  }
  let tempVisible = false;
  let boxDy = Math.round(-76.4 * scale * 100) / 100;
  let tempTextDy = Math.round(-58.2 * scale * 100) / 100;
  if (time >= tempStart) {
    tempVisible = true;
    const uT = Math.max(0, Math.min(1, (time - tempStart) / enter));
    const sT = uT * uT * (3 - 2 * uT);
    boxDy = Math.round(-76.4 * scale * (1 - sT) * 100) / 100;
    tempTextDy = Math.round(-58.2 * scale * (1 - sT) * 100) / 100;
  }
  return {
    visible: pillVisible,
    pillVisible,
    pillDy,
    cityNameDy,
    tempVisible,
    boxDy,
    tempTextDy
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.computeWeatherVideoLayerMotion = computeWeatherVideoLayerMotion;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = computeWeatherVideoLayerMotion;
}
