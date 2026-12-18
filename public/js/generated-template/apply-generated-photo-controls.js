// Makes the editor's three photo controls act on a generated template's picture:
//   «مساحة الصورة» (picScale 100-200)       -> zoom inside the frame
//   «تحريك الصورة أفقياً» (imageX 0-100)   -> pan left/right inside the frame
//   «تحريك الصورة عمودياً» (imageY -100-100) -> pan up/down inside the frame (drag uses it too)
//
// WHY IT WAS BROKEN. The editor sends all three values into the preview on every change, but on
// «في حوار/تصريح لـ قنا 51» nothing read them: the UN templates translate them in
// adjust-un-template-layers.js, which returns early for any template whose name does not start
// with "un-". So the slider moved, the percentage changed, and the photo stayed exactly as it
// was - in the preview and in the export alike.
//
// Opt-in per template with `fields.image.photoControls: true` in meta.json, so no other
// generated template (UN, Amir X, anything converted later) changes behaviour.
//
// The frame itself never moves or resizes: the design fixes it. Only the picture inside it is
// zoomed and panned, through the frame's own imgZoom/panX/panY - the same keys
// get-frame-image-rect.js already understands for the UN templates, so the preview and the
// export share one placement function and cannot disagree. Panning is bounded by the overflow
// the zoom creates, which means the photo can never be dragged off its frame.
export function applyGeneratedPhotoControls(meta, layers, values = {}) {
  const imageField = meta && meta.fields && meta.fields.image;
  if (!imageField || imageField.photoControls !== true) return layers;

  const number = (value, fallback) => {
    const parsed = parseFloat(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  };
  const zoom = Math.max(100, Math.min(200, number(values.picScale, 100)));
  const panX = Math.max(0, Math.min(100, number(values.imageX, 50)));
  const panY = Math.max(-100, Math.min(100, number(values.imageY, 0)));

  return layers.map(layer => (layer && layer.templateRole === 'image-slot'
    ? { ...layer, imgZoom: zoom, imgOffsetX: 0, imgOffsetY: 0, panX, panY }
    : layer));
}
