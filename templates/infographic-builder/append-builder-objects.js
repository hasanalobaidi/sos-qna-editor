import { createBuilderObject } from './create-builder-object.js';

// v3.11.19 — Draws a part's free objects (part.objects) in the decoration layer, in the PDF's order
// (z), above the part's decor.png. Objects linked to a text are not here: they are text.shapes, drawn
// inside the text's unit (append-builder-text-units.js).
export function appendBuilderObjects(layer, part) {
  const list = [...((part && part.objects) || [])].sort((a, b) => (a.z || 0) - (b.z || 0));
  for (const spec of list) layer.append(createBuilderObject(spec));
}
