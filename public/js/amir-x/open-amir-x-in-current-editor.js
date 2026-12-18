window.QNA = window.QNA || {};

window.QNA.openAmirXInCurrentEditor = async function openAmirXInCurrentEditor(postText, options) {
  let text = String(postText || '').trim();
  let isStale = false;
  // v3.11.10 — options.noLatestImport: opened from an alarm. The alarm's own text or nothing:
  // never fetch "the latest" post, it may be a different (older or newer) post.
  const noLatestImport = Boolean(options && options.noLatestImport);
  if (!text && !noLatestImport) {
    try {
      const res = await fetch('/api/amir-x/latest-post?refresh=1', { cache: 'no-store' });
      const data = await res.json();
      if (data && data.ok && data.post && data.post.text) {
        text = String(data.post.text).trim();
        isStale = Boolean(data.stale);
      }
    } catch (e) {}
  }
  if (text) {
    window.QNA.pendingGeneratedFields = window.QNA.pendingGeneratedFields || {};
    window.QNA.pendingGeneratedFields.values = { postText: text };
  }
  state.template = 'amir-x-post';
  state.imageUrl = '';
  state.logoMode = false;
  const select = document.getElementById('templateSelect');
  if (select) select.value = 'amir-x-post';
  const preview = document.getElementById('previewFrame');
  if (preview && typeof getTemplatePreviewUrl === 'function') {
    preview.src = getTemplatePreviewUrl('amir-x-post');
  }
  if (typeof loadTemplateRules === 'function') {
    await loadTemplateRules('amir-x-post');
  }
  const generatedSection = document.getElementById('generatedFieldsSection');
  if (generatedSection && activeTemplateMeta) {
    const { renderGeneratedFieldsPanel } = await import('/sos-qna-editor/public/js/generated-template/render-generated-fields-panel.js');
    renderGeneratedFieldsPanel(generatedSection, activeTemplateMeta, () => {
      if (typeof syncPreview === 'function') syncPreview();
    });
  }
  if (typeof window.QNA.installAmirXTextControls === 'function') {
    await window.QNA.installAmirXTextControls();
  }
  if (text) {
    const { getGeneratedFieldValues } = await import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js');
    getGeneratedFieldValues().postText = text;
    const input = document.querySelector('#generatedFieldsSection textarea');
    if (input) input.value = text;
    const status = document.getElementById('amirXImportStatus');
    if (status) status.textContent = isStale ? 'تم استيراد آخر منشور متوفر.' : 'تم استيراد النص.';
  } else if (noLatestImport) {
    const status = document.getElementById('amirXImportStatus');
    if (status) status.textContent = 'هذا المنشور بلا نص (صورة أو فيديو فقط) — أضف النص بنفسك.';
  } else if (typeof window.QNA.importLatestAmirXText === 'function') {
    await window.QNA.importLatestAmirXText();
  }
  if (typeof syncPreview === 'function') syncPreview();
};
