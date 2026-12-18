// v3.12.04 — Hasan (2026-10-24): the line under a one-line title on a background is PART of that title object, not a
// separate object. In body-p12 / p13 / p14 / p16 the line was cut from the PDF as a free object (body_objN), so it did
// not move, hide, size or stretch with its title. Here (draw time, part.json unchanged) a thin horizontal object right
// under a one-line title's background, about as wide as it and on the same span, becomes one more shape of that title:
// appendBuilderTextUnits then draws it inside the title's unit and fit-builder-text-background.js stretches it with the
// background (the «same span» underline rule). Returns a copy — the cached part is never changed.
export function attachBuilderTitleUnderlines(part) {
  if (!part || !Array.isArray(part.texts) || !Array.isArray(part.objects) || !part.objects.length) return part;
  const shapesOf = (t) => (t.shape ? [t.shape] : []).concat(t.shapes || []);
  const used = new Set();
  const texts = part.texts.map((t) => {
    const shapes = shapesOf(t);
    if (t.lines !== 1 || !shapes.length || t.fit === 'center' || !Array.isArray(t.box)) return t;
    const cx = t.box[0] + t.box[2] / 2, cy = t.box[1] + t.box[3] / 2;
    const bg = shapes.find((s) => s.box[0] <= cx && cx <= s.box[0] + s.box[2] && s.box[1] <= cy && cy <= s.box[1] + s.box[3]);
    if (!bg || shapes.some((s) => s.vector)) return t;
    const [bx, by, bw, bh] = bg.box;
    const line = part.objects.find((o) => !used.has(o) && o && Array.isArray(o.box) && !o.vector && o.image
      && o.box[3] > 0 && o.box[3] <= 12 && o.box[1] >= by + bh - 1 && o.box[1] - (by + bh) <= 40
      && Math.abs(o.box[2] - bw) < bw * 0.15 && Math.abs(o.box[0] - bx) < bw * 0.15);
    if (!line) return t;
    used.add(line);
    return { ...t, shape: undefined, shapes: [...shapes, { box: line.box, image: line.image, z: line.z, link: 'underline' }] };
  });
  if (!used.size) return part;
  return { ...part, texts, objects: part.objects.filter((o) => !used.has(o)) };
}
