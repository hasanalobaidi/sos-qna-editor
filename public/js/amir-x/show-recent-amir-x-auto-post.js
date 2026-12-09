window.QNA = window.QNA || {};

// v3.11.15 — on page load: if the server made an Amir X post in the last 30 minutes and this user
// is in its audience, show its «تغريدة الأمير» notification now (with its true age, «منذ … دقيقة»).
// Not shown again after the user closed it with × (remembered per browser, best-effort) or when a
// live one is already on screen. Returns the toast or null.
window.QNA.showRecentAmirXAutoPost = async function showRecentAmirXAutoPost() {
  if (document.getElementById('qnaAmirXArchiveToast')) return null;
  let item = null;
  try {
    const res = await fetch('/api/amir-x/recent-auto-post', { cache: 'no-store' });
    if (!res.ok) return null;
    item = (await res.json()).item;
  } catch (err) {
    console.warn('[QNA] recent Amir X post check failed:', err.message);
    return null;
  }
  if (!item) return null;
  let dismissed = '';
  try { dismissed = localStorage.getItem('qnaAmirXToastClosed') || ''; } catch (_) {}
  if (dismissed === item.id) return null;
  return typeof window.QNA.showAmirXArchiveToast === 'function' ? window.QNA.showAmirXArchiveToast(item) : null;
};
