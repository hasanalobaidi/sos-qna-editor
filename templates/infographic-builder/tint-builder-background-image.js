// v3.12.04 — A part's background picture with its main colour changed (the title box fill), as a data URL.
// Only pixels close to the main colour change (soft edge), so dotted frames, quote marks and lines in another
// colour keep theirs, and transparency is kept. Cached per picture + colour. Resolves '' on failure.
export function tintBuilderBackgroundImage(url, from, to) {
  window.__builderTints ||= new Map();
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  if (!url || !/^#[0-9a-f]{6}$/i.test(from || '') || !/^#[0-9a-f]{6}$/i.test(to || '')) return Promise.resolve('');
  const key = url + '|' + from + '|' + to;
  if (!window.__builderTints.has(key)) {
    window.__builderTints.set(key, new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = img.naturalWidth; c.height = img.naturalHeight;
          const ctx = c.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0);
          const data = ctx.getImageData(0, 0, c.width, c.height), d = data.data;
          const f = hex(from), t = hex(to);
          for (let i = 0; i < d.length; i += 4) {
            if (!d[i + 3]) continue;
            const dist = Math.hypot(d[i] - f[0], d[i + 1] - f[1], d[i + 2] - f[2]);
            const w = dist <= 24 ? 1 : dist >= 96 ? 0 : 1 - (dist - 24) / 72;
            if (!w) continue;
            for (let k = 0; k < 3; k++) d[i + k] = Math.max(0, Math.min(255, Math.round(d[i + k] + w * (t[k] - f[k]))));
          }
          ctx.putImageData(data, 0, 0);
          resolve(c.toDataURL('image/png'));
        } catch (error) { console.warn('[QNA] background tint failed', url, error); resolve(''); }
      };
      img.onerror = () => { console.warn('[QNA] background tint: picture missing', url); resolve(''); };
      img.src = url;
    }));
  }
  return window.__builderTints.get(key);
}
