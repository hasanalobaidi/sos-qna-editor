// v3.14.242 (Hasan: the work-area picture came without the photo) — for the vendored modern-screenshot (option fetchFn): url → data URL
// made from the picture that is already loaded on the page, or null (then the library fetches the file itself). The library downloads
// every picture again; a photo on a slow line, or one that a server update has removed while the editor still shows it, was left out.
// documents: where to look (the page and its preview frames). Files of the editor itself (templates, logos) stay with the browser cache.
function createLoadedPictureReader(documents) {
  const maxSide = 1600; // the preview is 1080 px wide
  const clean = (url) => { try { const link = new URL(url, window.location.href); link.hash = ''; return link.href; } catch (error) { return ''; } };
  const known = new Map();
  documents.forEach((one) => one.querySelectorAll('img').forEach((image) => {
    const url = clean(image.currentSrc || image.src);
    if (url && image.complete && image.naturalWidth && !/^data:|\.svg(\?|$)|\/(templates|public|logos|fonts)\//.test(url)) known.set(url, image);
  }));
  const made = new Map();
  let line = Promise.resolve(); // one photo at a time: large photos need memory
  const read = async (image, url) => {
    if (!image.complete || !image.naturalWidth || clean(image.currentSrc || image.src) !== url) return null; // another photo meanwhile
    const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => { canvas.toBlob(resolve, 'image/webp', 0.9); }); // keeps transparent parts
    canvas.width = 0; canvas.height = 0; // gives the memory back at once
    return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = reject; reader.readAsDataURL(blob); });
  };
  return async (address) => {
    const url = clean(address);
    if (!known.has(url)) return null;
    if (!made.has(url)) {
      line = line.then(() => read(known.get(url), url)).catch((error) => { console.warn('[QNA] loaded picture not readable', error); return null; });
      made.set(url, line);
    }
    return made.get(url);
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createLoadedPictureReader = createLoadedPictureReader;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createLoadedPictureReader;
