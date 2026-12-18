// v3.12.44 — «الطقس» browser relay: an ArrayBuffer (the downloaded Met PDF) as base64 text, in 32 KB steps so a big
// file never overflows String.fromCharCode. One function per file (Rule A1).

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let text = '';
  for (let i = 0; i < bytes.length; i += 0x8000) text += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(text);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.arrayBufferToBase64 = arrayBufferToBase64;
}
if (typeof module !== 'undefined' && module.exports) module.exports = arrayBufferToBase64;
