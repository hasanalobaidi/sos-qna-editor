window.QNA = window.QNA || {};

// v3.11.14 — safety net for the first banner's «⏳ جاري تنفيذ البوست آلياً…» line: if neither
// «تم التنفيذ» nor «تعذّر» has arrived after 3 minutes (the server restarted mid-render, the page
// lost its connection…), the line stops promising and says what to do. A normal render takes
// about 10 s. Returns the timer id.
window.QNA.startAmirAutoPostPendingTimeout = function startAmirAutoPostPendingTimeout(note, ms) {
  if (!note) return null;
  note.dataset.state = 'pending';
  return setTimeout(function () {
    if (!note.isConnected || note.dataset.state !== 'pending') return;
    note.dataset.state = 'late';
    note.textContent = '⏳ تأخّر التنفيذ الآلي — افتح أرشيف المنشورات Desk بعد قليل، أو صمّم المنشور يدوياً';
  }, typeof ms === 'number' ? ms : 3 * 60 * 1000);
};
