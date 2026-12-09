window.QNA = window.QNA || {};

// Coalesces concurrent requests for the same startup resource and reuses a fresh
// successful result within ttlMs (default 10 s) unless options.force === true.
// Rejected promises are never cached so transient network errors retry immediately.
window.QNA.runCoalescedBootFetch = function runCoalescedBootFetch(key, loader, options) {
  if (typeof loader !== 'function') {
    console.warn('[QNA] runCoalescedBootFetch: loader function missing for', key);
    return Promise.resolve(null);
  }
  const qna = typeof window !== 'undefined' ? (window.QNA = window.QNA || {}) : null;
  if (!qna || !key) return Promise.resolve().then(loader);

  const opts = options || {};
  const force = Boolean(opts.force);
  const ttlMs = typeof opts.ttlMs === 'number' && opts.ttlMs >= 0 ? opts.ttlMs : 10000;
  const registry = (qna._coalescedBootFetches = qna._coalescedBootFetches || {});
  const entry = (registry[key] = registry[key] || { at: 0, hasValue: false, value: null, promise: null });
  const now = Date.now();

  if (!force) {
    if (entry.promise) return entry.promise;
    if (entry.hasValue && now - entry.at < ttlMs) {
      return Promise.resolve(entry.value);
    }
  }

  const runPromise = Promise.resolve()
    .then(loader)
    .then((result) => {
      entry.value = result;
      entry.hasValue = true;
      entry.at = Date.now();
      return result;
    })
    .finally(() => {
      if (entry.promise === runPromise) entry.promise = null;
    });

  entry.promise = runPromise;
  return runPromise;
};
