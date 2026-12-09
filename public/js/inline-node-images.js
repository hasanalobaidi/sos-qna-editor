// Replaces every <img> src inside a cloned node tree with an inline base64 data
// URL. Required because external resources do not load when an SVG/foreignObject
// is rasterized onto a canvas. Operates on the clone; the live DOM is untouched.
async function inlineNodeImages(cloneRoot) {
  const images = Array.from(cloneRoot.querySelectorAll('img'));
  await Promise.all(images.map(async (img) => {
    const src = img.getAttribute('src');
    if (!src || src.startsWith('data:')) return;
    try {
      img.setAttribute('src', await fetchUrlAsDataUrl(src));
    } catch (_) {
      // Drop unreachable images rather than failing the whole export.
      img.removeAttribute('src');
    }
  }));
}
