// document.fonts.ready resolves IMMEDIATELY when nothing has requested a face yet - the browser
// only fetches a webfont once something needs it. Awaiting ready() alone therefore proves nothing,
// and a capture taken straight after can bake in fallback-font text. Verified in a headless render
// on 2026-09-20. So every face this template prints with is loaded EXPLICITLY, then ready() is
// awaited to catch anything else still in flight.
export async function loadTemplateFonts() {
  if (!document.fonts || !document.fonts.load) return;
  const faces = ['26px dinmedium', '31px dinmedium', '42px dinheavy', '51px dinheavy'];
  await Promise.all(faces.map(f => document.fonts.load(f).catch(() => null)));
  if (document.fonts.ready) await document.fonts.ready;
}
