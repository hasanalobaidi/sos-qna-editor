// v3.14.05 — «في حوار/تصريح لـ قنا 51 (صورة عرضية)» (statements-landscape-post) draws the job title and
// the red label in DINNextArabic-Medium. The preview page declares that font, but the editor page
// that composes the export does not (ensureExportFonts loads Regular and Bold only), so the export
// fell back to another font and looked different from the preview.
//
// v3.14.07 — «في حوار/تصريح لـ قنا 51» (statements-post) had the same fallback on its job title.
//
// Only these two templates ask for it. Loaded once per page; a failed load is retried on the next
// export and never blocks the export itself.
let mediumFontReady = null;

export function ensureGeneratedExportMediumFont(meta) {
  if (!meta || !['statements-landscape-post', 'statements-post'].includes(meta.name)) return Promise.resolve();
  if (!mediumFontReady) {
    mediumFontReady = new FontFace('DINNextArabic-Medium', 'url(/sos-qna-editor/fonts/din-next-lt-w23-medium.ttf)').load()
      .then((font) => { document.fonts.add(font); })
      .catch(() => { mediumFontReady = null; });
  }
  return mediumFontReady;
}
