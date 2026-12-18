// v3.11.40 — Loads the editors the admin can pick for a 📣 notification: [{ name, email, online }].
// One function per file (QNA rule).
async function fetchNotifyRecipients() {
  const res = await fetch('/api/admin/infographics/notify-any/recipients', { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return Array.isArray(data.recipients) ? data.recipients : [];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchNotifyRecipients = fetchNotifyRecipients;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchNotifyRecipients;
