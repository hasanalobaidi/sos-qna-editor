import { planBuilderTextBackground } from './plan-builder-text-background.js';
import { stretchBuilderVectorPath } from './stretch-builder-vector-path.js';

// v3.11.61 — Hasan (2026-10-20): a text on its own drawn background never shrinks; the background follows it.
// One unit = one text + a drawn (vector) background (create-builder-vector-shape.js). Every call starts again
// from the design geometry, so it can run on every redraw. Steps: the text back to its design size → measure its
// natural width and wrapped lines (current text and the design's sample) → planBuilderTextBackground → resize
// the background piece, move the side pieces (dots, quote mark, diamonds) with their nearest edge and the
// underline / lower pieces with the bottom → put the first baseline where InDesign has it → size the unit around
// everything (canvas selection, snapping and export use the unit box). Units with a picture background are left
// as before. Returns the plan mode ('none' | 'width' | 'height') or '' when the unit is not handled.
export function fitBuilderTextBackground(unit) {
  if (!unit) return '';
  const px = (n) => n + 'px', num = (v) => parseFloat(v) || 0;
  const all = [unit, ...unit.querySelectorAll('.builder-text, .builder-text-shape, .builder-vector-piece')];
  // v3.12.04 bug fix: the text's own fit (fit-builder-text.js, run just before) is kept across this reset — the saved
  // first-draw style used to bring back an old size / wrap in units without a background (e.g. the arrow titles)
  const own = ['fontSize', 'lineHeight', 'transform', 'whiteSpace'];
  const kept = all.map((el) => (el.classList.contains('builder-text') ? own.map((k) => el.style[k]) : null));
  if (!unit.__fitBase) for (const el of all) el.__fitBase = el.getAttribute('style') || '';
  else for (const el of all) el.setAttribute('style', el.__fitBase || '');
  all.forEach((el, i) => { if (kept[i]) own.forEach((k, j) => { el.style[k] = kept[i][j]; }); });
  unit.__fitBase = unit.__fitBase || unit.getAttribute('style') || '';
  if (unit.classList.contains('is-hidden')) return '';
  const texts = [...unit.querySelectorAll(':scope > .builder-text')].filter((t) => !t.classList.contains('is-hidden'));
  const holder = unit.querySelector(':scope > .builder-text-shape[data-vector]');
  if (texts.length !== 1 || !holder) return '';
  const el = texts[0], spec = el.__spec;
  if (!spec || spec.fit === 'center') return '';
  const hx = num(holder.style.left), hy = num(holder.style.top);
  const pieces = [...holder.querySelectorAll(':scope > .builder-vector-piece')].map((p) => {
    const b = p.__piece.box, s = p.__scale || 1;
    return { el: p, kind: p.__piece.kind, x: hx + b[0] * s, y: hy + b[1] * s, w: b[2] * s, h: b[3] * s };
  });
  // v3.12.04: a stretched bracket / frame path goes back to its design shape on every redraw
  for (const p of pieces) { const path = p.kind === 'path' && p.el.querySelector('path'); if (path && p.el.__piece.d) path.setAttribute('d', p.el.__piece.d); }
  const text = { x: num(el.style.left), y: num(el.style.top), w: num(el.style.width) };
  const cx = text.x + text.w / 2, cy = text.y + spec.box[3] / 2;
  const bg = pieces.filter((p) => p.kind === 'rect' && p.x <= cx && cx <= p.x + p.w && p.y <= cy && cy <= p.y + p.h)
    .sort((a, b) => b.w * b.h - a.w * a.h)[0];
  if (!bg) return '';
  // the text at its design size, measured on hidden copies (never shrunk)
  el.style.fontSize = px(spec.size);
  el.style.lineHeight = px(spec.lead);
  el.style.transform = '';
  const measure = (content, wrapWidth) => {
    const m = el.cloneNode(false);
    m.style.cssText += `;position:absolute;visibility:hidden;left:0;top:0;transform:none;height:auto;${wrapWidth ? `width:${wrapWidth}px;white-space:pre-wrap;` : 'width:max-content;white-space:pre;'}`;
    m.textContent = content;
    unit.append(m);
    const r = wrapWidth ? Math.max(1, Math.round(m.offsetHeight / spec.lead)) : m.offsetWidth;
    m.remove();
    return r;
  };
  const current = el.textContent, sample = spec.default || current;
  const centeredTitle = spec.lines === 1 && !/\n/.test(sample);
  if (centeredTitle) {
    el.style.textAlign = 'center';
    text.x = bg.x + (bg.w - text.w) / 2;
    el.style.left = px(text.x);
  }
  const oneLine = spec.lines === 1 && !/\n/.test(sample) && !/\n/.test(current);
  const plan = planBuilderTextBackground({
    bg: { x: bg.x, y: bg.y, w: bg.w, h: bg.h }, text, align: centeredTitle ? 'center' : spec.align, lead: spec.lead, oneLine,
    defaultW: oneLine ? measure(sample) : 0, textW: oneLine ? measure(current) : 0,
    // v3.12.04 bug fix: a sample with blank lines («…\n\n…», «إضافة عنصر» 2 / 21) is taller in the browser than in
    // InDesign — its background was drawn for spec.lines, so that is the design height (text no longer runs out of it)
    defaultLines: Math.min(measure(sample, text.w), spec.lines > 0 ? spec.lines : Infinity), lines: measure(current, text.w), maxW: 1040
  });
  el.style.whiteSpace = plan.mode === 'width' || (oneLine && plan.mode === 'none') ? 'pre' : 'pre-wrap';
  if (plan.mode !== 'none') {
    const nb = plan.bg;
    if (holder.dataset.partBackground && plan.mode === 'height') nb.h = Math.max(nb.h, holder.__minBgHeight || 0);
    const dl = nb.x - bg.x, dr = nb.x + nb.w - (bg.x + bg.w), dh = nb.h - bg.h;
    for (const p of pieces) {
      const st = p.el.style;
      let mx = 0, my = 0, gw = 0, gh = 0; // move / grow of this piece
      if (p === bg) { mx = dl; gw = nb.w - bg.w; gh = dh; }
      else if (plan.mode === 'width') {
        const sameSpan = Math.abs(p.w - bg.w) < bg.w * 0.15 && Math.abs(p.x - bg.x) < bg.w * 0.15; // the underline
        if (sameSpan) { mx = dl; if (p.kind !== 'path' && p.kind !== 'quote') gw = nb.w - bg.w; }
        else mx = p.x + p.w / 2 < bg.x + bg.w / 2 ? dl : dr;
      } else if (p.y <= bg.y + bg.h * 0.25 && p.y + p.h >= bg.y + bg.h * 0.75 && (p.kind === 'rect' || p.kind === 'path')) {
        // v3.12.04: a second fill / frame over the same height (dotted «[ ]» sides of (21)) grows down with the background
        gh = dh;
        if (p.kind === 'path') {
          const s = p.el.__scale || 1, path = p.el.querySelector('path');
          if (path && p.el.__piece.d) path.setAttribute('d', stretchBuilderVectorPath(p.el.__piece.d, (bg.y + bg.h / 2 - hy) / s, dh / s));
          gh = 0; p.h += dh; // the SVG layer keeps its size (overflow visible); only the path moves
        }
      } else if (p.y >= bg.y + bg.h - 1 || p.y + p.h / 2 > bg.y + bg.h * 0.75) my = dh;
      if (mx) st.left = px(num(st.left) + mx);
      if (my) st.top = px(num(st.top) + my);
      if (gw) st.width = px(num(st.width) + gw);
      if (gh) st.height = px(num(st.height) + gh);
      p.box = [p.x + mx, p.y + my, p.x + mx + p.w + gw, p.y + my + p.h + gh]; // unit px, the piece itself (not its SVG layer)
    }
    if (plan.mode === 'width') { el.style.left = px(plan.textX); el.style.width = px(plan.textW); }
  }
  // first baseline where InDesign put it (font size unchanged)
  const probe = document.createElement('span');
  probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
  el.insertBefore(probe, el.firstChild);
  const baseline = probe.offsetTop;
  probe.remove();
  el.style.transform = `translateY(${(spec.firstBase - 0.5 - baseline).toFixed(2)}px)`;
  el.dataset.fitSize = String(spec.size);
  if (plan.mode === 'none') return 'none';
  // the unit box around everything, then every child moved by the same amount
  const boxes = pieces.map((p) => { // a centred / outside stroke is drawn beyond the shape
    const st = p.el.__piece.stroke, o = st ? (st.align === 'center' ? st.width / 2 : st.align === 'outside' ? st.width : 0) * (p.el.__scale || 1) : 0;
    return [p.box[0] - o, p.box[1] - o, p.box[2] + o, p.box[3] + o];
  });
  boxes.push([num(el.style.left), num(el.style.top), num(el.style.left) + num(el.style.width), num(el.style.top) + el.offsetHeight]);
  const x0 = Math.min(...boxes.map((b) => b[0])), y0 = Math.min(...boxes.map((b) => b[1]));
  const x1 = Math.max(...boxes.map((b) => b[2])), y1 = Math.max(...boxes.map((b) => b[3]));
  unit.style.left = px(num(unit.style.left) + x0);
  unit.style.top = px(num(unit.style.top) + y0);
  unit.style.width = px(x1 - x0);
  unit.style.height = px(y1 - y0);
  for (const child of unit.children) {
    if (!child.style) continue;
    child.style.left = px(num(child.style.left) - x0);
    child.style.top = px(num(child.style.top) - y0);
  }
  return plan.mode;
}
