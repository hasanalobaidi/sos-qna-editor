// document.fonts.ready resolves IMMEDIATELY when nothing has requested a face yet - browsers only
// fetch a webfont on first use. Awaiting it alone therefore proves nothing and an export can bake
// in fallback-font text. Load every face and size this template actually prints.
export async function loadGulfTemplateFonts() {
  if (!document.fonts || !document.fonts.load) return;
  await Promise.all(['25px dingulfmedium', '20px dingulfregular', '90px dingulfblack']
    .map(f => document.fonts.load(f).catch(() => null)));
  if (document.fonts.ready) await document.fonts.ready;
}
