// v3.12.02 — A locked answer (401 + X-QNA-Sign-In-Required) on an open page means nobody is signed in on the server:
//   editor page (/) → after 2.5 s the server is asked again: still not signed in → the sign-in window is shown in place
//     (never a reload — no loop; after sign-in the page reloads once with the session, after-cloud-sign-in.js). The wait lets
//     the editor's own silent re-sign-in finish first (users sign in with name + e-mail only — Hasan: only the admin has a
//     password), so a user whose sign-in ended is usually signed back in without ever seeing the window.
//   any other page (archives, admin) → /?next=<this page>, back here after sign-in (at most once per 30 s).
// Every other answer, and every server without the lock, is untouched. Wraps window.fetch once.
function installSignInRequiredHandler() {
  if (typeof window === 'undefined' || typeof window.fetch !== 'function') return false;
  window.QNA = window.QNA || {};
  if (window.QNA.signInRequiredHandlerInstalled) return true;
  window.QNA.signInRequiredHandlerInstalled = true;
  const original = window.fetch;
  window.fetch = function fetchWithSignInCheck() {
    return original.apply(this, arguments).then((res) => {
      if (!(res && res.status === 401 && res.headers && res.headers.get('X-QNA-Sign-In-Required') === '1')) return res;
      window.QNA.signInLockRefused = true; // after-cloud-sign-in.js reloads only when something was really refused
      if (window.location.pathname === '/') {
        if (!window.QNA.signInCheckPending) {
          window.QNA.signInCheckPending = true;
          setTimeout(() => {
            original('/api/editor', { cache: 'no-store' }).then((r) => r.json()).catch(() => null).then((data) => {
              window.QNA.signInCheckPending = false;
              if (data && data.known) return;
              const gate = document.getElementById('identityGate');
              if (gate && gate.hidden) gate.hidden = false;
            });
          }, 2500);
        }
        return res;
      }
      let last = 0;
      try { last = Number(sessionStorage.getItem('qnaSignInRedirectAt') || 0); } catch (_) {}
      if (Date.now() - last > 30000) {
        try { sessionStorage.setItem('qnaSignInRedirectAt', String(Date.now())); } catch (_) {}
        window.location.href = `/?next=${encodeURIComponent(`${window.location.pathname}${window.location.search}`)}`;
      }
      return res;
    });
  };
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installSignInRequiredHandler = installSignInRequiredHandler;
  installSignInRequiredHandler();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installSignInRequiredHandler;
