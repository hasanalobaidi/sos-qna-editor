// v3.11.61 — Hasan (2026-10-20): the «إضافة عنصر» backgrounds are drawn by the editor, not loaded as pictures.
// shape = { box: [x, y, w, h] (canvas px), vector: { w, h, pieces } (design px, from objects.idml) }. Returns a
// positioned <div> holding one element per piece, scaled by box.w / vector.w:
//   rect / oval     CSS box: fill, corner radii, dotted / dashed / solid border (InDesign centre stroke = half outside)
//   line            a band along the line; «hash» stroke = diagonal stripes (InDesign Right Slant Hash)
//   path            inline SVG (polygon curves), dotted stroke = round dots
//   quote           inline SVG of the traced «quotes anabi» mark      underline   a thin bar
// Each piece element keeps its design piece in __piece and the scale in __scale, so fit-builder-text-background.js
// can resize the background and move the other pieces. Nothing here is a picture file.
export function createBuilderVectorShape(shape) {
  const box = shape.box, v = shape.vector;
  const holder = document.createElement('div');
  holder.style.left = box[0] + 'px';
  holder.style.top = box[1] + 'px';
  holder.style.width = box[2] + 'px';
  holder.style.height = box[3] + 'px';
  holder.dataset.vector = '1';
  const s = v && v.w > 0 ? box[2] / v.w : 1;
  holder.__vectorScale = s;
  const NS = 'http://www.w3.org/2000/svg';
  for (const piece of (v && v.pieces) || []) {
    const [x, y, w, h] = piece.box || [0, 0, 0, 0];
    let el;
    if (piece.kind === 'rect' || piece.kind === 'oval' || piece.kind === 'underline') {
      el = document.createElement('div');
      const st = piece.stroke;
      const out = st ? (st.align === 'center' ? st.width / 2 : st.align === 'outside' ? st.width : 0) : 0;
      el.style.cssText = `position:absolute;box-sizing:border-box;left:${(x - out) * s}px;top:${(y - out) * s}px;width:${(w + 2 * out) * s}px;height:${(h + 2 * out) * s}px;`;
      if (piece.fill) el.style.background = piece.fill.hex;
      if (piece.kind === 'oval') el.style.borderRadius = '50%';
      else if (piece.radius) el.style.borderRadius = piece.radius.map((r) => (r > 0 ? (r + out) * s : 0) + 'px').join(' ');
      if (st && st.style === 'dotted') {
        // InDesign «Canned Dotted»: round dots, one every 3 × the weight — an SVG rect that follows the box size
        const svg = document.createElementNS(NS, 'svg');
        svg.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;';
        const r = document.createElementNS(NS, 'rect');
        const sw = st.width * s, rad = piece.kind === 'oval' ? '50%' : ((piece.radius && piece.radius[0]) || 0) * s + 'px';
        r.style.cssText = `x:${sw / 2}px;y:${sw / 2}px;width:calc(100% - ${sw}px);height:calc(100% - ${sw}px);rx:${rad};ry:${rad};`;
        r.setAttribute('fill', 'none');
        r.setAttribute('stroke', st.color.hex);
        r.setAttribute('stroke-width', String(sw));
        r.setAttribute('stroke-dasharray', `0 ${sw * 3}`);
        r.setAttribute('stroke-linecap', 'round');
        svg.append(r);
        el.append(svg);
      } else if (st) el.style.border = `${st.width * s}px ${st.style} ${st.color.hex}`;
    } else if (piece.kind === 'line') {
      const [x1, y1, x2, y2] = piece.line;
      const st = piece.stroke || { width: 1, color: { hex: '#8A1538' }, style: 'solid' };
      const len = Math.hypot(x2 - x1, y2 - y1), angle = Math.atan2(y2 - y1, x2 - x1);
      el = document.createElement('div');
      el.style.cssText = `position:absolute;left:${x1 * s}px;top:${(y1 - st.width / 2) * s}px;width:${len * s}px;height:${st.width * s}px;transform-origin:0 50%;transform:rotate(${angle}rad);`;
      const c = st.color.hex, gap = Math.max(1, st.width * s * 0.16), bar = Math.max(1, st.width * s * 0.16);
      el.style.background = st.style === 'hash'
        ? `repeating-linear-gradient(${-angle - Math.PI / 4}rad, ${c} 0 ${bar}px, transparent ${bar}px ${bar + gap}px)`
        : c;
    } else if (piece.kind === 'path' || piece.kind === 'quote') {
      el = document.createElementNS(NS, 'svg');
      const path = document.createElementNS(NS, 'path');
      if (piece.kind === 'quote') {
        // the traced mark is in its own pixels; piece.matrix places it exactly as in InDesign (scale, flip, rotation)
        el.setAttribute('viewBox', `0 0 ${v.w} ${v.h}`);
        el.style.cssText = `position:absolute;left:0;top:0;width:${v.w * s}px;height:${v.h * s}px;overflow:visible;`;
        path.setAttribute('d', piece.d || '');
        if (piece.matrix) path.setAttribute('transform', `matrix(${piece.matrix.join(' ')})`);
        path.setAttribute('fill', (piece.fill && piece.fill.hex) || '#8A1538');
      } else {
        el.setAttribute('viewBox', `0 0 ${v.w} ${v.h}`);
        el.style.cssText = `position:absolute;left:0;top:0;width:${v.w * s}px;height:${v.h * s}px;overflow:visible;`;
        path.setAttribute('d', piece.d || '');
        path.setAttribute('fill', piece.fill ? piece.fill.hex : 'none');
        const st = piece.stroke;
        if (st) {
          path.setAttribute('stroke', st.color.hex);
          path.setAttribute('stroke-width', String(st.width));
          if (st.style === 'dotted') { path.setAttribute('stroke-dasharray', `0 ${st.width * 3}`); path.setAttribute('stroke-linecap', 'round'); }
          if (st.style === 'dashed') path.setAttribute('stroke-dasharray', `${st.width * 3} ${st.width * 2}`);
          if (st.dash) path.setAttribute('stroke-dasharray', st.dash.join(' ')); // v3.11.63: exact PDF dash / cap
          if (st.cap) path.setAttribute('stroke-linecap', st.cap);
        }
        if (piece.evenOdd) path.setAttribute('fill-rule', 'evenodd');
      }
      el.append(path);
    } else continue;
    el.classList.add('builder-vector-piece');
    el.dataset.kind = piece.kind;
    el.__piece = piece;
    el.__scale = s;
    holder.append(el);
  }
  return holder;
}
