// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): draw and fit the 11 managed fields (v3.14.16: «عمارات سكنية» removed) on the canvas.
// Municipality headers use formatRealestateWeeklyMunicipalityLine; single-digit positive property counts (1..9) are padded
// to two digits («02», «03») to match the designer's layout. One function per file (Rule A1).

import formatRealestateWeeklyMunicipalityLine from './format-realestate-weekly-municipality-line.js?v=20261111_1';

export default function renderRealestateWeeklyValues(values = {}) {
  const padKeys = new Set(['vacant_land', 'residence', 'mixed_building', 'residential_units']);
  const nodes = [...document.querySelectorAll('[data-field][data-field-managed="1"]')];
  if (nodes.length !== 11) {
    console.warn('[QNA] «التداولات العقارية الأسبوعية»: expected 11 managed fields, found ' + nodes.length);
  }
  for (const node of nodes) {
    const key = node.dataset.field;
    const raw = String(values[key] ?? '').trim();
    let text = raw;
    if (node.dataset.suffix) {
      text = formatRealestateWeeklyMunicipalityLine(raw, node.dataset.suffix);
    } else if (padKeys.has(key) && /^[1-9]$/.test(raw)) {
      text = '0' + raw;
    }
    node.textContent = text;
    const baseSize = Number(node.dataset.size || 30);
    node.style.fontSize = baseSize + 'px';
    if (!text) continue;
    let current = baseSize;
    while ((node.scrollWidth > node.clientWidth + 1 || node.scrollHeight > node.clientHeight + 1) && current > 14) {
      current = Math.max(14, Number((current - 0.5).toFixed(2)));
      node.style.fontSize = current + 'px';
    }
  }
}
