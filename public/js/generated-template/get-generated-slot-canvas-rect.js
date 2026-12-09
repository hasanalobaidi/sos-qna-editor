// Where a generated template's photo frame actually sits, in CANVAS pixels (the 1080-wide post).
//
// A generated template stores its layers in the units of the Design Studio workspace it was
// drawn in. For the UN templates that workspace was 1080 wide, so layer units and canvas units
// happen to be the same number - which is why the editor's template rules could read the slot's
// x/y/width/height straight off the layer. «في حوار/تصريح لـ قنا 51» was drawn on a 480-wide
// workspace: its frame is layer y=122 h=196, but on the post it is y=274 h=441. Anything that
// positions editor UI against the frame has to convert first, and this is that conversion.
//
// Returns null when the template has no image slot.
//
// An ES module, imported by both sides: the editor page (through fit-image-y-slider-to-frame.js,
// published on window.QNA in index.html) and the preview page inside the iframe. One copy of the
// conversion, never two.
export function getGeneratedSlotCanvasRect(meta) {
  const source = meta && meta.source;
  const slot = source && Array.isArray(source.layers)
    ? source.layers.find(layer => layer && layer.templateRole === 'image-slot')
    : null;
  if (!slot) return null;
  const canvasWidth = (meta.canvas && meta.canvas.width) || 1080;
  const scale = canvasWidth / (source.workspaceWidth || canvasWidth);
  return {
    x: (slot.x || 0) * scale,
    y: (slot.y || 0) * scale,
    width: (slot.width || 0) * scale,
    height: (slot.height || 0) * scale
  };
}
