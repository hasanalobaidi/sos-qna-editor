// A short string that changes whenever anything worth undoing has changed.
//
// Used to decide whether a snapshot is worth keeping. Comparing whole snapshots would
// mean comparing megabyte-long data URLs on every mouse move; this compares a few dozen
// numbers instead.
//
// `src` is included only as its LENGTH, not its contents. Two different images
// essentially never share a byte length, and the one case that matters — the white
// remover regenerating a layer's image — changes the length every time. Hashing several
// megabytes on every slider tick would cost more than the feature is worth.
export function getSnapshotSignature(snapshot) {
  if (!Array.isArray(snapshot)) return '';

  // Layer IDs are deliberately EXCLUDED. createLayerFromData mints a fresh id for every
  // rebuilt layer, so including them made a restored canvas differ from the snapshot it
  // was restored from — the tracker then recorded the undo itself as a new action, wiped
  // the redo stack, and undo appeared to work exactly once and then freeze.
  return snapshot.map(layer => [
    layer.type || 'image',
    layer.x, layer.y, layer.width, layer.height,
    layer.rotate, layer.opacity, layer.zIndex,
    layer.scale, layer.flipX, layer.flipY, layer.isLocked,
    layer.text, layer.fontSize, layer.color, layer.fontFamily,
    layer.align, layer.direction, layer.letterSpacing, layer.lineHeight,
    layer.fillColor, layer.strokeColor, layer.strokeWidth, layer.borderRadius,
    layer.cropTop, layer.cropBottom, layer.cropLeft, layer.cropRight,
    layer.featherTop, layer.featherBottom, layer.featherLeft, layer.featherRight,
    layer.featherRadial, layer.shadowBlur, layer.shadowX, layer.shadowY,
    layer.shadowColor, layer.shadowOpacity,
    layer.invert, layer.brightness, layer.contrast, layer.grayscale,
    layer.removeWhite, layer.whiteTolerance, layer.whiteSoftness,
    (layer.src || '').length
  ].join(',')).join('|');
}
