// v3.11.21 — Copies made on the canvas (Cmd/Ctrl+D, «⧉ تكرار») become real items of the part their
// source belongs to. Used by the editor (fields, export check, archive) AND the preview page (drawing),
// so both always see the same copies. extras = builderExtras (JSON text or array):
//   [{ key: 'base_text1_c1', from: 'base_text1', dx: 24, dy: 24, group?: '<leader copy key>' }, …]
// A text copy keeps the source's font / size / box (moved by dx, dy) and its linked objects (shapes);
// an object copy keeps the image. Returns new part objects; the given parts are not changed.
function addBuilderExtrasToParts(parts, extras) {
  let list = extras;
  if (typeof list === 'string') { try { list = list ? JSON.parse(list) : []; } catch (e) { list = []; } }
  if (!Array.isArray(list) || !list.length) return parts;
  const shift = (box, dx, dy) => [box[0] + dx, box[1] + dy, box[2], box[3]];
  const out = (parts || []).map((p) => (p ? { ...p, texts: [...(p.texts || [])], objects: [...(p.objects || [])] } : p));
  for (const ex of list) {
    if (!ex || !ex.key || !ex.from) continue;
    const dx = Number(ex.dx) || 0, dy = Number(ex.dy) || 0;
    for (const p of out) {
      if (!p) continue;
      if (p.texts.some((t) => t.key === ex.key) || p.objects.some((o) => o.key === ex.key)) break;
      const t = p.texts.find((x) => x.key === ex.from);
      if (t) {
        const n = list.filter((e) => e.from === ex.from).indexOf(ex) + 1;
        const copy = { ...t, key: ex.key, label: `${t.label} (نسخة ${n})`, box: shift(t.box, dx, dy), copyOf: ex.from };
        delete copy.shape;
        copy.shapes = [...(t.shape ? [t.shape] : []), ...(t.shapes || [])].map((s) => ({ ...s, box: shift(s.box, dx, dy) }));
        if (ex.group) copy.group = ex.group; else delete copy.group;
        p.texts.push(copy);
        break;
      }
      const o = p.objects.find((x) => x.key === ex.from);
      if (o) {
        p.objects.push({ ...o, key: ex.key, label: `${o.label || 'عنصر'} (نسخة)`, box: shift(o.box, dx, dy), z: (o.z || 0) + 0.5, copyOf: ex.from });
        break;
      }
    }
  }
  return addBuilderExtrasToParts.portraitCopies ? addBuilderExtrasToParts.portraitCopies(out, list) : (typeof module !== 'undefined' && module.exports ? require('./add-builder-portrait-copies-to-parts')(out,list) : out);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  addBuilderExtrasToParts.portraitCopies = window.QNA.addBuilderPortraitCopiesToParts;
  window.QNA.addBuilderExtrasToParts = addBuilderExtrasToParts;
  window.addBuilderExtrasToParts = addBuilderExtrasToParts; // the preview page replaces window.QNA
}
if (typeof module !== 'undefined' && module.exports) module.exports = addBuilderExtrasToParts;
