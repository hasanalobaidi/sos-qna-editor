import { buildGulfStandingsRow } from './build-gulf-standings-row.js';

// Renders the subtitle and the two 4-team group tables onto the canvas.
export function setGulfStandingsValues(values, geometry, flagsLookup) {
  const subtitleEl = document.getElementById('subtitle');
  if (subtitleEl) {
    if (values.subtitle) {
      subtitleEl.textContent = values.subtitle;
    } else if (values.round) {
      subtitleEl.textContent = `بعد انتهاء الجولة (${values.round})`;
    } else {
      subtitleEl.textContent = 'بعد انتهاء الجولة (1)';
    }
  }

  // Parse standings data if passed as string
  let data = values.standings;
  if (typeof data === 'string' && data.trim()) {
    try { data = JSON.parse(data); } catch (_) { data = null; }
  }

  // Fallback default teams
  const defaultGroup1 = [
    { id: 'ksa', nameAr: 'السعودية', played: 1, won: 1, lost: 0, drawn: 0, forGoals: 1, against: 0, goalDiff: 1, points: 3 },
    { id: 'kuw', nameAr: 'الكويت',   played: 1, won: 0, lost: 1, drawn: 0, forGoals: 0, against: 1, goalDiff: -1, points: 0 },
    { id: 'irq', nameAr: 'العراق',   played: 1, won: 0, lost: 0, drawn: 1, forGoals: 1, against: 1, goalDiff: 0, points: 1 },
    { id: 'oma', nameAr: 'عمان',    played: 1, won: 0, lost: 0, drawn: 1, forGoals: 1, against: 1, goalDiff: 0, points: 1 }
  ];

  const defaultGroup2 = [
    { id: 'qat', nameAr: 'قطر',     played: 1, won: 1, lost: 0, drawn: 0, forGoals: 2, against: 0, goalDiff: 2, points: 3 },
    { id: 'uae', nameAr: 'الإمارات', played: 1, won: 1, lost: 0, drawn: 0, forGoals: 4, against: 0, goalDiff: 4, points: 3 },
    { id: 'bhr', nameAr: 'البحرين',  played: 1, won: 0, lost: 1, drawn: 0, forGoals: 0, against: 2, goalDiff: -2, points: 0 },
    { id: 'yem', nameAr: 'اليمن',    played: 1, won: 0, lost: 1, drawn: 0, forGoals: 0, against: 4, goalDiff: -4, points: 0 }
  ];

  let group1Rows = defaultGroup1;
  let group2Rows = defaultGroup2;

  if (data && typeof data === 'object') {
    if (Array.isArray(data.group1) && data.group1.length) group1Rows = data.group1;
    if (Array.isArray(data.group2) && data.group2.length) group2Rows = data.group2;
    if (Array.isArray(data) && data.length >= 8) {
      group1Rows = data.slice(0, 4);
      group2Rows = data.slice(4, 8);
    }
  } else {
    if (Array.isArray(values.group1) && values.group1.length) group1Rows = values.group1;
    if (Array.isArray(values.group2) && values.group2.length) group2Rows = values.group2;
  }

  const g1Container = document.getElementById('group1Container');
  if (g1Container) {
    g1Container.replaceChildren();
    group1Rows.forEach((row, i) => {
      g1Container.appendChild(buildGulfStandingsRow(row, i, 1, geometry, flagsLookup));
    });
  }

  const g2Container = document.getElementById('group2Container');
  if (g2Container) {
    g2Container.replaceChildren();
    group2Rows.forEach((row, i) => {
      g2Container.appendChild(buildGulfStandingsRow(row, i, 2, geometry, flagsLookup));
    });
  }
}
