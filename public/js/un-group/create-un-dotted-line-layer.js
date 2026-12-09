// Creates a dotted line layer matching InDesign Page 5 specifications for UN Logo Mode.
export function createUnDottedLineLayer(badgeDims, y = 741) {
  const left = badgeDims && badgeDims.left != null ? badgeDims.left : 380;
  const width = badgeDims && badgeDims.width != null ? badgeDims.width : 320;

  return {
    id: 'un-t2-dotted-line',
    type: 'line',
    name: 'خط منقط للتمهيدي',
    x: left,
    y: y,
    width: width,
    height: 4,
    lineThickness: 4,
    lineColor: '#8a1538',
    lineCap: 'round',
    lineDash: 1,
    lineGap: 9,
    opacity: 100,
    zIndex: 4
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createUnDottedLineLayer = createUnDottedLineLayer;
}
