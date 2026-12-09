window.QNA = window.QNA || {};

// Lazily loads the deferred /public/js/game/* scripts in exact declaration order
// ONLY when an account has explicit gameAccess === true from the Admin panel,
// wires the launcher once all scripts load, and resolves false if any script fails
// or returns a disabled-account stub.
window.QNA.ensureGameScriptsLoaded = function ensureGameScriptsLoaded() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return Promise.resolve(false);
  window.QNA = window.QNA || {};
  if (window.QNA._gameScriptsReady === true) return Promise.resolve(true);
  if (window.QNA._gameScriptsLoadPromise) return window.QNA._gameScriptsLoadPromise;
  const urls = Array.isArray(window.QNA.deferredGameScriptUrls) ? window.QNA.deferredGameScriptUrls.slice() : [];
  if (!urls.length) {
    if (typeof window.QNA.installGameLauncher === 'function') {
      window.QNA.installGameLauncher();
      window.QNA._gameScriptsReady = true;
      return Promise.resolve(true);
    }
    return Promise.resolve(false);
  }

  const headOrBody = document.body || document.head || document.documentElement;
  if (!headOrBody) {
    console.warn('[QNA] ensureGameScriptsLoaded: document container missing');
    return Promise.resolve(false);
  }

  window.QNA._gameScriptsLoadPromise = new Promise((resolve) => {
    let remaining = urls.length;
    let hadError = false;
    const injected = [];

    const finish = () => {
      const launcherFn = window.QNA && window.QNA.installGameLauncher;
      if (hadError || typeof launcherFn !== 'function') {
        for (let j = 0; j < injected.length; j += 1) {
          if (injected[j] && injected[j].parentNode) {
            injected[j].parentNode.removeChild(injected[j]);
          }
        }
        window.QNA._gameScriptsLoadPromise = null;
        window.QNA._gameScriptsReady = false;
        resolve(false);
        return;
      }
      launcherFn();
      window.QNA._gameScriptsReady = true;
      resolve(true);
    };

    for (let i = 0; i < urls.length; i += 1) {
      const s = document.createElement('script');
      s.src = urls[i];
      s.async = false;
      injected.push(s);
      s.onload = () => {
        remaining -= 1;
        if (remaining <= 0) finish();
      };
      s.onerror = () => {
        hadError = true;
        remaining -= 1;
        if (remaining <= 0) finish();
      };
      headOrBody.appendChild(s);
    }
  });
  return window.QNA._gameScriptsLoadPromise;
};
