window.QNA = window.QNA || {};

// v3.11.13 — the line under the first notification (Hasan 2026-10-17):
// «⏳ جاري تنفيذ البوست آلياً .. يرجى الانتظار ثم فتح المنشور من أرشيف المنشورات Desk».
// Only when the editor WILL make the post: the alarm carries the post's text. A post with no text
// (photo / video only) is not made automatically, so promising it would be wrong — no line then.
// Returns the element (id amirAutoPostPendingNote) or null.
window.QNA.createAmirAutoPostPendingNote = function createAmirAutoPostPendingNote(alert) {
  const text = String((alert && (alert.postText || (alert.post && alert.post.text))) || '').trim();
  if (!text) return null;
  // v3.11.14 — and only when the SERVER says it will make the post (alert.autoPost), not guessed.
  if (!alert || alert.autoPost !== true) return null;
  const note = document.createElement('div');
  note.id = 'amirAutoPostPendingNote';
  note.style.cssText = 'margin-top:6px;padding:4px 10px;border-radius:6px;background:rgba(255,255,255,.16);'
    + 'font-size:13.5px;font-weight:700;display:inline-block';
  note.textContent = '⏳ جاري تنفيذ البوست آلياً .. يرجى الانتظار ثم فتح المنشور من أرشيف المنشورات Desk';
  return note;
};
