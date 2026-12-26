window.QNA = window.QNA || {};

// One editable row for Gulf Cup 27 Standings: rank, team dropdown, five inputs, three computed cells, and move arrows.
window.QNA.buildGulfStandingsPanelRow = function buildGulfStandingsPanelRow(groupNum, index, row, teamsList, onChange, onMove) {
  const line = document.createElement('div');
  line.setAttribute('data-group', String(groupNum));
  line.setAttribute('data-row-index', String(index));
  line.style.cssText = 'display:flex;align-items:center;gap:3px;margin-bottom:4px;padding:3px;border-radius:6px;background:' + (index % 2 ? '#f7f7f9' : '#fff');

  const rank = document.createElement('span');
  rank.textContent = index + 1;
  rank.style.cssText = 'width:18px;text-align:center;font-weight:bold;color:#8A1538;flex:none;font-size:12px';
  line.append(rank);

  const teamSelect = document.createElement('select');
  teamSelect.dataset.cell = 'team';
  teamSelect.style.cssText = 'flex:1 1 85px;min-width:75px;padding:4px 2px;border:1px solid #8A1538;border-radius:5px;background:#fff;font-size:12px;font-family:inherit';
  
  const selectedCode = (row && (row.id || row.code || row.nameAr || row.name)) || '';
  for (const t of teamsList) {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = t.nameAr;
    if (selectedCode === t.id || selectedCode === t.nameAr) opt.selected = true;
    teamSelect.appendChild(opt);
  }
  teamSelect.addEventListener('change', onChange);
  line.append(teamSelect);

  const numberCell = (name, value, title) => {
    const input = document.createElement('input');
    input.type = 'number';
    input.min = '0';
    input.dataset.cell = name;
    input.title = title;
    input.value = (value !== undefined && value !== null) ? value : '0';
    input.style.cssText = 'width:36px;padding:4px 1px;text-align:center;border:1px solid #b8dabc;border-radius:5px;background:#f2fff4;font-size:12px;font-family:inherit';
    input.addEventListener('input', onChange);
    line.append(input);
    return input;
  };

  numberCell('played', row && row.played, 'لعب');
  numberCell('won', row && row.won, 'فاز');
  numberCell('lost', row && row.lost, 'خسر');
  numberCell('forGoals', row && (row.forGoals ?? row.for), 'له');
  numberCell('against', row && row.against, 'عليه');

  // Computed cells
  const computedCell = (name, value, title) => {
    const box = document.createElement('span');
    box.dataset.computed = name;
    box.title = title + ' (محسوب)';
    box.textContent = (value !== undefined && value !== null) ? value : '0';
    box.style.cssText = 'width:30px;padding:4px 1px;text-align:center;border:1px dashed #c9c9d4;border-radius:5px;background:#f3f3f7;color:#555;font-size:11px;font-family:inherit;flex:none';
    line.append(box);
  };

  const c = window.QNA.computeGulfStandingsRow(row || {});
  computedCell('drawn', c.drawn, 'تعادل');
  computedCell('goalDiff', c.goalDiff, 'الفرق');
  computedCell('points', c.points, 'النقاط');

  // Move Up / Down
  const arrows = document.createElement('span');
  arrows.style.cssText = 'display:flex;flex-direction:column;gap:1px;flex:none';
  for (const [label, dir] of [['▲', -1], ['▼', 1]]) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.title = dir < 0 ? 'أعلى' : 'أسفل';
    btn.disabled = (dir < 0 && index === 0) || (dir > 0 && index === 3);
    btn.style.cssText = 'border:1px solid #c9c9d4;background:#fff;border-radius:3px;font-size:8px;padding:1px 3px;cursor:pointer;line-height:1';
    btn.addEventListener('click', () => onMove(groupNum, index, dir));
    arrows.append(btn);
  }
  line.append(arrows);

  return line;
};
