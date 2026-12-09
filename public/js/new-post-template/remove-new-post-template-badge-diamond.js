// v3.13.46 — the T2 / subtitle «التمهيدي» of a template made with «🆕 New Post Template» has NO diamond
// (Hasan, 2026-11-04); the blue UN template keeps it. Drops the «…badge-diamond» layer for «un-npt-…» templates only.
// The T2 text stays centred: the UN badge keeps the same 60 px padding on both sides with or without the diamond.
export function removeNewPostTemplateBadgeDiamond(meta, layers) {
  if (!/^un-npt-[a-z0-9-]+$/.test(String((meta && meta.name) || ''))) return layers;
  return (Array.isArray(layers) ? layers : []).filter((layer) => !(layer && String(layer.id || '').includes('badge-diamond')));
}
