// v3.10.63 — the rectangle the TEXT of an element actually covers (its ink box), not the
// element's box: a right-aligned quote fills only part of its 437 px column, a centred name only
// part of its 360 px column. Used by the protection-area checks of الإحاطة الأسبوعية.
// Returns { left, top, right, bottom } in page pixels, or null when the element has no text.
export function getWeeklyTextRect(el) {
  if (!el || !el.textContent || !el.textContent.trim()) return null;
  const range = document.createRange();
  range.selectNodeContents(el);
  const r = range.getBoundingClientRect();
  if (!r || (r.width === 0 && r.height === 0)) return null;
  return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getTextRect = getWeeklyTextRect;
}
