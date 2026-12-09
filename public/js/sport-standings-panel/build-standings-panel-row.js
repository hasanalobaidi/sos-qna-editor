window.QNA = window.QNA || {};

// One editable row: rank, club picker, the five real inputs, the three computed cells (read-only),
// and the manual ↑/↓ override.
window.QNA.buildStandingsPanelRow = function buildStandingsPanelRow(index, row, competition, onChange, onMove) {
  const line = document.createElement('div');
  line.setAttribute('data-standings-row', String(index));
  line.style.cssText = 'display:flex;align-items:center;gap:4px;margin-bottom:5px;padding:4px;border-radius:6px;background:' + (index % 2 ? '#f7f7f9' : '#fff');

  const rank = document.createElement('span');
  rank.textContent = index + 1;
  rank.style.cssText = 'width:22px;text-align:center;font-weight:bold;color:#8A1538;flex:none';
  line.append(rank);

  const club = document.createElement('select');
  club.dataset.cell = 'club';
  club.style.cssText = 'flex:1 1 118px;min-width:96px;padding:5px;border:1px solid #8A1538;border-radius:6px;background:#fff;font:inherit';
  window.QNA.renderSportClubOptions(club, competition, row && row.clubId);
  club.addEventListener('change', onChange);
  line.append(club);

  const numberCell = (name, value, title) => {
    const input = document.createElement('input');
    input.type = 'number';
    input.min = '0';
    input.dataset.cell = name;
    input.title = title;
    input.value = (row && row[name] !== undefined && row[name] !== null) ? row[name] : '';
    input.style.cssText = 'width:44px;padding:5px 2px;text-align:center;border:1px solid #b8dabc;border-radius:6px;background:#f2fff4;font:inherit';
    input.addEventListener('input', onChange);
    line.append(input);
    return input;
  };
  numberCell('played', row && row.played, 'لعب');
  numberCell('won', row && row.won, 'فاز');
  numberCell('lost', row && row.lost, 'خسر');
  numberCell('forGoals', row && row.forGoals, 'له');
  numberCell('against', row && row.against, 'عليه');

  // Computed - shown so the editor can sanity-check, never typed into.
  const computedCell = (name, value, title) => {
    const box = document.createElement('span');
    box.dataset.computed = name;
    box.title = title + ' (محسوب تلقائياً)';
    box.textContent = value === undefined || value === null ? '' : value;
    box.style.cssText = 'width:38px;padding:5px 2px;text-align:center;border:1px dashed #c9c9d4;border-radius:6px;background:#f3f3f7;color:#555;font:inherit;flex:none';
    line.append(box);
  };
  const c = row && row.clubId ? window.QNA.computeStandingsRow(row) : {};
  computedCell('drawn', c.drawn, 'تعادل');
  computedCell('goalDiff', c.goalDiff, 'الفرق');
  computedCell('points', c.points, 'النقاط');

  const arrows = document.createElement('span');
  arrows.style.cssText = 'display:flex;flex-direction:column;gap:1px;flex:none';
  for (const [label, dir] of [['▲', -1], ['▼', 1]]) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.title = dir < 0 ? 'أعلى' : 'أسفل';
    btn.style.cssText = 'width:20px;height:15px;line-height:1;padding:0;border:1px solid #8A1538;border-radius:4px;background:#fff;color:#8A1538;cursor:pointer;font-size:9px';
    btn.addEventListener('click', () => onMove(index, dir));
    arrows.append(btn);
  }
  line.append(arrows);

  if (c.invalid) {
    line.style.background = '#ffecec';
    line.title = 'فاز + خسر أكبر من عدد المباريات';
  }
  return line;
};
