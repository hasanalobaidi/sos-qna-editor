// v3.11.65 — Hasan (2026-10-20): a vertical line between the header logos, 80 % of the logo height.
// v3.11.66 — Hasan: the same line between EVERY two neighbouring logos (QNA | logo 2 | logo 3 …), not only after QNA.
// All lines are removed and put back between the logos shown now (order of the row: QNA, second logo, extra logos);
// none when QNA is alone. Their negative margins split the existing 49 px gap, so the logos keep their distance.
// Part of the logo row, so fit-builder-logos.js scales them with the group. Returns the lines.
export function setBuilderLogoSeparator() {
  const row = document.getElementById('builderLogos');
  if (!row) { console.warn('[QNA] logo separators: header row missing'); return []; }
  for (const old of row.querySelectorAll('.builder-logo-separator')) old.remove();
  const shown = [...row.children].filter((el) => el.tagName === 'IMG' && el.style.display !== 'none' && el.getAttribute('src'));
  return shown.slice(0, -1).map((logo) => {
    const line = document.createElement('span');
    line.className = 'builder-logo-separator';
    line.setAttribute('aria-hidden', 'true');
    logo.after(line);
    return line;
  });
}
