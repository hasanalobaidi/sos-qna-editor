// v3.10.70 — Loads an image URL (same origin) and resolves when it is decoded.
function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`image failed: ${src}`));
    img.src = src;
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.loadImageElement = loadImageElement;
}
if (typeof module !== 'undefined' && module.exports) module.exports = loadImageElement;
