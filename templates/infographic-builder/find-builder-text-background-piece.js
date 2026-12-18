// v3.12.04 — The background piece of one text unit (the same rule as fit-builder-text-background.js): the largest
// rect piece of the unit's drawn background that holds the centre of the unit's one shown text. Returns
// { leader, holder, piece, part } (part = true for a part's picture background) or null (no background).
export function findBuilderTextBackgroundPiece(unit) {
  if (!unit) return null;
  const leader = unit.querySelector(':scope > .builder-text[data-unit-leader]');
  const holder = unit.querySelector(':scope > .builder-text-shape[data-vector]');
  if (!leader || !holder) return null;
  const r = leader.getBoundingClientRect();
  if (!r.width) return null;
  const cx = r.left + r.width / 2, cy = r.top + Math.min(r.height, parseFloat(leader.style.lineHeight) || r.height) / 2;
  const piece = [...holder.querySelectorAll(':scope > .builder-vector-piece[data-kind="rect"]')]
    .map((el) => ({ el, b: el.getBoundingClientRect() }))
    .filter(({ b }) => b.left <= cx && cx <= b.right && b.top <= cy && cy <= b.bottom)
    .sort((a, b) => b.b.width * b.b.height - a.b.width * a.b.height)[0];
  return piece ? { leader, holder, piece: piece.el, part: holder.dataset.partBackground === '1' } : null;
}
