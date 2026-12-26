import { createBuilderVectorShape } from './create-builder-vector-shape.js';

// v3.11.01 — the coloured background of one text (anabi number box, subtitle pill, grey statement box),
// cut from the PDF decoration by scripts/infographic-builder/link_text_shapes.py. Drawn under its text
// inside the text's unit, so it hides / moves / sizes with it.
export function createBuilderTextShape(spec) {
  const img = spec.shape.vector ? createBuilderVectorShape(spec.shape) : document.createElement('img'); // v3.11.61: drawn, not a picture
  img.className = 'builder-text-shape';
  if (!spec.shape.vector) { img.src = spec.shape.image; img.alt = ''; }
  img.dataset.shapeFor = spec.key;
  img.style.left = spec.shape.box[0] + 'px';
  img.style.top = spec.shape.box[1] + 'px';
  img.style.width = spec.shape.box[2] + 'px';
  img.style.height = spec.shape.box[3] + 'px';
  return img;
}
