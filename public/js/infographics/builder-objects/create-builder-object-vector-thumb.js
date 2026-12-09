// v3.11.63 — Hasan (2026-10-20): the shapes are drawn by the editor, not shown as pictures — also their preview in
// the «إضافة عنصر» window. Returns a box (fitted into maxW × maxH) drawn with the same vector code as the canvas
// (templates/infographic-builder/create-builder-vector-shape.js), or null when the design has no vector data.
function createBuilderObjectVectorThumb(spec, maxW, maxH) {
  const v = spec && spec.shapes && spec.shapes[0] && spec.shapes[0].vector;
  if (!v || !(v.w > 0) || !(v.h > 0)) return null;
  const k = Math.min(maxW / v.w, maxH / v.h, 2);
  const w = v.w * k, h = v.h * k;
  const box = document.createElement('div');
  box.className = 'infographic-object-chooser__vector';
  box.dataset.vector = '1';
  box.style.cssText = `position:relative;flex:none;width:${w}px;height:${h}px;margin:auto 0;`;
  import('/sos-qna-editor/templates/infographic-builder/create-builder-vector-shape.js?v=31163')
    .then(({ createBuilderVectorShape }) => {
      let drawn = createBuilderVectorShape({ box: [0, 0, w, h], vector: v });
      drawn.style.position = 'absolute';
      box.append(drawn);
      // some designs draw beyond their box (e.g. hatched bars): fit the preview to what is really drawn
      let [x0, y0, x1, y1] = [0, 0, v.w, v.h];
      for (const piece of v.pieces || []) {
        const b = piece.box || [0, 0, 0, 0];
        x0 = Math.min(x0, b[0]); y0 = Math.min(y0, b[1]); x1 = Math.max(x1, b[0] + b[2]); y1 = Math.max(y1, b[1] + b[3]);
      }
      // path coordinates are absolute design px (the tile may be hidden, so nothing can be measured on screen)
      for (const piece of v.pieces || []) {
        if (piece.kind !== 'path' || !piece.d) continue;
        const n = (piece.d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
        const half = piece.stroke ? piece.stroke.width / 2 : 0;
        for (let i = 0; i + 1 < n.length; i += 2) {
          x0 = Math.min(x0, n[i] - half); x1 = Math.max(x1, n[i] + half);
          y0 = Math.min(y0, n[i + 1] - half); y1 = Math.max(y1, n[i + 1] + half);
        }
      }
      if (x0 >= 0 && y0 >= 0 && x1 <= v.w && y1 <= v.h) return;
      const k2 = Math.min(maxW / (x1 - x0), maxH / (y1 - y0), 2);
      box.style.width = (x1 - x0) * k2 + 'px';
      box.style.height = (y1 - y0) * k2 + 'px';
      drawn.remove();
      drawn = createBuilderVectorShape({ box: [-x0 * k2, -y0 * k2, v.w * k2, v.h * k2], vector: v });
      drawn.style.position = 'absolute';
      box.append(drawn);
    })
    .catch((error) => console.warn('[QNA] object preview drawing failed', spec.id, error));
  return box;
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.createBuilderObjectVectorThumb = createBuilderObjectVectorThumb; }
if (typeof module !== 'undefined' && module.exports) module.exports = createBuilderObjectVectorThumb;
