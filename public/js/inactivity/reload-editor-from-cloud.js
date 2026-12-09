window.QNA = window.QNA || {};

// v3.10.50 — reloads the editor from the cloud (latest update), discarding all unsaved work.
// 1) re-downloads every stylesheet / external script the page uses with cache:'reload', which
//    refreshes the browser's HTTP cache (a plain reload may keep CSS/JS for up to 10 minutes);
// 2) opens `path` with a unique `_fresh` parameter, so the page itself can never come from a cache
//    (the editor page is already sent with Cache-Control: no-store).
// Never waits more than 2.5 s for step 1. `path` defaults to '/'.
window.QNA.reloadEditorFromCloud = async function reloadEditorFromCloud(path) {
  if (window.QNA.reloadingEditorFromCloud) return;
  window.QNA.reloadingEditorFromCloud = true;
  const target = new URL(path || '/', window.location.origin);
  target.searchParams.set('_fresh', String(Date.now()));
  const urls = new Set();
  document.querySelectorAll('link[rel="stylesheet"][href], script[src]').forEach((el) => {
    const raw = el.getAttribute('href') || el.getAttribute('src');
    try {
      const u = new URL(raw, window.location.href);
      if (u.origin === window.location.origin) urls.add(u.href);
    } catch (_) { /* ignore malformed */ }
  });
  const refresh = Promise.all([...urls].map((u) => fetch(u, { cache: 'reload', credentials: 'same-origin' }).catch(() => null)));
  const limit = new Promise((resolve) => setTimeout(resolve, 2500));
  try {
    await Promise.race([refresh, limit]);
  } catch (err) {
    console.warn('[QNA] reloadEditorFromCloud: asset refresh failed, reloading anyway', err);
  }
  window.location.replace(target.pathname + target.search);
};
