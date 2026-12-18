window.QNA = window.QNA || {};

// A table like «ترتيب الفرق» has no user photo, so the post editor's image machinery - the three
// overlay sliders on the preview and the «إظهار الصورة كاملة» box - is meaningless noise on it.
//
// Driven by the template's OWN meta.json rather than a hardcoded id: any infographic with no field
// of type "image" hides them, so الإحاطة الأسبوعية and حوار خاص, which do take photos, keep theirs,
// and a future image-less template needs no change here.
//
// Only what this function hid is ever restored (data-image-controls-hidden), so another template's
// own decision to hide a control is never overridden.
const TARGETS = [
  '.preview-slider-x-container',
  '.preview-slider-y-container',
  '.preview-slider-height-container',
  '.preview-slider-frame-y-container',
  '.image-display-options-section'
];

window.QNA.applyInfographicImageControls = function applyInfographicImageControls(meta) {
  // v3.09.34: the infographic section has no canvas sliders at all. Portraits are
  // sized from the «حجم الصورة» control in the right panel, under their own input
  // (render-infographic-image-scale.js), so the overlay sliders are hidden for every
  // infographic - not just the image-less ones - and restored when one is left.
  const hide = !!meta;

  for (const selector of TARGETS) {
    for (const el of document.querySelectorAll(selector)) {
      if (hide) {
        if (!el.dataset.imageControlsHidden) {
          el.dataset.imageControlsPrevDisplay = el.style.display || '';
          el.dataset.imageControlsHidden = '1';
        }
        el.style.display = 'none';
      } else if (el.dataset.imageControlsHidden) {
        el.style.display = el.dataset.imageControlsPrevDisplay || '';
        delete el.dataset.imageControlsHidden;
        delete el.dataset.imageControlsPrevDisplay;
      }
    }
  }
};
