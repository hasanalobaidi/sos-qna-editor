import { createBuilderVectorShape } from './create-builder-vector-shape.js';

// v3.11.19 — One free decoration object of a builder part (a line, divider, frame, icon … cut from the
// PDF by scripts/infographic-builder/split_part_objects.py). Its own element, so it can be hidden, moved
// and sized on its own: data-field-unit = its key («<area>_objN»), read by applyInfographicTextBoxLayout
// (<key>BoxX / BoxY / BoxSize) and apply-builder-objects.js (<key>Hidden).
export function createBuilderObject(spec) {
  const img = spec.vector ? createBuilderVectorShape(spec) : document.createElement('img'); // v3.11.61: drawn, not a picture
  img.className = 'builder-object';
  if (!spec.vector) { img.src = spec.image; img.alt = ''; img.draggable = false; }
  img.dataset.fieldUnit = spec.key;
  img.dataset.objectKey = spec.key;
  img.style.left = spec.box[0] + 'px';
  img.style.top = spec.box[1] + 'px';
  img.style.width = spec.box[2] + 'px';
  img.style.height = spec.box[3] + 'px';
  img.__spec = spec;
  return img;
}
