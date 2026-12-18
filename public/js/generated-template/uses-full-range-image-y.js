window.QNA = window.QNA || {};

// Whether the «تحريك الصورة عمودياً» slider must offer its FULL range, -100 … 100, on this
// template - 0 in the middle meaning "photo centred", -100 and +100 its two ends.
//
// The editor gives the full range to the 51 and UN templates and 0 … 100 to everything else
// (the built-in templates' "top … bottom" scale). «في حوار/تصريح لـ قنا 51» is neither, so it got
// 0 … 100: the slider's bottom end sat on "centred", and the half of the movement that shows the
// top of the photo could not be reached at all - by the slider or by typing a value.
//
// Opt-in with `fields.image.photoControls: true`, the same key that makes the photo controls act
// on the template (apply-generated-photo-controls.js reads imageY as -100 … 100).
window.QNA.usesFullRangeImageY = function usesFullRangeImageY(meta) {
  const image = meta && meta.fields && meta.fields.image;
  return !!(image && image.photoControls === true);
};
