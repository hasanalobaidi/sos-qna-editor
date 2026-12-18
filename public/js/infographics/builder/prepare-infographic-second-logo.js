// v3.10.97 — Turns a chosen library logo into the cleaned, trimmed PNG (process-infographic-logo.js)
// and uploads it, so the preview, the export and the archive all use the same picture.
// One upload per logo per page (cached). Falls back to the original URL when processing fails.
async function prepareInfographicSecondLogo(src) {
  if (!src) return '';
  window.QNA = window.QNA || {};
  window.QNA.infographicLogoCache ||= {};
  const cache = window.QNA.infographicLogoCache;
  if (!cache[src]) {
    cache[src] = (async () => {
      // v3.11.50: white removed without a halo, real colours kept (remove-infographic-logo-white.js); old cut as fallback
      const clean = window.QNA.removeInfographicLogoWhite || window.QNA.processInfographicLogo;
      const blob = await clean(src);
      if (!blob) return src;
      const body = new FormData();
      body.append('photo', new File([blob], 'logo.png', { type: 'image/png' }));
      const res = await fetch('/api/upload', { method: 'POST', body });
      if (!res.ok) throw new Error('upload ' + res.status);
      const data = await res.json();
      return data.url || src;
    })().catch((error) => {
      console.warn('[QNA] second logo: using the original file', error);
      delete cache[src];
      return src;
    });
  }
  return cache[src];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.prepareInfographicSecondLogo = prepareInfographicSecondLogo;
}
if (typeof module !== 'undefined' && module.exports) module.exports = prepareInfographicSecondLogo;
