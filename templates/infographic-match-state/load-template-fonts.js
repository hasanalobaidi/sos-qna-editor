// document.fonts.ready resolves IMMEDIATELY when nothing has requested a face yet - browsers only
// fetch a webfont on first use. Awaiting it alone therefore proves nothing and an export can bake
// in fallback-font text. Proved in a headless render on 2026-09-20. Load every face explicitly.
export async function loadTemplateFonts() {
  if (!document.fonts || !document.fonts.load) return;
  await Promise.all(['37px dinmedium', '33px dinmedium', '95px dinheavy', '93px dinheavy', '91px dinheavy']
    .map(f => document.fonts.load(f).catch(() => null)));
  if (document.fonts.ready) await document.fonts.ready;
}
