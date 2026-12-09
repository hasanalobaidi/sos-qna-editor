// v3.11.49 — Keeps the header logo group (QNA + second + extra logos) inside the canvas: after the pictures load, if the
// row is wider than 1000 px, the WHOLE group is scaled down evenly from its top centre (it stays one centred group,
// the 49 px gaps shrink with it). Returns the scale used (1 = as designed).
export async function fitBuilderLogos() {
  const row = document.getElementById('builderLogos');
  if (!row) return 1;
  const shown = [...row.children].filter((el) => el.tagName === 'IMG' && el.style.display !== 'none' && el.getAttribute('src'));
  for (const im of shown) { if (!im.complete) { try { await im.decode(); } catch (_) {} } }
  row.style.transform = '';
  const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
  const width = shown.reduce((sum, im) => sum + im.getBoundingClientRect().width, 0) + gap * Math.max(0, shown.length - 1);
  const max = 1000;
  const scale = width > max ? max / width : 1;
  row.style.transformOrigin = 'center top';
  row.style.transform = scale < 1 ? `scale(${scale})` : '';
  return scale;
}
