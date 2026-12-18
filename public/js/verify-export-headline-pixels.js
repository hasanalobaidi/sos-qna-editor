// Post-export verification for the verified export method. Decodes the
// exported image blob and scans the strips OUTSIDE the headline background
// box (left, right, and a shallow band below it) for bright text pixels.
// White headline glyphs found there mean the rasterizer painted text outside
// the box (font substitution in the snapshot clone) — the export is dirty.
// The date box / T2 rects reported by getHeadlineFitReport are skipped.
// Returns { applicable, clean, hits }.
window.QNA = window.QNA || {};
window.QNA.verifyExportHeadlinePixels = async function verifyExportHeadlinePixels(blob, report) {
  if (!blob || !report || !report.applicable || !report.box) {
    return { applicable: false, clean: true, hits: 0 };
  }

  let bitmap;
  try {
    bitmap = await createImageBitmap(blob);
  } catch (_) {
    // Undecodable blob — let the normal export flow surface the error.
    return { applicable: false, clean: true, hits: 0 };
  }

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  // JPG/WebP exports are flattened to white; PNG keeps the opaque template
  // background, so a plain draw is enough for both.
  ctx.drawImage(bitmap, 0, 0, W, H);
  if (typeof bitmap.close === 'function') bitmap.close();
  const data = ctx.getImageData(0, 0, W, H).data;

  const box = report.box;
  const margin = 10;
  const exclusions = (report.exclusions || []).map(r => ({
    left: r.left - margin,
    top: r.top - margin,
    right: r.right + margin,
    bottom: r.bottom + margin
  }));
  const isExcluded = (x, y) => exclusions.some(r =>
    x >= r.left && x <= r.right && y >= r.top && y <= r.bottom);

  // Side strips are inset from the box top so the T2 band / white logo area
  // just above the box can never trip the check; text overflowing sideways
  // always crosses the mid rows anyway.
  const bandTop = Math.max(0, Math.round(box.top + 16));
  const bandBottom = Math.min(H - 1, Math.round(box.bottom - 6));
  const strips = [
    { x0: 0, x1: Math.max(0, Math.floor(box.left) - 3), y0: bandTop, y1: bandBottom },
    { x0: Math.min(W - 1, Math.ceil(box.right) + 3), x1: W - 1, y0: bandTop, y1: bandBottom },
    { // shallow band just below the box (vertical spill)
      x0: Math.max(0, Math.floor(box.left) + 6),
      x1: Math.min(W - 1, Math.ceil(box.right) - 6),
      y0: Math.min(H - 1, Math.round(box.bottom) + 4),
      y1: Math.min(H - 1, Math.round(box.bottom) + 26)
    }
  ];

  let hits = 0;
  const BRIGHT = 240;
  for (const s of strips) {
    for (let y = s.y0; y <= s.y1; y++) {
      const row = y * W;
      for (let x = s.x0; x <= s.x1; x++) {
        const i = (row + x) * 4;
        if (data[i] >= BRIGHT && data[i + 1] >= BRIGHT && data[i + 2] >= BRIGHT && data[i + 3] >= 200) {
          if (!isExcluded(x, y)) {
            hits++;
            if (hits > 400) return { applicable: true, clean: false, hits };
          }
        }
      }
    }
  }

  // A stray glyph fragment is hundreds of bright pixels; a handful is
  // antialiasing noise on gradient backgrounds.
  return { applicable: true, clean: hits < 40, hits };
};
