window.QNA = window.QNA || {};

// Fetches the latest Amir post and hands it to the renderer.
//
// The loading state is shown FIRST and unconditionally. A refresh opens a real browser on X and
// can take several seconds; a window that sits unchanged for that long looks broken, and the
// editor clicks again - which starts a second scrape.
window.QNA.loadAmirPostPreview = function loadAmirPostPreview(container, options) {
  if (!container) return Promise.resolve(null);
  const force = Boolean(options && options.force);

  container.innerHTML = '<div class="amir-preview-loading">'
    + (force ? 'جارٍ قراءة آخر منشور من إكس…' : 'جارٍ التحميل…')
    + '</div>';

  return fetch(`/api/amir-x/latest-post${force ? '?refresh=1' : ''}`, { credentials: 'same-origin' })
    .then(res => res.json())
    .then(data => {
      window.QNA.renderAmirPostPreview(container, data);
      return data;
    })
    .catch(err => {
      window.QNA.renderAmirPostPreview(container, { ok: false, reason: err.message });
      return null;
    });
};
