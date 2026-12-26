// Returns a layer name only if it can serve as the LABEL an editor reads above an input,
// and '' when it cannot.
//
// A Design Studio layer name is not a label and mostly should not become one: a text layer
// renames itself from its own content on every edit (`bind-text-layer-editing.js`), and a
// frame takes the filename of whatever picture was dropped into it. Seeding a field name from
// those produced real templates labelled `اضغط هنا لإضافة صورة ..` (the empty-frame prompt)
// and `النص الرئيسي` repeated five times (a sample sentence). Both are the layer's name doing
// its own job perfectly well — they are simply not names for a field.
//
// Rejected, in each case because the value came from something other than a deliberate choice:
//   • the default names a new layer is born with
//   • the empty-frame prompt, which is editing chrome
//   • a filename — a dropped picture, not a decision
//   • anything too long to sit above an input; a label is a couple of words
//
// Rejecting means the admin types a name, which is the point: the name is the field's identity
// in meta.json and the vocabulary the newsroom sees.
export function getUsableFieldName(value) {
  const name = String(value || '').trim().replace(/\s+/g, ' ');
  if (!name || name.length > 32) return '';
  // `\b` is defined on [A-Za-z0-9_], so it never matches after an Arabic letter — `/^نص\b/`
  // silently fails on the very name it was written for. Match the following character instead.
  if (/^(نص|text)([\s(]|$)/i.test(name)) return '';
  if (/^إطار صورة/.test(name)) return '';
  if (/اضغط هنا/.test(name)) return '';
  if (/\.\.$/.test(name)) return '';
  if (/\.(png|jpe?g|webp|gif|svg|avif)$/i.test(name)) return '';
  return name;
}
