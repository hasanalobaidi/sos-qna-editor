// The horizontal area a UN-based post is laid out in. Default = the 1080 px post centred on 540, photo frame up to
// 1010 px, main text measured at 960 px (UN / Doha Forum, unchanged). A template whose design keeps a side free —
// QND 2026, gold border + tassel on the left (Hasan, 2026-12-07: «we need to leave an area to the left … the templates
// center shifted little to the right») — sets meta.contentArea { centerX, frameWidth, textWidth }.
export function resolveUnContentArea(meta) {
  const area = meta && meta.contentArea;
  const num = (value, fallback) => (Number(value) > 0 ? Number(value) : fallback);
  return {
    centerX: num(area && area.centerX, 540),
    frameWidth: num(area && area.frameWidth, 1010),
    textWidth: num(area && area.textWidth, 960)
  };
}
