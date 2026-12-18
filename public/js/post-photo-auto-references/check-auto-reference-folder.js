window.QNA = window.QNA || {};
window.QNA.checkAutoReferenceFolder = async function checkAutoReferenceFolder() {
  const s = window.QNA.postPhotoAdvice, cfg = s?.autoReferences;
  if (!cfg?.enabled || cfg.busy || !s.enabled || document.hidden || /^infographic-/.test(window.state?.template || '')) return;
  cfg.busy = true; const serial = cfg.serial, folderGeneration = s.folderGeneration;
  try {
    const response = await fetch('/api/post-photo-references', { cache: 'no-store' });
    if (response.status === 404) { cfg.enabled = false; document.getElementById('postPhotoAutoReferences').checked = false; return; }
    if (!response.ok) throw new Error('Reference manifest ' + response.status);
    const manifest = await response.json();
    if (serial !== cfg.serial || folderGeneration !== s.folderGeneration || !cfg.enabled || !s.enabled) return;
    if (manifest.revision === cfg.revision) return;
    s.references = []; s.referenceVersion++; window.QNA.syncPostPhotoAdvice();
    const references = [], cache = new Map(); let skipped = manifest.skipped || 0;
    for (const file of (manifest.files || [])) {
      if (serial !== cfg.serial || folderGeneration !== s.folderGeneration || !cfg.enabled || !s.enabled) return;
      let sample = cfg.cache.get(file.url);
      if (!cfg.cache.has(file.url)) {
        try { sample = await window.QNA.readPhotoSample(file.url); }
        catch (error) { sample = null; console.warn('[QNA] Automatic reference image skipped', error.message); }
      }
      cache.set(file.url, sample); if (sample) references.push(sample); else skipped++;
      await new Promise(window.QNA.yieldPhotoAdvice);
    }
    if (serial !== cfg.serial || folderGeneration !== s.folderGeneration || !cfg.enabled || !s.enabled) return;
    cfg.revision = manifest.revision; cfg.cache = cache;
    s.references = references; s.referenceVersion++;
    const status = document.getElementById('postPhotoAdviceStatus');
    if (status) status.textContent = manifest.available ? `التحديث التلقائي مفعّل: ${references.length} صورة مرجعية. فحص كل 15 دقيقة.${skipped ? ` تم تجاوز ${skipped} ملفاً.` : ''}` : 'المجلد المرجعي غير متاح حالياً. ستتم إعادة المحاولة تلقائياً.';
    window.QNA.syncPostPhotoAdvice();
  } catch (error) { console.warn('[QNA] Automatic reference folder check failed', error.message); }
  finally { cfg.busy = false; }
};
