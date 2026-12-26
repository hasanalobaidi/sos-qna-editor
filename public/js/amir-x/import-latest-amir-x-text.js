window.QNA.importLatestAmirXText = async function importLatestAmirXText(event) {
  if (state.template !== 'amir-x-post' || window.QNA.amirXImportBusy) return;
  const { getGeneratedFieldValues } = await import('/sos-qna-editor/public/js/generated-template/get-generated-field-values.js');
  const values = getGeneratedFieldValues();
  const previous = values.postText || '';
  if (event && previous && !window.confirm('استبدال النص الحالي بنص آخر منشور للأمير؟')) return;
  const status = document.getElementById('amirXImportStatus');
  window.QNA.amirXImportBusy = true;
  if (status) status.textContent = 'جارٍ تحميل نص المنشور…';
  try {
    const response = await fetch('/api/amir-x/latest-post?refresh=1', { cache: 'no-store' });
    const data = await response.json();
    const text = String(data && data.post && data.post.text || '').trim();
    if (!response.ok || !data.ok || !text) throw new Error((data && data.reason) || 'تعذر تحميل المنشور');
    if (text.length > 3000) throw new Error('النص أطول من سعة القالب (3000 حرف).');
    if (state.template !== 'amir-x-post') return;
    if (event && (values.postText || '') !== previous) return;
    values.postText = text;
    const input = document.querySelector('#generatedFieldsSection textarea');
    if (input) input.value = text;
    syncPreview();
    if (status) status.textContent = data.stale ? 'تم استيراد آخر منشور متوفر.' : 'تم استيراد النص.';
  } catch (error) {
    if (status) status.textContent = error.message;
  } finally {
    window.QNA.amirXImportBusy = false;
  }
};
