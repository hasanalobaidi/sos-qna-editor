// Returns the vertical safe-zone & visual centering bounds for «موجز الأخبار» so boxes:
//   1) Center vertically with EQUAL empty space above (below date ink) and below (above tallest ship mast)
//      when fewer boxes (e.g. 2, 3, or 4) are present.
//   2) NEVER cover the ships/masts/skyline at the bottom or the header/date at the top:
//      - 1080×1350: date bottom ink = 190px, tallest mast tip = 1110px (maxBottom = 1095.0px)
//      - 1080×1920: date bottom ink = 412px, tallest mast tip = 1530px (maxBottom = 1510.0px)
// Pure calculation — no DOM access (Rule B1). One function per file (Rule A1).

function getMojazSafeBounds(isStory) {
  if (isStory) {
    return {
      headerBottomY: 412.0,
      shipsTopY: 1530.0,
      cityTabOffset: 37.5,
      minTopWithTab: 476.0,
      minTopNoTab: 446.0,
      defaultStartTop: 516.0,
      maxBottom: 1510.0
    };
  }
  return {
    headerBottomY: 190.0,
    shipsTopY: 1110.0,
    cityTabOffset: 37.5,
    minTopWithTab: 254.0,
    minTopNoTab: 224.0,
    defaultStartTop: 318.0,
    maxBottom: 1095.0
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getMojazSafeBounds = getMojazSafeBounds;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getMojazSafeBounds;
