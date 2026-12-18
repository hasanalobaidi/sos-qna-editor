// v3.12.04 — Marks the «عام» fields whose text sits on its own background (a part's title box, a pill, a quote box,
// an added «إضافة عنصر» box): field.textBackground = { text: designed text colour, bg: designed fill or '' (picture
// backgrounds: read from the preview later) }. Same rule as the template: a shape that holds the text's centre.
// Standalone bullets / centred number groups (fit 'center') are not backgrounds. Returns the same meta.
function markBuilderMetaTextBackgrounds(meta, parts) {
  if (!meta || !meta.fields) return meta;
  for (const part of parts || []) {
    for (const t of (part && part.texts) || []) {
      const field = meta.fields[t.key];
      if (!field || t.fit === 'center' || !Array.isArray(t.box)) continue;
      const cx = t.box[0] + t.box[2] / 2, cy = t.box[1] + t.box[3] / 2;
      const bg = (t.shape ? [t.shape] : []).concat(t.shapes || []).find((s) => Array.isArray(s.box)
        && s.box[0] <= cx && cx <= s.box[0] + s.box[2] && s.box[1] <= cy && cy <= s.box[1] + s.box[3]);
      if (!bg) continue;
      let fill = '';
      if (bg.vector) {
        const pieces = (bg.vector.pieces || []).filter((p) => p.kind === 'rect' && p.fill && p.fill.hex);
        const big = pieces.sort((a, b) => b.box[2] * b.box[3] - a.box[2] * a.box[3])[0];
        fill = big ? big.fill.hex.toUpperCase() : '';
      }
      field.textBackground = { text: String(t.color || '').toUpperCase(), bg: fill };
    }
  }
  return meta;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.markBuilderMetaTextBackgrounds = markBuilderMetaTextBackgrounds;
}
if (typeof module !== 'undefined' && module.exports) module.exports = markBuilderMetaTextBackgrounds;
