// v3.11.45 — The frame of a circle portrait (Hasan 2026-10-19: the circle ALWAYS has a frame, dotted or solid).
// Writes an SVG ring into `holder` for a circle of diameter `d` (px):
//   dotted (default) — round dots like page 1 of his file: width 2.854, every 5.642 px, round caps
//   solid            — one line, 2.46 px (page 13)
//   double           — a 1.5 px ring and a 0.5 px ring 2 px inside it (page 14)
//   thick            — one line, 6 px
// colour: #rrggbb; default light grey #A7A9AC (Hasan 2026-10-19: «make the default colour of the frame light grey»).
// Unknown values fall back to the defaults.
export function drawBuilderPortraitFrame(holder, d, frame, color) {
  if (!holder) return;
  const kind = ['dotted', 'solid', 'double', 'thick'].includes(frame) ? frame : 'dotted';
  const stroke = /^#[0-9a-f]{6}$/i.test(String(color || '')) ? color : '#A7A9AC';
  const c = d / 2;
  const ring = (w, inset, extra = '') =>
    `<circle cx="${c}" cy="${c}" r="${Math.max(1, c - inset - w / 2)}" fill="none" stroke="${stroke}" stroke-width="${w}" ${extra}/>`;
  let body;
  if (kind === 'solid') body = ring(2.46, 0);
  else if (kind === 'double') body = ring(1.5, 0) + ring(0.5, 2);
  else if (kind === 'thick') body = ring(6, 0);
  else body = ring(2.854, 0, 'stroke-dasharray="0 5.642" stroke-linecap="round"');
  const sig = `${kind}|${stroke}|${d}`;
  if (holder.dataset.frame === sig) return;
  holder.dataset.frame = sig;
  holder.innerHTML = `<svg width="${d}" height="${d}" viewBox="0 0 ${d} ${d}" style="position:absolute;left:0;top:0;overflow:visible">${body}</svg>`;
}
