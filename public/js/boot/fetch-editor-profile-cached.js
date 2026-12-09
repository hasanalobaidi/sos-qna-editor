// Coalesces concurrent GET /api/editor calls and caches the resolved JSON briefly (2,500 ms) during boot,
// while invalidating immediately on export/archive updates or explicit { force: true } / { invalidate: true }.
window.QNA = window.QNA || {};

window.QNA.fetchEditorProfileCached = function fetchEditorProfileCached(options) {
  var opts = options || {};
  var store = window.QNA._editorProfileFetchCache || (window.QNA._editorProfileFetchCache = {
    inFlight: null,
    data: null,
    at: 0,
    listenersBound: false
  });
  if (!store.listenersBound && typeof document !== 'undefined' && document.addEventListener) {
    store.listenersBound = true;
    var clearCache = function () {
      store.data = null;
      store.at = 0;
      store.inFlight = null;
    };
    document.addEventListener('qna:export-complete', clearCache, true);
    document.addEventListener('qna:archive-updated', clearCache, true);
  }
  if (opts.invalidate) {
    store.data = null;
    store.at = 0;
    store.inFlight = null;
    if (opts.onlyInvalidate) return Promise.resolve(null);
  }
  var now = Date.now();
  if (!opts.force && store.data && now - store.at < 2500) {
    return Promise.resolve(store.data);
  }
  if (!opts.force && store.inFlight) {
    return store.inFlight;
  }
  var reqPromise = fetch('/api/editor', { credentials: 'same-origin' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (json) {
      store.data = json;
      store.at = Date.now();
      store.inFlight = null;
      return json;
    })
    .catch(function (err) {
      store.inFlight = null;
      throw err;
    });
  store.inFlight = reqPromise;
  return reqPromise;
};
