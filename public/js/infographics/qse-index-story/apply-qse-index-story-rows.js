// Story layout: original-size sector artwork, 70.1133px gaps from the IDML.
import isolateQseStoryNumber from './isolate-qse-story-number.js';
import getStockSectorRows from '../get-stock-sector-rows.js';
import alignTextToBaseline from '../baseline/align-text-to-baseline.js';

export default function applyQseIndexStoryRows(rawValues) {
  const TOP = 648.88;
  const GAP = 70.1133;
  const TALL = [3, 4];
  // DIN Next Arabic sits high in a centred box: +4.5px puts the value on the line's centre, as in the
  // designer's data-on export (measured at full size, 26 Oct 2026).
  const TEXT_NUDGE = 4.5;
  const rows = getStockSectorRows(rawValues);
  let y = TOP;
  for (const row of rows) {
    const height = TALL.includes(row.order) ? 85 : 56;
    const line = document.querySelector('.qi-row[data-sector="' + row.order + '"]');
    const value = document.querySelector('.qi-val[data-sector="' + row.order + '"]');
    if (!line || !value) {
      console.warn('[QNA] «افتتاح البورصة»: sector line or value box missing for sector ' + row.order);
      y += height + GAP;
      continue;
    }
    line.style.top = y + 'px';
    value.style.top = (y + TEXT_NUDGE) + 'px';
    // v3.12.14: 40 px taller than the line so taller font metrics (Windows) never shrink the value; the
    // baseline below sets the position.
    value.style.height = (height + 40) + 'px';
    // Keep the number and its sign as one left-to-right run so a trailing minus stays on the number
    // («0.43- %»), exactly as InDesign sets it.
    value.textContent = row.text.replace(/[-−]?\d[\d.,]*[-−]?/, isolateQseStoryNumber);
    let size = Number(value.dataset.size || 36.2);
    value.style.fontSize = size + 'px';
    while ((value.scrollHeight > value.clientHeight + 1 || value.scrollWidth > value.clientWidth + 1) && size > 14) {
      size -= 1;
      value.style.fontSize = size + 'px';
    }
    // v3.12.14: then put the digits on the design baseline (41.4 px below a one-line row's top, 55.9 px in the
    // two-line rows) so Mac / Windows / the export server all match the artwork.
    value.dataset.baseline = String(y + (height === 85 ? 55.9 : 41.4));
    alignTextToBaseline(value, Number(value.dataset.baseline));
    y += height + GAP;
  }
}
