// Calculates the auto-adjustable badge width and horizontal position for UN 2026 templates.
// Automatically expands or contracts with the length of the T2 text (like 51 templates),
// while keeping the badge centered horizontally and allocating space for the rotated diamond.
// v3.14.101 options (Doha Forum LTR, Hasan 2026-12-04): maxChars — letters past it are not shown; minFontSize — the
// smallest size a long T2 may shrink to (default 14).
export function calculateUnBadgeDimensions(text, fontSize = 34, isLtr = false, options = {}) {
  const defaultText = isLtr ? 'Preliminary' : 'التمهيدي';
  const maxChars = Number(options && options.maxChars) || 0;
  const safeText = (maxChars ? String(text || '').trim().slice(0, maxChars).trim() : String(text || '').trim()) || defaultText;
  const safeFontSize = Math.min(44, Math.max(24, parseFloat(fontSize) || 34));

  const measure = (txt, size) => {
    let measured = 0;
    if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.font = `normal ${size}px DINNextArabic-Regular, sans-serif`;
          measured = ctx.measureText(txt).width;
        }
      } catch (_) {
        measured = 0;
      }
    }
    if (!measured || isNaN(measured)) {
      // Average Arabic character advance at DINNextArabic-Regular is ~0.55em
      measured = Math.round(txt.length * size * 0.55);
    }
    return measured;
  };

  let textWidth = measure(safeText, safeFontSize);

  const minBadgeWidth = 220;
  const maxBadgeWidth = 960;
  // Side padding: 60px on the left, 60px on the right.
  // The rotated diamond sits at diamondX = badgeLeft + badgeWidth - 35 (width 18, rotate 45deg,
  // center at badgeLeft + badgeWidth - 26, leftmost tip at badgeLeft + badgeWidth - 38.73px).
  // A right margin of 60px guarantees >= 21.27px of clear, untouched safety gap between the diamond and the text.
  const sidePadding = 60;
  const totalPadding = sidePadding * 2; // 120px
  const maxAvailableTextWidth = maxBadgeWidth - totalPadding; // 840px

  let effectiveFontSize = safeFontSize;
  const minFontSize = Number(options && options.minFontSize) || 14;

  if (textWidth > maxAvailableTextWidth) {
    // Proportionally scale down font size so long T2 text stays strictly single-line
    const ratio = maxAvailableTextWidth / textWidth;
    let candidate = Math.floor(safeFontSize * ratio * 2) / 2;
    effectiveFontSize = Math.max(minFontSize, Math.min(safeFontSize, candidate));
    textWidth = measure(safeText, effectiveFontSize);

    while (textWidth > maxAvailableTextWidth && effectiveFontSize > minFontSize) {
      effectiveFontSize -= 0.5;
      textWidth = measure(safeText, effectiveFontSize);
    }
  }

  // v3.14.101 Doha Forum LTR (Hasan: «capital as 1 character»): every allowed letter must show — a T2 that still does
  // not fit at minFontSize (e.g. 60 capitals) shrinks further instead of being cut with «…».
  if (options && options.noCut) {
    while (textWidth > maxAvailableTextWidth && effectiveFontSize > 12) {
      effectiveFontSize -= 0.5;
      textWidth = measure(safeText, effectiveFontSize);
    }
  }

  let displayText = safeText;
  if (textWidth > maxAvailableTextWidth && effectiveFontSize <= minFontSize) {
    let truncated = safeText;
    while (truncated.length > 3 && measure(truncated + '…', effectiveFontSize) > maxAvailableTextWidth) {
      const lastSpace = truncated.lastIndexOf(' ');
      if (lastSpace > 0) {
        truncated = truncated.slice(0, lastSpace);
      } else {
        truncated = truncated.slice(0, -1);
      }
    }
    displayText = truncated + '…';
    textWidth = measure(displayText, effectiveFontSize);
  }

  const rawWidth = Math.round(textWidth + totalPadding);
  const isScaledDown = effectiveFontSize < safeFontSize;
  const badgeWidth = isScaledDown
    ? maxBadgeWidth
    : Math.min(maxBadgeWidth, Math.max(minBadgeWidth, rawWidth));
  const badgeLeft = Math.round((1080 - badgeWidth) / 2);
  const diamondX = isLtr ? (badgeLeft + 17) : (badgeLeft + badgeWidth - 35);
  const textBoxLeft = badgeLeft + sidePadding;
  const textBoxWidth = badgeWidth - totalPadding;

  return {
    width: badgeWidth,
    left: badgeLeft,
    diamondX,
    fontSize: effectiveFontSize,
    textBoxLeft,
    textBoxWidth,
    text: displayText
  };
}
