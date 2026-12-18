// v3.14.19 — Wiring for the Amir X «النسخة الشفافة للفيديو» (Hasan, 12 Nov 2026). AFTER the main post has been
// exported and saved ('qna:export-complete', fired by every export button only once the files exist), an ARABIC
// Amir X post also gets a transparent copy: same text on the transparent artwork, downloaded as PNG and saved to the
// posts archive with that title — silently (no Telegram, no toast, no activity line). The main post's export, archive
// card and Telegram message are not touched; a failure here is reported in the status line and never undoes them.
// Reads the editor's globals (state, editorProfile, downloadBlob, refreshArchive, setStatus) like the other
// amir-x scripts do. One function per file (QNA rule).
window.QNA = window.QNA || {};
window.QNA.installAmirXTransparentCopyOnExport = function installAmirXTransparentCopyOnExport() {
  if (window.QNA.amirXTransparentCopyInstalled) return;
  window.QNA.amirXTransparentCopyInstalled = true;
  document.addEventListener('qna:export-complete', async () => {
    if (typeof state === 'undefined' || !state || state.template !== 'amir-x-post') return;
    const lang = typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : 'ar';
    if (String(lang || 'ar').toLowerCase() !== 'ar') return;
    const isArabicUi = typeof uiLang === 'undefined' || uiLang === 'ar';
    const say = (ar, en, kind) => { if (typeof setStatus === 'function') setStatus(isArabicUi ? ar : en, kind); };
    try {
      const [{ getGeneratedFieldValues }, { renderAmirXTransparentCopyBlob }] = await Promise.all([
        import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js'),
        import('/sos-qna-editor/public/js/amir-x/render-amir-x-transparent-copy-blob.js?v=20261112_amirx_transparent')
      ]);
      const values = { ...getGeneratedFieldValues() };
      const meta = typeof getExportTemplateMeta === 'function'
        ? await getExportTemplateMeta('amir-x-post')
        : await (await fetch('/sos-qna-editor/templates/amir-x-post/meta.json')).json();
      // v3.14.21 — the editor page loads DIN only when asked (the main copy is drawn in the preview frame, which has
      // it): without this the transparent copy fell back to a system font (Hasan, 12 Nov 2026: «the font is changed»).
      if (typeof ensureExportFonts === 'function') await ensureExportFonts();
      await document.fonts.load('48px "DINNextArabic-Regular"', 'نص');
      const blob = await renderAmirXTransparentCopyBlob(meta, values);
      const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      const filename = `amir_x_video_transparent_${stamp}.png`;
      if (typeof downloadBlob === 'function') downloadBlob(blob, filename);
      const profile = typeof editorProfile !== 'undefined' && editorProfile ? editorProfile : {};
      await window.QNA.saveAmirXTransparentCopy(blob, filename, {
        date: state.date || '',
        editorName: profile.name || '',
        editorEmail: profile.email || '',
        generatedFields: { postText: values.postText || '', xFontSize: values.xFontSize, xTextY: values.xTextY }
      });
      if (typeof refreshArchive === 'function') refreshArchive();
      say('✓ تم تصدير المنشور + النسخة الشفافة للفيديو وحفظهما في الأرشيف', '✓ Post + transparent video copy exported and saved to the archive', 'success');
    } catch (err) {
      console.warn('Amir X transparent copy failed:', err);
      say(`⚠️ تم تصدير المنشور، لكن تعذّر إنشاء النسخة الشفافة للفيديو: ${err.message}`,
        `⚠️ Post exported, but the transparent video copy failed: ${err.message}`, 'error');
    }
  });
};
window.QNA.installAmirXTransparentCopyOnExport();
