// Resolves the byte size of an image URL for the size badges, with a cache so
// each image is only measured once. Tries HEAD (Content-Length), then a 1-byte
// range GET (Content-Range total). Returns 0 when the size cannot be
// determined (e.g. cross-origin without CORS) — callers hide the badge then.
window.QNA = window.QNA || {};
window.QNA.getImageByteSize = async function getImageByteSize(url) {
  if (!url || typeof url !== 'string' || url.startsWith('data:')) {
    // data: URLs carry their size in place — decode length directly.
    if (url && url.startsWith('data:')) {
      const base64 = url.split(',')[1] || '';
      return Math.floor(base64.length * 3 / 4);
    }
    return 0;
  }
  const cache = (window.QNA._imageByteSizeCache = window.QNA._imageByteSizeCache || new Map());
  if (cache.has(url)) return cache.get(url);

  let size = 0;
  try {
    const head = await fetch(url, { method: 'HEAD' });
    if (head.ok) size = parseInt(head.headers.get('content-length') || '0', 10) || 0;
  } catch (_) { /* fall through to range GET */ }

  if (!size) {
    try {
      const res = await fetch(url, { headers: { Range: 'bytes=0-0' } });
      const range = res.headers.get('content-range') || '';
      const total = range.split('/')[1];
      size = parseInt(total || '0', 10) || 0;
      if (!size && res.ok && res.status === 200) {
        // Server ignored the range header and sent the whole file.
        size = (await res.blob()).size;
      }
    } catch (_) { /* size stays 0 */ }
  }

  cache.set(url, size);
  return size;
};
