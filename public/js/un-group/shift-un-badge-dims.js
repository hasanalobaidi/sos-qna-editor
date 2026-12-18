// Moves a calculateUnBadgeDimensions() result sideways by dx px (T2 box, diamond and text together), so the T2 stays
// centred on a content area that is not centred on the post (meta.contentArea, QND 2026). dx 0 returns it unchanged.
export function shiftUnBadgeDims(dims, dx) {
  if (!dims || !dx) return dims;
  return { ...dims, left: dims.left + dx, diamondX: dims.diamondX + dx, textBoxLeft: dims.textBoxLeft + dx };
}
