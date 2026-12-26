// Executed in the renderer page with an explicit timestamp; preview and export share identical animation.
function paintVideoFrame(config, time) {
  if (!config || !Array.isArray(config.layers)) {
    console.warn('[QNA video] paintVideoFrame: config.layers missing');
    return;
  }
  const isV3 = (Number(config.aeLayoutVersion) || 0) >= 3;
  const isStory = config.height === 1920 || String(config.clipId || '').includes('story');
  for (let i = 0; i < config.layers.length; i += 1) {
    const l = config.layers[i];
    const node = document.getElementById('layer' + i);
    if (!node) continue;
    const on = time >= l.start && time < l.end;
    const progress = l.enter ? Math.min(1, Math.max(0, (time - l.start) / l.enter)) : 1;
    const out = l.exit ? Math.min(1, Math.max(0, (l.end - time) / l.exit)) : 1;
    const u = progress * out;
    const smooth = u * u * (3 - 2 * u);

    if (isV3 && l.effect !== 'fade') {
      node.style.visibility = on ? 'visible' : 'hidden';
      node.style.transformOrigin = '';
      node.style.webkitMaskImage = 'none';
      node.style.maskImage = 'none';
      if (l.effect === 'none') {
        node.style.opacity = on ? '1' : '0';
        node.style.filter = 'none';
        node.style.transform = 'none';
        node.style.clipPath = 'none';
        continue;
      }
      if (l.effect === 'blur') {
        const inv = 1 - u;
        const op = on ? (1 - Math.pow(inv, 5)) : 0;
        const blurPx = u < 0.999 ? (18 * inv * inv) : 0;
        node.style.opacity = String(Math.round(op * 1000) / 1000);
        node.style.filter = blurPx > 0.05 ? 'blur(' + blurPx.toFixed(2) + 'px)' : 'none';
        node.style.transform = 'none';
        node.style.clipPath = 'none';
        continue;
      }
      const scale = l.field.startsWith('doha_') ? 1.1 : 0.9;
      node.style.opacity = on ? '1' : '0';
      node.style.filter = 'none';
      if (l.field.endsWith('_name')) {
        const dy = 74.5 * scale * (1 - smooth);
        node.style.transform = u < 0.999 ? 'translateY(' + dy.toFixed(2) + 'px)' : 'none';
        node.style.clipPath = u < 0.999 ? 'inset(-10px -10px ' + Math.max(0, dy).toFixed(2) + 'px -10px)' : 'none';
      } else {
        const slideDy = l.field === 'heading' ? (isStory ? -122 : -104) : (-76.4 * scale);
        const dy = slideDy * (1 - smooth);
        node.style.transform = u < 0.999 ? 'translateY(' + dy.toFixed(2) + 'px)' : 'none';
        node.style.clipPath = u < 0.999 ? 'inset(' + Math.max(0, -dy).toFixed(2) + 'px -20px -20px -20px)' : 'none';
      }
      continue;
    }

    const p = (1 - Math.pow(1 - progress, 3)) * out;
    const w = Math.min(1, Math.max(0, (progress - 0.03) / 0.75));
    const m = Math.pow(w, 0.85);
    const op = u <= 0.03 ? 0 : Math.min(1, Math.pow((u - 0.03) / 0.97, 0.76));
    const k0 = Math.max(l.start || 0, 0.4);
    const k1 = Math.max(k0 + 0.1, Math.min(l.end || 13, 12.44));
    const scale = 0.985 + 0.102 * Math.min(1, Math.max(0, (time - k0) / (k1 - k0)));
    const cy = Number((112 - m * 52).toFixed(5));
    const rx = Number((14 + m * 68).toFixed(5));
    const ry = Number((42 + m * 125).toFixed(5));
    const inner = Number((m * 68).toFixed(5));
    const midStop = Math.min(96, inner + 26);
    const midA = Math.min(1, 0.45 + m * 0.55).toFixed(3);
    const mask = l.effect === 'fade' && w < 0.999
      ? 'radial-gradient(' + rx + '% ' + ry + '% at 50% ' + cy + '%,rgba(0,0,0,1) ' + inner + '%,rgba(0,0,0,' + midA + ') ' + midStop + '%,rgba(0,0,0,0) 100%)'
      : 'none';
    node.style.visibility = on ? 'visible' : 'hidden';
    node.style.opacity = l.effect === 'none' || l.effect === 'reveal' ? '1' : l.effect === 'fade' ? String(op) : String(p);
    node.style.filter = l.effect === 'blur' && u < 0.999 ? 'blur(' + (Math.pow(1 - u, 1.4) * 24).toFixed(2) + 'px)' : 'none';
    node.style.transformOrigin = l.effect === 'fade' ? 'center center' : '';
    node.style.transform = l.effect === 'fade'
      ? 'scale(' + scale.toFixed(4) + ')'
      : (l.effect === 'reveal' && p < 0.999 ? 'translateY(' + ((1 - p) * 100).toFixed(2) + '%)' : 'none');
    if (l.field === 'heading' && typeof window !== 'undefined' && window.QNA?.prepareWeatherTitleRaster && window.QNA?.getWeatherTitleMotion) {
      const raster = window.QNA.prepareWeatherTitleRaster(node);
      if (raster) {
        const motion = window.QNA.getWeatherTitleMotion(config.period, time);
        const baseSize = config.period === 'evening' ? 67.3 : 70.8;
        const sx = motion.width * (l.size / baseSize) / raster.width;
        const sy = motion.height * (l.size / baseSize) / raster.height;
        const baseX = config.period === 'evening' ? 60 : 58.5;
        const baseY = config.period === 'evening' ? 241 : 231;
        const dx = motion.centerX + (l.x - baseX) + (l.width - 960) / 2 - (l.x + raster.centerX);
        const dy = motion.centerY + (l.y - baseY) - (l.y + raster.centerY);
        node.style.transformOrigin = raster.centerX.toFixed(4) + 'px ' + raster.centerY.toFixed(4) + 'px';
        node.style.transform = 'translate(' + dx.toFixed(5) + 'px,' + dy.toFixed(5) + 'px) scale(' + sx.toFixed(6) + ',' + sy.toFixed(6) + ')';
      }
    }
    node.style.clipPath = l.effect === 'reveal' && p < 0.999 ? 'inset(-20px -20px ' + ((1 - p) * 100).toFixed(2) + '% -20px)' : 'none';
    node.style.webkitMaskImage = mask;
    node.style.maskImage = mask;
  }
}

if (typeof module !== 'undefined') module.exports = paintVideoFrame;
if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.paintVideoFrame = paintVideoFrame;
}
