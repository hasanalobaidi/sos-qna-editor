// Mirrors a box to the other side of the canvas, preserving its INSET from the edge.
//
// The rule this encodes, learned in v1.12 and worth restating because it is easy to get wrong:
// an element whose left edge sits at 890px on a 1080px canvas and is 108px wide has its right
// edge 82px from the right edge. Mirroring means keeping that 82px on the LEFT, not reusing the
// 890 — which would drop a corner logo into the middle of the post.
//
//     left' = canvasWidth - (left + width)
//
// Vertical position never changes: languages read left-to-right or right-to-left, not top-to-
// bottom, so mirroring `top` would move a footer into the sky.
//
// Note what this deliberately does NOT do. It does not flip alignment: `start` and `end` are
// LOGICAL, so `start` already means the right edge in Arabic and the left edge in English. The
// box moves and the alignment stays, or the two flips cancel and nothing appears to happen.
//
// Nor is it ever applied to the background artwork. A mirrored image would reverse the wording
// painted into it — `QatarNewsAgency` backwards — which is exactly why the logo and footer are
// lifted out as their own elements and moved individually instead.
export function getMirroredInsetPosition(box, canvasWidth) {
  const left = Number(box.left ?? box.x) || 0;
  const width = Number(box.width) || 0;
  const canvas = Number(canvasWidth) || 0;
  return {
    left: Math.round(canvas - (left + width)),
    top: Math.round(Number(box.top ?? box.y) || 0)
  };
}
