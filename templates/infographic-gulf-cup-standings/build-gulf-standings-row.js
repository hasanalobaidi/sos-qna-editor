import { elongateArabicName } from './elongate-arabic-name.js';

// Builds the DOM element for one team row in Group 1 or Group 2.
export function buildGulfStandingsRow(row, index, groupNum, geometry, flagsLookup) {
  const rowEl = document.createElement('div');
  rowEl.className = 'standings-row';

  const gConfig = groupNum === 1 ? geometry.group1 : geometry.group2;
  const centerY = gConfig.rowFirstCenterY + index * gConfig.rowPitch;
  const rowTop = centerY - (gConfig.rowPitch / 2);
  rowEl.style.top = `${rowTop}px`;

  const teamKey = row.id || row.code || row.nameAr || row.name || '';
  const teamMeta = flagsLookup[teamKey] || {};
  const displayName = row.nameAr || row.name || teamMeta.nameAr || '';

  // 1. Flag
  if (teamMeta.flagUrl) {
    const flagImg = document.createElement('img');
    flagImg.className = 'row-flag';
    flagImg.src = teamMeta.flagUrl;
    flagImg.alt = displayName;
    rowEl.appendChild(flagImg);
  }

  // 2. Team Name with Kashida stretch
  const nameEl = document.createElement('div');
  nameEl.className = 'row-name';
  nameEl.textContent = displayName;
  rowEl.appendChild(nameEl);
  requestAnimationFrame(() => {
    elongateArabicName(nameEl, geometry.teamName.width || 154.2);
  });

  // 3. Stats columns
  const n = v => {
    if (v === undefined || v === null || v === '') return '0';
    return String(v);
  };

  const createCol = (className, text) => {
    const col = document.createElement('div');
    col.className = `row-col ${className}`;
    col.textContent = text;
    return col;
  };

  rowEl.appendChild(createCol('col-played', n(row.played)));
  rowEl.appendChild(createCol('col-won', n(row.won)));
  rowEl.appendChild(createCol('col-drawn', n(row.drawn)));
  rowEl.appendChild(createCol('col-lost', n(row.lost)));
  rowEl.appendChild(createCol('col-for', n(row.forGoals ?? row.for)));
  rowEl.appendChild(createCol('col-against', n(row.against)));
  
  // Format goal diff: negative numbers print as "-X"
  const diffVal = row.goalDiff ?? ((Number(row.forGoals ?? row.for ?? 0)) - Number(row.against ?? 0));
  rowEl.appendChild(createCol('col-diff', String(diffVal)));

  // Points (white bold)
  const ptsVal = row.points ?? (Number(row.won ?? 0) * 3 + Number(row.drawn ?? 0));
  rowEl.appendChild(createCol('col-points', String(ptsVal)));

  return rowEl;
}
