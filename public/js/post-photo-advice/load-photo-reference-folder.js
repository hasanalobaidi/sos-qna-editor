window.QNA = window.QNA || {};
window.QNA.loadPhotoReferenceFolder = async function loadPhotoReferenceFolder(event) {
  const s = window.QNA.postPhotoAdvice, status = document.getElementById('postPhotoAdviceStatus');
  if (!s || !status) { console.warn('[QNA] Photo advice state or status missing'); return; }
  const files = Array.from(event.target.files || []);
  if (!files.length) return;
  const generation = ++s.folderGeneration;
  s.generation++; s.references = []; s.referenceVersion++; window.QNA.closePhotoAdvice();
  status.textContent = 'جارٍ قراءة الصور المرجعية…';
  const references = []; let skipped = 0;
  for (const file of files) {
    if (generation !== s.folderGeneration) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || references.length >= 120) { skipped++; continue; }
    try { references.push(await window.QNA.readPhotoSample(file)); }
    catch (error) { skipped++; console.warn('[QNA] Reference image skipped', error); }
    await new Promise(window.QNA.yieldPhotoAdvice);
  }
  if (generation !== s.folderGeneration) return;
  s.references = references; s.referenceVersion++;
  status.textContent = references.length ? `تم تحميل ${references.length} صورة مرجعية لهذه الجلسة فقط.${skipped ? ` تم تجاوز ${skipped} ملفاً غير مدعوم أو زائداً.` : ''}` : 'لا توجد صور مدعومة في المجلد. اختر صور JPG أو PNG أو WebP.';
  window.QNA.syncPostPhotoAdvice();
};
