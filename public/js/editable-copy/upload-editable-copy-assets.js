window.QNA = window.QNA || {};

// Uploads each embedded image of an opened copy back to THIS server (/api/upload, the same
// endpoint the photo picker uses) and returns { originalUrl: newServerUrl }. An image that
// fails to upload keeps its data URL, so the post still shows it.
// One function per file (QNA rule).
window.QNA.uploadEditableCopyAssets = async function uploadEditableCopyAssets(assets) {
  const map = {};
  const profile = window.QNA.editorProfile || {};
  let index = 0;
  for (const [originalUrl, dataUrl] of Object.entries(assets || {})) {
    index += 1;
    if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) continue;
    try {
      const blob = await (await fetch(dataUrl)).blob();
      const ext = (blob.type.split('/')[1] || 'png').replace('jpeg', 'jpg').replace(/[^a-z0-9]/gi, '');
      const fd = new FormData();
      fd.append('photo', new File([blob], `qna_copy_${Date.now()}_${index}.${ext}`, { type: blob.type || 'image/png' }));
      fd.append('editorName', profile.name || '');
      fd.append('editorEmail', profile.email || '');
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      map[originalUrl] = data.url || dataUrl;
    } catch (error) {
      console.warn('[QNA] Editable copy: image re-upload failed, keeping inline copy', originalUrl, error);
      map[originalUrl] = dataUrl;
    }
  }
  return map;
};
