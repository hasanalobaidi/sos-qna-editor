import { getGeneratedSlotCanvasRect } from './get-generated-slot-canvas-rect.js';

// Lays the «تحريك الصورة عمودياً» side slider exactly along the photo frame - same top, same
// height - on a generated template whose frame is FIXED by the design (opt-in:
// `fields.image.photoControls: true`, today «في حوار/تصريح لـ قنا 51»).
//
// setPhotoHeight sizes this slider from `templateRules.imageTop` and `state.photoHeight`. Those
// are right for templates whose frame height the editor controls, and wrong here twice over:
// the rules were read in workspace units (top 122 instead of 274, see
// get-generated-slot-canvas-rect.js), and the height follows whatever photoHeight was left by
// the previous template or the upload auto-frame, while this frame never changes. The result was
// a short slider floating beside the logo instead of beside the photo.
//
// Opt in with `fields.image.photoControls` (the 51 statement, whose photo controls this drives)
// or `fields.image.fixedFrame` (the two UN statement templates, whose frame the design fixes
// too - their photo maths is their own and is not touched).
//
// Called at the end of setPhotoHeight, so it wins every time that function repositions the
// slider. Returns false - touching nothing - for every other template.
export function fitImageYSliderToFrame(meta) {
  const image = meta && meta.fields && meta.fields.image;
  if (!image || (image.photoControls !== true && image.fixedFrame !== true)) return false;
  const rect = getGeneratedSlotCanvasRect(meta);
  if (!rect || !(rect.height > 0)) return false;
  const container = document.querySelector('.preview-slider-y-container');
  if (!container) return false;
  container.style.top = `${rect.y}px`;
  container.style.height = `${rect.height}px`;
  const input = document.getElementById('imageY');
  if (input) input.style.width = `${rect.height}px`;
  return true;
}
