// Returns exact dual-zone protection & visual centering bounds for «افتتاحيات الصحف»
// on X/Insta (1080×1350) and Story (1080×1920):
//   - Header date divider line: y = 293px on 1080×1350; y = 393px on Story 1080×1920.
//   - Left quadrant (x < 530px): Doha skyscrapers, Qatar flag & stacked newspapers
//     (top ink at y = 917px on 1080×1350 -> maxBottomLeft = 898px; y = 1391px on Story -> maxBottomLeft = 1370px).
//   - Right column (x >= 530px): bottom mahogany desk & approved Nov 2026 footer
//     (desk top at y = 1170px on 1080×1350 -> maxBottomRight = 1152px; y = 1652px on Story -> maxBottomRight = 1630px).
// Pure calculation — no DOM access (Rule B1). One function per file (Rule A1).

function getEditorialsSafeBounds(isStory) {
  if (isStory) {
    return {
      headerBottomY: 393.0,
      skylineTopY: 1391.0,
      deskTopY: 1652.0,
      minTop: 448.0,
      defaultStartTop: 538.0,
      maxBottomLeft: 1370.0,
      maxBottomRight: 1630.0,
      leftZoneMaxX: 530.0,
      rightColX: 594.65,
      leftColX: 49.68,
      centerColX: 324.8,
      blockWidth: 430.4,
      logoZoneHeight: 78.0
    };
  }
  return {
    headerBottomY: 293.0,
    skylineTopY: 917.0,
    deskTopY: 1170.0,
    minTop: 312.0,
    defaultStartTop: 344.0,
    maxBottomLeft: 898.0,
    maxBottomRight: 1152.0,
    leftZoneMaxX: 530.0,
    rightColX: 597.28,
    leftColX: 52.32,
    centerColX: 324.8,
    blockWidth: 430.4,
    logoZoneHeight: 78.0
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getEditorialsSafeBounds = getEditorialsSafeBounds;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getEditorialsSafeBounds;
