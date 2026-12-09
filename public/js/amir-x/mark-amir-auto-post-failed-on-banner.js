window.QNA = window.QNA || {};

// v3.11.14 — the server could not make the Amir X post: the first banner's «⏳ جاري تنفيذ البوست
// آلياً…» line says so, so nobody keeps waiting for the archive. Returns true when updated.
window.QNA.markAmirAutoPostFailedOnBanner = function markAmirAutoPostFailedOnBanner() {
  const note = document.getElementById('amirAutoPostPendingNote');
  if (!note) return false;
  note.dataset.state = 'failed';
  note.textContent = '⚠️ تعذّر تنفيذ البوست آلياً — يرجى تصميمه يدوياً من «قوالب المنشورات»';
  note.style.background = 'rgba(0,0,0,.28)';
  return true;
};
