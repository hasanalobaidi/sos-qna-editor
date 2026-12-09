// v3.12.04 — The main colour of a background picture (the fill of a part's title box): the most common opaque
// colour, averaged inside its group. Cached per picture. Resolves '' when the picture cannot be read.
export function readBuilderImageMainColor(url) {
  window.__builderMainColors ||= new Map();
  if (!url) return Promise.resolve('');
  if (!window.__builderMainColors.has(url)) {
    window.__builderMainColors.set(url, new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = img.naturalWidth; c.height = img.naturalHeight;
          const ctx = c.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0);
          const d = ctx.getImageData(0, 0, c.width, c.height).data;
          const groups = new Map();
          for (let i = 0; i < d.length; i += 4) {
            if (d[i + 3] < 200) continue;
            const k = (d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | (d[i + 2] >> 4);
            const g = groups.get(k) || [0, 0, 0, 0];
            g[0] += d[i]; g[1] += d[i + 1]; g[2] += d[i + 2]; g[3]++;
            groups.set(k, g);
          }
          const best = [...groups.values()].sort((a, b) => b[3] - a[3])[0];
          resolve(best ? '#' + best.slice(0, 3).map((v) => Math.round(v / best[3]).toString(16).padStart(2, '0')).join('').toUpperCase() : '');
        } catch (error) { console.warn('[QNA] main colour unreadable', url, error); resolve(''); }
      };
      img.onerror = () => { console.warn('[QNA] main colour: picture missing', url); resolve(''); };
      img.src = url;
    }));
  }
  return window.__builderMainColors.get(url);
}
