// Shows the file size of every image in the sidebar previews so editors can
// see when a heavy photo will slow editing/exporting: a gray badge on the
// single dropzone thumbnail (#thumb) and one on each multi-image queue item.
// Self-contained: watches #thumb's src and the queue's re-renders with
// MutationObservers, so editor.js needs no per-callsite wiring.
window.QNA = window.QNA || {};
window.QNA.installImageSizeBadges = function installImageSizeBadges() {
  const thumb = document.getElementById('thumb');
  const badge = document.getElementById('thumbSizeBadge');
  const queue = document.getElementById('multiImageQueue');
  if (!thumb || !badge) return;

  async function applyBadge(el, url) {
    if (!url) { el.hidden = true; el.textContent = ''; return; }
    el.dataset.sizeUrl = url;
    const bytes = await window.QNA.getImageByteSize(url);
    // The image may have changed while we were measuring — never show a
    // stale size on a newer image.
    if (el.dataset.sizeUrl !== url) return;
    const label = window.QNA.formatImageFileSize(bytes);
    el.textContent = label;
    el.hidden = !label;
  }

  function updateThumbBadge() {
    const visible = thumb.style.display !== 'none' && thumb.getAttribute('src');
    applyBadge(badge, visible ? thumb.getAttribute('src') : '');
  }

  function updateQueueBadges() {
    if (!queue) return;
    queue.querySelectorAll('.multi-image-wrapper').forEach(wrapper => {
      const img = wrapper.querySelector('.multi-image-item img');
      if (!img || !img.getAttribute('src')) return;
      let itemBadge = wrapper.querySelector('.image-size-badge');
      if (!itemBadge) {
        itemBadge = document.createElement('span');
        itemBadge.className = 'image-size-badge image-size-badge-queue';
        itemBadge.hidden = true;
        wrapper.appendChild(itemBadge);
      }
      applyBadge(itemBadge, img.getAttribute('src'));
    });
  }

  new MutationObserver(updateThumbBadge)
    .observe(thumb, { attributes: true, attributeFilter: ['src', 'style'] });
  if (queue) {
    new MutationObserver(updateQueueBadges).observe(queue, { childList: true });
  }
  updateThumbBadge();
  updateQueueBadges();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => window.QNA.installImageSizeBadges());
} else {
  window.QNA.installImageSizeBadges();
}
