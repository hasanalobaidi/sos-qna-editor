// Adapt existing part artwork to the same geometry fitter used by added vector objects.
// Nine-slice borders keep dots, diamonds, corners and strokes at their original size.
// Standalone bullets and centred number groups retain their existing rendering.
export function createBuilderPartTextBackground(spec) {
  if (!spec || !Array.isArray(spec.box)) { console.warn('[QNA] part text background spec missing'); return null; }
  const shapes = (spec.shape ? [spec.shape] : []).concat(spec.shapes || []);
  if (!shapes.length || shapes.some((s) => s.vector) || spec.fit === 'center') return null;
  const [tx, ty, tw, th] = spec.box;
  const background = shapes.find((s) => {
    const [x, y, w, h] = s.box;
    return x <= tx + tw / 2 && tx + tw / 2 <= x + w && y <= ty + th / 2 && ty + th / 2 <= y + h;
  });
  if (!background) return null;
  const x0 = Math.min(...shapes.map((s) => s.box[0])), y0 = Math.min(...shapes.map((s) => s.box[1]));
  const holder = document.createElement('div');
  holder.className = 'builder-text-shape';
  holder.dataset.vector = '1';
  holder.dataset.partBackground = '1';
  holder.dataset.shapeFor = spec.key;
  holder.style.cssText = `left:${x0}px;top:${y0}px;width:${Math.max(...shapes.map((s) => s.box[0] + s.box[2])) - x0}px;height:${Math.max(...shapes.map((s) => s.box[1] + s.box[3])) - y0}px;`;
  for (const shape of shapes) {
    const [x, y, w, h] = shape.box;
    const piece = document.createElement('div');
    piece.className = 'builder-vector-piece';
    piece.dataset.kind = 'rect';
    piece.__piece = { kind: 'rect', box: [x - x0, y - y0, w, h] };
    piece.__scale = 1;
    // Cap the preserved bands below half the artwork size, leaving a stretchable centre.
    const l = Math.min(w / 2 - 0.5, Math.max(2, tx - x));
    const r = Math.min(w / 2 - 0.5, Math.max(2, x + w - tx - tw));
    const t = Math.max(0.1, Math.min(h - 3, Math.max(h / 2 + 1, spec.lead + Math.max(0, ty - y))));
    const b = Math.max(0.1, Math.min(16, h / 3, h - t - 0.1));
    if (shape === background) holder.__minBgHeight = t + b + 1;
    piece.style.cssText = `position:absolute;box-sizing:border-box;left:${x - x0}px;top:${y - y0}px;width:${w}px;height:${h}px;border-style:solid;border-color:transparent;border-width:${t}px ${r}px ${b}px ${l}px;`;
    piece.style.borderImageSource = `url("${shape.image}")`;
    piece.style.borderImageSlice = `${t / h * 100}% ${r / w * 100}% ${b / h * 100}% ${l / w * 100}% fill`;
    piece.style.borderImageRepeat = 'stretch';
    holder.append(piece);
  }
  return holder;
}
