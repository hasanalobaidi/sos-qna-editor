import { buildStandingsRow } from './build-standings-row.js';

// Repaints the whole table. Called on every edit, so it clears and rebuilds rather than diffing -
// twelve rows is far too little work to justify the complexity of patching in place.
export function setStandingsValues(values, geometry, clubsById) {
  const host = document.getElementById('rows');
  if (!host) return;
  host.replaceChildren();

  const headline = document.getElementById('headline');
  if (headline) {
    const round = String(values.round || '').trim();
    headline.textContent = round ? 'ترتيب الفرق بعد نهاية الجولة ' + round : 'ترتيب الفرق بعد نهاية الجولة';
  }

  let rows = [];
  if (Array.isArray(values.standings)) rows = values.standings;
  else if (typeof values.standings === 'string' && values.standings.trim()) {
    try { rows = JSON.parse(values.standings); } catch { rows = []; }
  }
  if (!Array.isArray(rows)) rows = [];

  for (let i = 0; i < geometry.rowCount; i++) {
    buildStandingsRow(host, geometry, rows[i], i, clubsById);
  }
}
