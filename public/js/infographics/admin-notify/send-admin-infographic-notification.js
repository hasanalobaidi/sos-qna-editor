// v3.11.38 — Sends the admin notification for one archived infographic. Resolves the server answer
// ({ ok, delivered, audience, reached, offline }) or throws with the server's error text.
// emails (optional, v3.11.40): the chosen editors when audience is 'users'.
// One function per file (QNA rule).
async function sendAdminInfographicNotification(file, message, audience, emails) {
  const res = await fetch('/api/admin/infographics/notify-any', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ file, message, audience, emails: Array.isArray(emails) ? emails : [] })
  });
  let data = {};
  try { data = await res.json(); } catch (_) {}
  if (!res.ok || !data.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.sendAdminInfographicNotification = sendAdminInfographicNotification;
}
if (typeof module !== 'undefined' && module.exports) module.exports = sendAdminInfographicNotification;
