window.QNA = window.QNA || {};

// Formats an imported counterpart portrait on an offscreen 911x1080 `<canvas>` in the user's Chrome browser
// using Argon's face bounding box with TRUE COVER (`scale >= minCoverScale`), ZERO blurred borders,
// and oversized dimension rejection (`maxDecodeSide = 2560`, `maxDecodePixels = 4,000,000`).
window.QNA.fitPortraitOnBrowserCanvas = function fitPortraitOnBrowserCanvas(options) {
  const opts = options || {};
  const portraitUrl = String(opts.portraitUrl || '').trim();
  const cropSpec = opts.cropSpec || {};
  const maxDecodeSide = Number(opts.maxDecodeSide) > 0 ? Number(opts.maxDecodeSide) : 2560;
  const maxDecodePixels = Number(opts.maxDecodePixels) > 0 ? Number(opts.maxDecodePixels) : 4000000;

  if (!portraitUrl) {
    return Promise.resolve({ ok: false, fittedPortraitUrl: '' });
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    const timer = setTimeout(() => {
      resolve({ ok: false, fittedPortraitUrl: opts.fallbackUrl || '' });
    }, 9000);

    img.onload = async () => {
      clearTimeout(timer);
      try {
        const rawW = img.naturalWidth || img.width || 0;
        const rawH = img.naturalHeight || img.height || 0;
        if (rawW <= 0 || rawH <= 0 || rawW > maxDecodeSide || rawH > maxDecodeSide || (rawW * rawH) > maxDecodePixels) {
          resolve({
            ok: false,
            skippedOversizedDecode: true,
            rejectedOversized: true,
            reason: 'image-dimensions-exceed-512mb-budget',
            fittedPortraitUrl: ''
          });
          return;
        }

        const targetW = 911;
        const targetH = 1080;
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ ok: false, fittedPortraitUrl: opts.fallbackUrl || '' });
          return;
        }

        const maxSide = 1280;
        const downScale = Math.min(1, maxSide / Math.max(rawW, rawH));
        const natW = Math.max(1, Math.round(rawW * downScale));
        const natH = Math.max(1, Math.round(rawH * downScale));

        const targetFrame = cropSpec.targetFrame || {
          targetHeadTopRatio: 0.12,
          targetHeadHeightRatio: 0.46,
          targetCenterXRatio: 0.50
        };

        const headHeightRatio = Math.max(0.18, Math.min(0.85, Number(cropSpec.headHeightRatio) || 0.50));
        const headTopRatio = Math.max(0.01, Math.min(0.60, Number(cropSpec.headTopRatio) || 0.12));
        const headCenterXRatio = Math.max(0.22, Math.min(0.78, Number(cropSpec.headCenterXRatio) || 0.50));
        const rotationDegrees = Math.max(-14, Math.min(14, Number(cropSpec.rotationDegrees) || 0));

        const minCoverScale = Math.max(targetW / natW, targetH / natH);
        const centerTargetXRatio = Number(targetFrame.targetCenterXRatio) || 0.50;
        const desiredHeadPx = targetH * (Number(targetFrame.targetHeadHeightRatio) || 0.46);
        const rawHeadPx = natH * headHeightRatio;
        const desiredScale = desiredHeadPx / Math.max(1, rawHeadPx);

        // Never scale below `minCoverScale` (true cover) and never over-zoom close-up portraits so both shoulders remain visible
        const scale = Math.max(minCoverScale, Math.min(minCoverScale * 1.65, desiredScale));

        const drawW = natW * scale;
        const drawH = natH * scale;
        const effectiveTopTarget = headHeightRatio >= 0.50
          ? 0.075
          : (Number(targetFrame.targetHeadTopRatio) || 0.11);

        const idealX = (targetW * centerTargetXRatio) - (drawW * headCenterXRatio);
        const idealY = (targetH * effectiveTopTarget) - (drawH * headTopRatio);

        const maxBleedX = targetW * 0.12;
        const maxBleedY = targetH * 0.08;
        const drawX = Math.min(maxBleedX, Math.max(targetW - drawW - maxBleedX, idealX));
        const drawY = Math.min(maxBleedY, Math.max(targetH - drawH - maxBleedY, idealY));

        const pivotX = targetW * 0.50;
        const pivotY = targetH * 0.48;
        ctx.save();
        if (Math.abs(rotationDegrees) >= 0.5) {
          ctx.translate(pivotX, pivotY);
          ctx.rotate((rotationDegrees * Math.PI) / 180);
          ctx.translate(-pivotX, -pivotY);
        }
        // Draw mirror-reflected tiles directly onto the 911x1080 target canvas (zero 9x intermediate canvas allocation)
        for (let gy = -1; gy <= 1; gy++) {
          for (let gx = -1; gx <= 1; gx++) {
            ctx.save();
            const tileX = drawX + (gx * drawW);
            const tileY = drawY + (gy * drawH);
            ctx.translate(
              gx < 0 ? tileX + drawW : tileX,
              gy < 0 ? tileY + drawH : tileY
            );
            ctx.scale(gx < 0 ? -1 : 1, gy < 0 ? -1 : 1);
            ctx.drawImage(img, 0, 0, drawW, drawH);
            ctx.restore();
          }
        }
        ctx.restore();

        const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
        const resp = await fetch('/api/phone-calls/upload-fitted-portrait', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dataUrl })
        });
        const uploaded = await resp.json();
        if (uploaded && uploaded.ok && uploaded.url) {
          resolve({
            ok: true,
            fittedPortraitUrl: uploaded.url,
            dataUrl
          });
          return;
        }
      } catch (err) {
        console.warn('[QNA] Browser portrait canvas fit fallback:', err);
      }
      resolve({ ok: false, fittedPortraitUrl: opts.fallbackUrl || '' });
    };

    img.onerror = () => {
      clearTimeout(timer);
      resolve({ ok: false, fittedPortraitUrl: opts.fallbackUrl || '' });
    };

    img.src = portraitUrl;
  });
};
