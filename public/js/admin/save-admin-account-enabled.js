window.QNA = window.QNA || {};

// Turns one account on or off. Returns the server's own result, which reports how many open
// sessions were revoked - the panel shows that number, because "disabled" and "and I have just
// signed three of their devices out" are different pieces of news.
window.QNA.saveAdminAccountEnabled = async function saveAdminAccountEnabled(email, enabled) {
  const res = await fetch('/api/admin/accounts/enabled', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ email, enabled })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `تعذر تنفيذ العملية (${res.status})`);
  return data;
};
