import { formatGoalDiff } from './format-goal-diff.js';

// Fills one printed row. Every coordinate comes from meta.json geometry, which was measured from
// the PSD - nothing here is eyeballed. A row with no club renders empty, leaving the background's
// rank box bare, which is what a competition with fewer than 12 teams needs.
//
// Club names render PLAIN. The PSD stretches them with tatweel to fill the column; Hasan asked for
// no kashida in this table (2026-09-20), so the name is centred in its column at its natural width.
export function buildStandingsRow(host, geometry, row, index, clubsById) {
  const centerY = geometry.rowFirstCenterY + index * geometry.rowPitch;
  const clubId = row && (row.clubId || row.club);
  if (!row || !clubId) return;

  const club = clubsById && (clubsById[clubId] || clubsById[row.clubId] || clubsById[row.club]);
  if (club) {
    const logo = document.createElement('img');
    logo.className = 'slogo';
    logo.src = club.logoUrl;
    logo.alt = club.nameAr;
    logo.style.width = club.width + 'px';
    logo.style.height = club.height + 'px';
    logo.style.left = (geometry.logoCenterX - club.width / 2) + 'px';
    logo.style.top = (centerY - club.height / 2) + 'px';
    host.append(logo);
  }

  const name = document.createElement('div');
  name.className = 'sname';
  name.style.top = centerY + 'px';
  name.style.right = (1080 - geometry.nameRightX) + 'px';
  name.style.width = geometry.nameBoxWidth + 'px';
  name.textContent = (club && club.nameAr) || row.nameAr || '';
  host.append(name);

  const cells = [
    ['played', row.played], ['won', row.won], ['lost', row.lost], ['drawn', row.drawn],
    ['forGoals', row.forGoals], ['against', row.against],
    ['goalDiff', formatGoalDiff(row.goalDiff)], ['points', row.points]
  ];
  for (const [key, value] of cells) {
    const cell = document.createElement('div');
    cell.className = key === 'points' ? 'scell spoints' : 'scell';
    cell.style.top = centerY + 'px';
    cell.style.left = geometry.columns[key] + 'px';
    cell.textContent = (value === null || value === undefined || value === '') ? '' : String(value);
    host.append(cell);
  }
}
