import { state } from './state.js';
import { getUsableFieldName } from './get-usable-field-name.js';

// Marks what a layer becomes when the design is converted into a post template.
//
//   'locked'         (default) — flattened into the background, editors cannot touch it
//   'text-field'     — an editable text box in the post editor
//   'image-slot'     — an editable, replaceable picture frame
//   'date-field'     — a text box whose CONTENT is generated per post
//   'fixed-element'  — stays a LAYER above the background; editors cannot touch it, but it can
//                      be POSITIONED PER LANGUAGE
//
// A role is REFUSED if the layer cannot hold it: only a text layer may be a text field or the
// date, only a frame may be an image slot. Offering an impossible role would produce a template
// whose meta.json promises a field the background cannot render. A fixed element may be ANY
// layer type — it is only ever drawn, never filled in.
//
// The fixed element exists because of what the eight built-in templates already prove. The 51
// templates carry the QNA mark as their own element, so it can mirror, shift and hide between
// languages; the other six have it painted into background.png and therefore need a whole
// second piece of English artwork each. Leaving the mark and the footer as layers puts a
// generated template in the good half of that split: one background usually serves every
// language, and only a short list of positions changes.
//
// It is NOT a field. It never appears in the editor's panel, because an editor has no business
// moving the agency's own mark.
//
// The date is a ROLE now, not a set of numbers typed into the converter. Drawing the date box
// in Design Studio is strictly better: it inherits the position, font, size, colour, alignment
// and direction the admin actually designed, instead of being described twice — once in the
// design and once as coordinates. The original objection — that a drawn date would be frozen at
// the date it was designed — applied to a LOCKED layer, which is flattened into the background.
// A role-marked box is removed from the background exactly like a text field, so what is drawn
// is only a sample; the content is generated per post and follows the post's language.
//
// Field names are seeded only when the layer's name can actually serve as a LABEL. A text layer
// renames itself from its own content and a frame takes its picture's filename, so seeding
// blindly produced fields called `اضغط هنا لإضافة صورة ..` and a five-times-repeated sample
// sentence. getUsableFieldName() rejects those, leaving the box to be named deliberately.
export function assignTemplateRole(layerId, role) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return null;

  const wanted = String(role || 'locked');
  const allowed = wanted === 'locked'
    || wanted === 'fixed-element'
    || ((wanted === 'text-field' || wanted === 'date-field') && layer.type === 'text')
    || (wanted === 'image-slot' && layer.type === 'frame');

  layer.templateRole = allowed ? wanted : 'locked';

  // A fixed element carries a TYPE so later features can find it — a show/hide toggle for the
  // QNA mark, for instance, which the 51 templates have and the painted-in ones cannot. The
  // type is a label on the element, never a special case in the rendering.
  if (layer.templateRole === 'fixed-element') {
    layer.fieldName = '';
    layer.fixedType = layer.fixedType || 'other';
  }

  // The date needs no name: there is exactly one of it and the editor never types into it.
  if (layer.templateRole === 'date-field') layer.fieldName = '';
  else if (layer.templateRole !== 'locked' && !layer.fieldName) {
    layer.fieldName = getUsableFieldName(layer.name);
  }
  return layer.templateRole;
}
