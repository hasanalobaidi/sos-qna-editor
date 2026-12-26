window.QNA = window.QNA || {};

window.QNA.autoReauthenticateEditorProfile = async function autoReauthenticateEditorProfile(stored) {
  if (!stored || !stored.name) return null;
  try {
    const res = await fetch('/api/editor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: stored.name,
        email: stored.email || '',
        password: stored.password || ''
      })
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    if (data && data.known) {
      return data;
    }
  } catch (err) {
    console.warn('Auto re-authentication failed:', err);
  }
  return null;
};
