import { measureAnchoredGroupBounds } from './measure-anchored-group-bounds.js';

// Moves a text field - and the marks anchored to it - up or down, inside the protection areas
// the template declares. Used for «نص التصريح» on «في حوار/تصريح لـ قنا 51».
//
// Configured in meta.json, per field:
//   "verticalSlider": { "valueKey": "quoteYOffset", "protectTop": 790, "protectBottom": 1190 }
// protectTop / protectBottom are CANVAS pixels. On the 51 statement design they keep the block
// 75px clear of the photo frame above (frame bottom 715) and 75px clear of the footer's date
// row below (1265) - the same 75px the design itself leaves between its quote box and the
// footer.
//
// THE VALUE IS A SHARE OF THE ROOM, NOT A PIXEL COUNT. -100 puts the block's top on the upper
// protection line, +100 puts its bottom on the lower one, 0 is exactly where the design drew
// it. The room depends on how long the statement is, so a pixel slider would have a dead
// stretch at one end that grows and shrinks as the editor types; a share of the room never
// does, and no position the slider can reach breaks a protection area. When the design position
// already touches a line there is no room on that side and that half of the slider rests.
//
// Runs AFTER the marks are anchored, so the whole block moves as one by the same amount - the
// marks are never re-measured against a moved text and so cannot drift from it.
export function applyFieldVerticalOffset(meta, layers, values = {}, scale = 1) {
  const fields = (meta && meta.fields) || {};
  let result = layers;

  for (const [fieldName, field] of Object.entries(fields)) {
    const slider = field && field.verticalSlider;
    if (!slider) continue;
    const share = Math.max(-100, Math.min(100, parseFloat(values[slider.valueKey || `${fieldName}YOffset`]) || 0));
    if (!share) continue;

    const bounds = measureAnchoredGroupBounds(result, fieldName, scale);
    if (!bounds) continue;
    const roomUp = Math.max(0, bounds.top - Number(slider.protectTop || 0));
    const roomDown = Math.max(0, Number(slider.protectBottom || 0) - bounds.bottom);
    const shiftCanvas = share < 0 ? (share / 100) * roomUp : (share / 100) * roomDown;
    if (!shiftCanvas) continue;

    const shift = shiftCanvas / scale;
    result = result.map(layer => {
      if (!layer) return layer;
      const isField = layer.type === 'text' && layer.fieldName === fieldName;
      const isAnchored = layer.anchor && layer.anchor.field === fieldName;
      return isField || isAnchored ? { ...layer, y: layer.y + shift } : layer;
    });
  }
  return result;
}
