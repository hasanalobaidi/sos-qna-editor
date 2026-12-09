// v3.14.95 — Tall-picture rule of the Anabi «الأمير ومعاليه والعائلة الحاكمة» template (v3.14.55 / v3.14.57),
// for UN-based templates that opt in with meta.fullImageFrame (Doha Forum 2026 news; Hasan, 2026-12-04).
// Called for TALL pictures only (calculate-un-photo-layout.js); landscape keeps the default landscape frame.
// - auto: the frame takes the picture's height at full width (whole picture), capped by the room the headline leaves;
//   when capped, the frame keeps that height and gets only as wide as the picture needs (even px, centred),
//   never narrower than 65% of the 1080 px post (702 px) and never wider than the normal 1010 px.
// - manual «ارتفاع الإطار»: a lower frame goes back to the full 1010 width and CROPS top/bottom (v3.14.107; before, the
//   width stayed the one taken at the full height).
// The upper edge never moves (photoTop is set by the caller).
// v3.14.120 fullWidth / centerX (defaults 1010 / 540, unchanged): a template with meta.contentArea (QND 2026) keeps the
// frame inside its own area.
export function calculateUnFullImageFrame({ aspectRatio = 0, maxPhotoHeight = 700, requestedHeight, defaultHeight = 588, isManual = false, fullWidth = 1010, centerX = 540 } = {}) {
  const FULL_WIDTH = Number(fullWidth) > 0 ? Number(fullWidth) : 1010;
  const CENTER_X = Number(centerX) > 0 ? Number(centerX) : 540;
  const MIN_WIDTH = 702;
  const MIN_HEIGHT = 300;
  const maxHeight = Math.max(MIN_HEIGHT, Math.round(maxPhotoHeight));
  const ratio = Number(aspectRatio) > 0 ? Number(aspectRatio) : 0;
  if (!ratio) {
    const req = parseFloat(requestedHeight);
    const height = Math.min(maxHeight, Math.max(MIN_HEIGHT, Math.round(isManual && req > 0 ? req : defaultHeight)));
    return { photoHeight: height, frameWidth: FULL_WIDTH, frameLeft: Math.round(CENTER_X - FULL_WIDTH / 2) };
  }
  const naturalHeight = Math.round(FULL_WIDTH * ratio);
  const fullHeight = Math.min(maxHeight, Math.max(MIN_HEIGHT, naturalHeight));
  let frameWidth = FULL_WIDTH;
  if (naturalHeight > fullHeight) {
    const needed = Math.ceil(fullHeight / ratio);
    frameWidth = Math.min(FULL_WIDTH, Math.max(MIN_WIDTH, needed + (needed % 2)));
  }
  const req = parseFloat(requestedHeight);
  // v3.14.107 (Hasan, 2026-12-05: «if I use the ارتفاع الإطار slider the height is reduced, so we can use the default image
  // frame width … set back as possible to the default image frame width», «the issue happened if the image auto reduced
  // in width to show fully»): a manual height always gives the frame its full default width (1010); the height is the one
  // chosen, never more than the room nor than the picture at full width (so the sides are never cut). The picture is
  // cropped top/bottom when needed. «إظهار الصورة كاملة» goes back to auto (whole picture, narrower only if needed).
  // v3.14.121 (Hasan, 2026-12-07: «the slider ارتفاع الصورة does not increase the image frame height and crop from the
  // sides, as it should do»; Doha Forum + QND): a manual height may also be TALLER than the picture at full width — the
  // frame keeps its full width and the picture is cropped at the sides (cover). Only the room the text leaves caps it.
  if (isManual && req > 0) {
    const manualHeight = Math.min(maxHeight, Math.max(MIN_HEIGHT, Math.round(req)));
    return { photoHeight: manualHeight, frameWidth: FULL_WIDTH, frameLeft: Math.round(CENTER_X - FULL_WIDTH / 2) };
  }
  return { photoHeight: fullHeight, frameWidth, frameLeft: Math.round(CENTER_X - frameWidth / 2) };
}
