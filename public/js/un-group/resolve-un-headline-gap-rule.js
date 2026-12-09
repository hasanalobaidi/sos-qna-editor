// v3.14.95 — Optional T2 → main-text gap rule for a template (meta.headlineGap = { visible, max }; Doha Forum 2026,
// Hasan 2026-12-04): «the space between the T2 and the main text is fixed in auto» (`visible` px, measured from the
// T2's lower edge to the top of the letters) and «the max space equals the protection area between the main text and
// the footer» (`max` px, the most a manual move down may open it). Returns the headline BOX tops for this font size
// (the letters start ≈0.29 × the font size below the box top), or null when the template has no such rule.
export function resolveUnHeadlineGapRule(meta, badgeBottom, fontSize) {
  const rule = meta && meta.headlineGap;
  if (!rule || !(Number(rule.visible) >= 0)) return null;
  // v3.14.97: the letters start ≈0.29 × size below the box top with the PC font values used on every computer.
  const ink = Math.round(0.29 * (Number(fontSize) || 59));
  const visible = Number(rule.visible);
  const max = Math.max(visible, Number(rule.max) || visible);
  return {
    autoTop: badgeBottom + visible - ink,
    // v3.14.99: `min` (Doha 40 px) = the smallest gap a manual move up may leave.
    minTop: badgeBottom + (Number(rule.min) >= 0 ? Math.min(Number(rule.min), visible) : Math.min(15, visible)) - ink,
    maxTop: badgeBottom + max - ink
  };
}
