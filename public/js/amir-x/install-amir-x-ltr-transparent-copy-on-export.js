// v3.14.58 — Wiring for the Amir X «النسخة الشفافة للفيديو» of LTR posts (Hasan, 20 Nov 2026: «if any user opens the
// Arabic Amir X post and translates it to an LTR language, then saves it as LTR, we will add a transparent copy with
// it … it will be created after the LTR is done»). AFTER the main LTR post has been exported and saved
// ('qna:export-complete', fired by every export button only once the files exist), an Amir X post whose content
// language is LTR (en / fr / de / es / ru) also gets a transparent copy on the LTR transparent artwork: downloaded as
// PNG and saved to the posts archive silently through the existing /api/amir-x/transparent-copy route (Admin copy via
// the VIP bot on stable, nothing else). Arabic posts are handled ONLY by install-amir-x-transparent-copy-on-export.js,
// which this file never touches; automatic (server) Amir X posts are not affected. A failure here is reported in the
// status line and never undoes the main post. One function per file (QNA rule).
window.QNA = window.QNA || {};
window.QNA.installAmirXLtrTransparentCopyOnExport = function installAmirXLtrTransparentCopyOnExport() {
  if (window.QNA.amirXLtrTransparentCopyInstalled) return;
  window.QNA.amirXLtrTransparentCopyInstalled = true;
  document.addEventListener('qna:export-complete', async () => {
    if (typeof state === 'undefined' || !state || state.template !== 'amir-x-post') return;
    const lang = String((typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : '') || '').toLowerCase();
    const isLtr = typeof window.QNA.isLtrContent === 'function'
      ? window.QNA.isLtrContent(lang)
      : ['en', 'fr', 'de', 'es', 'ru'].includes(lang);
    if (!isLtr) return;
    const isArabicUi = typeof uiLang === 'undefined' || uiLang === 'ar';
    const say = (ar, en, kind) => { if (typeof setStatus === 'function') setStatus(isArabicUi ? ar : en, kind); };
    try {
      const [{ getGeneratedFieldValues }, { renderAmirXLtrTransparentCopyBlob }] = await Promise.all([
        import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js'),
        import('/sos-qna-editor/public/js/amir-x/render-amir-x-ltr-transparent-copy-blob.js?v=20261120_amirx_ltr_transparent')
      ]);
      const values = { ...getGeneratedFieldValues() };
      const meta = typeof getExportTemplateMeta === 'function'
        ? await getExportTemplateMeta('amir-x-post')
        : await (await fetch('/sos-qna-editor/templates/amir-x-post/meta.json')).json();
      // Same font as the main copy (the editor page loads DIN only when asked; see v3.14.21).
      if (typeof ensureExportFonts === 'function') await ensureExportFonts();
      await document.fonts.load('48px "DINNextArabic-Regular"', 'Text نص');
      const blob = await renderAmirXLtrTransparentCopyBlob(meta, values, lang);
      const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      const filename = `amir_x_video_transparent_${lang}_${stamp}.png`;
      if (typeof downloadBlob === 'function') downloadBlob(blob, filename);
      const profile = typeof editorProfile !== 'undefined' && editorProfile ? editorProfile : {};
      await window.QNA.saveAmirXTransparentCopy(blob, filename, {
        date: state.date || '',
        contentLang: lang,
        editorName: profile.name || '',
        editorEmail: profile.email || '',
        generatedFields: { postText: values.postText || '', xFontSize: values.xFontSize, xTextY: values.xTextY }
      });
      if (typeof refreshArchive === 'function') refreshArchive();
      say('✓ تم تصدير المنشور + النسخة الشفافة للفيديو وحفظهما في الأرشيف', '✓ Post + transparent video copy exported and saved to the archive', 'success');
    } catch (err) {
      console.warn('Amir X LTR transparent copy failed:', err);
      say(`⚠️ تم تصدير المنشور، لكن تعذّر إنشاء النسخة الشفافة للفيديو: ${err.message}`,
        `⚠️ Post exported, but the transparent video copy failed: ${err.message}`, 'error');
    }
  });
};
window.QNA.installAmirXLtrTransparentCopyOnExport();
