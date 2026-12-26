/* Minimal service worker for installability. Private editor data is never cached. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

/* v3.10.32 — «جاري التحديث الآن ،، يرجى الانتظار ..» (Hasan 2026-10-01).
   While Render restarts the server for an update (1–2 min, no zero-downtime with a persistent disk),
   opening or refreshing the editor would show Render's bare 502 page. For PAGE NAVIGATIONS only: if the
   server does not answer, or answers 502 / 503 / 504, show a small waiting page that retries every 5 s
   and opens the editor by itself when it is back. Nothing is cached; every other request is untouched. */
// The waiting page lives in its own file (one function per file); loaded once when the worker installs.
importScripts('/sos-qna-editor/public/js/update-notice/qna-updating-page.js?v=20261001_logo_1');

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.mode !== 'navigate' || req.method !== 'GET') return;
  event.respondWith(
    fetch(req).then(res => {
      // The editor's own maintenance page (503 + X-QNA-Maintenance) is shown as is.
      if (res && res.headers.get('X-QNA-Maintenance') === '1') return res;
      if (res && (res.status === 502 || res.status === 503 || res.status === 504)) return qnaUpdatingPage();
      return res;
    }).catch(() => qnaUpdatingPage())
  );
});
