window.QNA = window.QNA || {};

// Single-function module: Saves Super QNA game access permission for a user account.
window.QNA.saveAdminAccountGameAccess = async function saveAdminAccountGameAccess(email, gameAccess) {
  const res = await fetch('/api/admin/accounts/game-access', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ email, gameAccess })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
};
