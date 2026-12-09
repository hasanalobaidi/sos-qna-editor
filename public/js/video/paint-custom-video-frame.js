(function (root) {
  function paintCustomVideoFrame(project, time) {
    if (!project || !Array.isArray(project.layers)) {
      console.warn('[QNA][video-studio] paintCustomVideoFrame: project or layers missing');
      return;
    }
    const g = typeof window !== 'undefined' ? window : globalThis;
    const computeMotion =
      (g.QNA && g.QNA.computeCustomVideoLayerMotion) ||
      (typeof require === 'function' ? require('./compute-custom-video-layer-motion') : null);
    if (!computeMotion) {
      console.warn('[QNA][video-studio] paintCustomVideoFrame: computeCustomVideoLayerMotion missing');
      return;
    }
    const dur = Number(project.duration) || 12.36;
    project.layers.forEach((layer, idx) => {
      const el = typeof document !== 'undefined' ? document.getElementById('customLayer' + idx) : null;
      if (!el) return;
      const m = computeMotion(layer, time, dur);
      el.style.visibility = m.visible ? 'visible' : 'hidden';
      el.style.opacity = m.opacity;
      el.style.filter = m.filter;
      el.style.clipPath = m.clipPath;
      el.style.transform = m.transform;
      el.style.webkitMaskImage = m.maskImage;
      el.style.maskImage = m.maskImage;
    });
  }

  root.QNA = root.QNA || {};
  root.QNA.paintCustomVideoFrame = paintCustomVideoFrame;
  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.paintCustomVideoFrame = paintCustomVideoFrame;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = paintCustomVideoFrame;
  }
})(typeof window !== 'undefined' ? window : globalThis);
