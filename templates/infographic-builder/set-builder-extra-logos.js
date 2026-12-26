// v3.11.49 — Hasan (2026-10-19): the header holds the QNA logo + any number of other logos (2, 3 or more), all one
// centred group. values.extraLogos = JSON [{ src: <cleaned upload>, source: <library file> }] — logos 3, 4, … after
// the second logo (values.ministryLogo, unchanged). Each is an <img class="builder-logo-extra"> in #builderLogos, so the
// existing flex row (gap 49 px, centred) places them; fit-builder-logos.js scales the whole group if it is too wide.
export function setBuilderExtraLogos(json) {
  const row = document.getElementById('builderLogos');
  if (!row) return [];
  let list = [];
  try { list = typeof json === 'string' && json.trim() ? JSON.parse(json) : (Array.isArray(json) ? json : []); }
  catch (e) { console.warn('[QNA] extra logos: bad value', e); list = []; }
  const srcs = list.map((l) => (l && typeof l.src === 'string' ? l.src.trim() : '')).filter(Boolean);
  const old = [...row.querySelectorAll('.builder-logo-extra')];
  if (old.length === srcs.length && old.every((im, i) => im.getAttribute('src') === srcs[i])) return old;
  old.forEach((im) => im.remove());
  return srcs.map((src) => {
    const im = document.createElement('img');
    im.className = 'builder-logo-extra';
    im.alt = '';
    im.src = src;
    row.append(im);
    return im;
  });
}
