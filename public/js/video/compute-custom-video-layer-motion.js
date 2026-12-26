(function (root) {
  function computeCustomVideoLayerMotion(layer, time, totalDuration) {
    if (!layer || typeof layer !== 'object') {
      console.warn('[QNA][video-studio] computeCustomVideoLayerMotion: layer missing');
      return { visible: false, opacity: '0', filter: 'none', clipPath: 'none', transform: 'none', maskImage: 'none' };
    }
    if (layer.visible === false) {
      return { visible: false, opacity: '0', filter: 'none', clipPath: 'none', transform: 'none', maskImage: 'none' };
    }
    const dur = Math.max(1, Number(totalDuration) || 12.36);
    const start = Math.max(0, Number(layer.start) || 0);
    const end = Math.min(dur, layer.end !== undefined && layer.end !== null ? Number(layer.end) : dur);
    const t = Number(time) || 0;
    if (t < start || t > end) {
      return { visible: false, opacity: '0', filter: 'none', clipPath: 'none', transform: 'none', maskImage: 'none' };
    }

    const baseOpacity = Math.max(0.05, Math.min(1, Number(layer.opacity ?? 1)));
    const inEffect = String(layer.inEffect || layer.effect || 'fade');
    const outEffect = String(layer.outEffect || 'none');
    const inDur = Math.max(0.08, Math.min(5, Number(layer.inDuration ?? layer.fade ?? 0.6)));
    const outDur = Math.max(0.08, Math.min(5, Number(layer.outDuration ?? 0.6)));

    let opacity = baseOpacity;
    let filter = 'none';
    let clipPath = 'none';
    let transform = 'none';
    let maskImage = 'none';

    const elapsedIn = t - start;
    if (inEffect !== 'none' && elapsedIn < inDur) {
      const u = Math.max(0, Math.min(1, elapsedIn / inDur));
      const easeOut = 1 - Math.pow(1 - u, 3);
      const h = Math.max(48, Number(layer.height) || Number(layer.fontSize || 48) * 1.35);
      const w = Math.max(120, Number(layer.width) || 400);

      if (inEffect === 'fade') {
        opacity = baseOpacity * easeOut;
      } else if (inEffect === 'ae-title-mask') {
        const wMask = Math.max(0, Math.min(1, (u - 0.03) / 0.85));
        const cy = (112 - 52 * wMask).toFixed(1);
        const rx = (55 + 95 * wMask).toFixed(1);
        const ry = (38 + 85 * wMask).toFixed(1);
        const inner = Math.max(0, wMask * 72).toFixed(1);
        const outer = Math.min(100, 35 + wMask * 65).toFixed(1);
        maskImage = `radial-gradient(${rx}% ${ry}% at 50% ${cy}%, rgba(0,0,0,1) ${inner}%, rgba(0,0,0,0) ${outer}%)`;
        opacity = baseOpacity * Math.pow(Math.max(0, (u - 0.02) / 0.98), 0.76);
        const sc = (0.985 + 0.015 * easeOut).toFixed(4);
        transform = `scale(${sc})`;
      } else if (inEffect === 'slide-down-clip') {
        const rem = Math.max(0, (1 - easeOut) * h);
        clipPath = `inset(${rem.toFixed(2)}px -60px -60px -60px)`;
        transform = `translateY(-${rem.toFixed(2)}px)`;
      } else if (inEffect === 'slide-up-clip' || inEffect === 'rise') {
        const rem = Math.max(0, (1 - easeOut) * h);
        clipPath = `inset(-60px -60px ${rem.toFixed(2)}px -60px)`;
        transform = `translateY(${rem.toFixed(2)}px)`;
      } else if (inEffect === 'slide-right') {
        const rem = Math.max(0, (1 - easeOut) * Math.min(260, w * 0.45));
        opacity = baseOpacity * easeOut;
        transform = `translateX(-${rem.toFixed(2)}px)`;
      } else if (inEffect === 'slide-left') {
        const rem = Math.max(0, (1 - easeOut) * Math.min(260, w * 0.45));
        opacity = baseOpacity * easeOut;
        transform = `translateX(${rem.toFixed(2)}px)`;
      } else if (inEffect === 'blur') {
        const quint = 1 - Math.pow(1 - u, 5);
        const b = Math.max(0, (1 - u) * (1 - u) * 18);
        opacity = baseOpacity * quint;
        filter = b > 0.15 ? `blur(${b.toFixed(2)}px)` : 'none';
      } else if (inEffect === 'scale-pop') {
        opacity = baseOpacity * easeOut;
        const sc = 0.78 + 0.22 * easeOut;
        transform = `scale(${sc.toFixed(4)})`;
      }
    }

    const remainOut = end - t;
    if (outEffect !== 'none' && remainOut < outDur) {
      const uOut = Math.max(0, Math.min(1, remainOut / outDur));
      const easeOut = 1 - Math.pow(1 - uOut, 3);
      const h = Math.max(48, Number(layer.height) || Number(layer.fontSize || 48) * 1.35);
      const w = Math.max(120, Number(layer.width) || 400);

      if (outEffect === 'fade-out') {
        opacity = Math.min(opacity, baseOpacity * easeOut);
      } else if (outEffect === 'slide-up-out') {
        const shift = Math.max(0, (1 - easeOut) * h);
        clipPath = `inset(${shift.toFixed(2)}px -60px -60px -60px)`;
        transform = `translateY(-${shift.toFixed(2)}px)`;
      } else if (outEffect === 'slide-down-out') {
        const shift = Math.max(0, (1 - easeOut) * h);
        clipPath = `inset(-60px -60px ${shift.toFixed(2)}px -60px)`;
        transform = `translateY(${shift.toFixed(2)}px)`;
      } else if (outEffect === 'slide-right-out') {
        const shift = Math.max(0, (1 - easeOut) * Math.min(260, w * 0.45));
        opacity = Math.min(opacity, baseOpacity * easeOut);
        transform = `translateX(${shift.toFixed(2)}px)`;
      } else if (outEffect === 'slide-left-out') {
        const shift = Math.max(0, (1 - easeOut) * Math.min(260, w * 0.45));
        opacity = Math.min(opacity, baseOpacity * easeOut);
        transform = `translateX(-${shift.toFixed(2)}px)`;
      } else if (outEffect === 'blur-out') {
        const b = Math.max(0, (1 - easeOut) * 18);
        opacity = Math.min(opacity, baseOpacity * easeOut);
        filter = b > 0.15 ? `blur(${b.toFixed(2)}px)` : filter;
      } else if (outEffect === 'scale-out') {
        opacity = Math.min(opacity, baseOpacity * easeOut);
        const sc = 0.8 + 0.2 * easeOut;
        transform = `scale(${sc.toFixed(4)})`;
      }
    }

    return {
      visible: true,
      opacity: opacity.toFixed(3),
      filter,
      clipPath,
      transform,
      maskImage
    };
  }

  root.QNA = root.QNA || {};
  root.QNA.computeCustomVideoLayerMotion = computeCustomVideoLayerMotion;
  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.computeCustomVideoLayerMotion = computeCustomVideoLayerMotion;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = computeCustomVideoLayerMotion;
  }
})(typeof window !== 'undefined' ? window : globalThis);
