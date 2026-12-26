// v3.10.96 — an archived Amir X post opened for editing without its saved text (older auto
// posts). We must NOT import "the latest" post automatically: it may be a newer post than the
// one in the archived image. Show a clear note instead; the editor pastes the text, or presses
// the import button himself when he knows the latest post is the same one.
window.QNA = window.QNA || {};
window.QNA.handleArchivedAmirXWithoutText = function handleArchivedAmirXWithoutText(metadata) {
  if (!metadata || metadata.template !== 'amir-x-post') return false;
  if (metadata.generatedFields && String(metadata.generatedFields.postText || '').trim()) return false;
  const isEn = document.body && document.body.classList.contains('ui-en');
  const note = isEn
    ? 'This archived post has no saved text. Paste the post text, or use «Import Latest» only if the latest X post is this same post.'
    : 'هذا المنشور المؤرشف بلا نص محفوظ. الصق نص المنشور، أو استخدم زر «استيراد آخر نص» فقط إذا كان آخر منشور على X هو نفس هذا المنشور.';
  let tries = 0;
  const show = () => {
    const status = document.getElementById('amirXImportStatus');
    if (status) { status.textContent = note; return; }
    if (++tries < 20) { setTimeout(show, 150); return; }
    console.warn('[QNA] amirXImportStatus missing — archived Amir X post has no saved text');
  };
  show();
  return true;
};
