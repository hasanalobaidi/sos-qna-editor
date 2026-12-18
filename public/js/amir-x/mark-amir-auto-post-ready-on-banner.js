window.QNA = window.QNA || {};

// v3.11.13 — when the auto-made post is saved (second notification arrives), the first banner's
// «⏳ جاري تنفيذ البوست آلياً…» line turns into «✅ تم تنفيذ البوست — في أرشيف المنشورات Desk».
// Does nothing when the banner or its line is not on the page. Returns true when updated.
window.QNA.markAmirAutoPostReadyOnBanner = function markAmirAutoPostReadyOnBanner() {
  const note = document.getElementById('amirAutoPostPendingNote');
  if (!note) return false;
  note.dataset.state = 'ready';
  note.textContent = '✅ تم تنفيذ البوست — جاهز في أرشيف المنشورات Desk';
  note.style.background = 'rgba(255,255,255,.28)';
  return true;
};
