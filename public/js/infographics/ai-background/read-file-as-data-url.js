// v3.10.70 — Reads a picked file (the optional reference image) as a data URL.
function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) { reject(new Error('no file')); return; }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('read failed'));
    reader.readAsDataURL(file);
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readFileAsDataUrl = readFileAsDataUrl;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readFileAsDataUrl;
