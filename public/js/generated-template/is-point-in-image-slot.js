// Is this canvas point inside the post's photo, i.e. on something an editor can drag or click to
// replace?
//
// The preview used ONE hard-coded rectangle - x 35…1045, y 150…975 - which is the UN templates'
// photo band. On «في حوار/تصريح لـ قنا 51» the photo is a portrait window on the right (x 606…986,
// y 274…716) while that rectangle also covers «اللقب», «الاسم» and «المنصب» on the left: clicking
// the speaker's name opened the file picker, and dragging across it moved the photo.
//
// The rect comes from the template's own image slot (get-generated-slot-canvas-rect.js). The old
// band stays as the fallback for a template that declares no slot, so nothing loses the
// behaviour it had.
export function isPointInImageSlot(rect, canvasX, canvasY) {
  const box = rect && rect.width > 0 && rect.height > 0
    ? rect
    : { x: 35, y: 150, width: 1010, height: 825 };
  return canvasX >= box.x && canvasX <= box.x + box.width
    && canvasY >= box.y && canvasY <= box.y + box.height;
}
