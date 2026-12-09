// Fonts must be loaded before any text is measured: document.fonts.ready alone resolves
// before a not-yet-used @font-face has even been requested, and a box fitted in the
// fallback font comes out too small.
export async function loadBuilderFonts() {
  if (!document.fonts || !document.fonts.load) return;
  window.__builderFontsLoading ||= Promise.all(
    ['Regular', 'Medium', 'Bold', 'Heavy', 'Black'].map((w) =>
      document.fonts.load(`24px "DINNextArabic-${w}"`, 'العنوان 0').catch(() => []))
  );
  await window.__builderFontsLoading;
}
