// Collects every <style> block from the preview document and rewrites each
// @font-face url(...) into an inline base64 data URL, returning one combined CSS
// string. Embedding the fonts is what makes Arabic glyphs render inside the
// serialized foreignObject (the native export method).
async function inlineCssFonts(doc) {
  const styleText = Array.from(doc.querySelectorAll('style'))
    .map(s => s.textContent || '')
    .join('\n');

  const urlRe = /url\(\s*['"]?([^'")]+)['"]?\s*\)/g;
  const urls = new Set();
  let match;
  while ((match = urlRe.exec(styleText)) !== null) {
    const u = match[1];
    if (u && !u.startsWith('data:')) urls.add(u);
  }

  const map = new Map();
  await Promise.all(Array.from(urls).map(async (u) => {
    try { map.set(u, await fetchUrlAsDataUrl(u)); }
    catch (_) { /* leave original url if unreachable */ }
  }));

  return styleText.replace(urlRe, (whole, u) =>
    map.has(u) ? `url('${map.get(u)}')` : whole);
}
