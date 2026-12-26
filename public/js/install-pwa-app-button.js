// ============================================================================
// QNA Post Editor — Chrome PWA Desktop App Installation
// Single-function file: Registers the Service Worker and enables installing
// the editor directly from Chrome (Address Bar icon & Topbar button).
// ============================================================================

(function installPwaAppButton() {
  if (window.QNA_PWA_INSTALLED) return;
  window.QNA_PWA_INSTALLED = true;

  let deferredPrompt = null;

  // 1. Register Service Worker for PWA compliance.
  // The worker must be served from the site root, not /public/, because a worker
  // registered under /public/sw.js only gets scope /public/ and therefore cannot
  // control start_url "/" - without that, Chrome never fires beforeinstallprompt
  // and the install button below would stay hidden forever. server.js serves the
  // same file at /sw.js precisely so the scope covers the whole app.
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sos-qna-editor/sw.js', { scope: '/' }).catch((err) => {
        console.warn('PWA ServiceWorker registration notice:', err);
      });
    });
  }

  // 2. Listen for Chrome's native beforeinstallprompt event
  window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent Chrome 67 and earlier from automatically showing the prompt
    e.preventDefault();
    deferredPrompt = e;

    // Reveal the topbar Install App button if present
    const btn = document.getElementById('btnInstallPwa');
    if (btn) {
      btn.style.display = 'inline-flex';
    }
  });

  // 3. Handle App Installation Trigger
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btnInstallPwa');
    if (btn) {
      btn.addEventListener('click', async () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          const choiceResult = await deferredPrompt.userChoice;
          if (choiceResult.outcome === 'accepted') {
            console.log('User accepted the QNA Editor PWA installation');
            btn.style.display = 'none';
          }
          deferredPrompt = null;
        } else {
          // Falls back to the shared I18N table in editor.js so the hint follows
          // the interface language instead of being pinned to Arabic.
          alert(typeof t === 'function'
            ? t('pwaInstallHint')
            : 'To install the app on your desktop:\n1. Click the install icon in the browser address bar\nor\n2. Open the browser menu ➔ More tools ➔ Install app.');
        }
      });
    }
  });

  // 4. Hide install button if app is already running in standalone app mode
  window.addEventListener('appinstalled', () => {
    console.log('QNA Post Editor PWA was successfully installed');
    const btn = document.getElementById('btnInstallPwa');
    if (btn) btn.style.display = 'none';
  });
})();
