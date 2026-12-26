window.QNA = window.QNA || {};

// Reads the current rows from Group 1 and Group 2 in the editor panel DOM and updates computed display cells.
window.QNA.readGulfStandingsPanel = function readGulfStandingsPanel(container) {
  const readGroup = (groupNum) => {
    const rows = [];
    const rowEls = container.querySelectorAll(`[data-group="${groupNum}"]`);
    rowEls.forEach((line) => {
      const teamSelect = line.querySelector('[data-cell="team"]');
      const getVal = name => {
        const inp = line.querySelector(`[data-cell="${name}"]`);
        return inp ? Number(inp.value) || 0 : 0;
      };

      const selectedOpt = teamSelect && teamSelect.selectedOptions ? teamSelect.selectedOptions[0] : null;
      const teamId = teamSelect ? teamSelect.value : '';
      const teamNameAr = selectedOpt ? selectedOpt.textContent : teamId;

      const raw = {
        id: teamId,
        nameAr: teamNameAr,
        played: getVal('played'),
        won: getVal('won'),
        lost: getVal('lost'),
        forGoals: getVal('forGoals'),
        against: getVal('against')
      };

      const computed = window.QNA.computeGulfStandingsRow(raw);
      raw.drawn = computed.drawn;
      raw.goalDiff = computed.goalDiff;
      raw.points = computed.points;

      // Update computed display in panel DOM
      const drawnBox = line.querySelector('[data-computed="drawn"]');
      if (drawnBox) drawnBox.textContent = String(computed.drawn);
      const diffBox = line.querySelector('[data-computed="goalDiff"]');
      if (diffBox) diffBox.textContent = String(computed.goalDiff);
      const ptsBox = line.querySelector('[data-computed="points"]');
      if (ptsBox) ptsBox.textContent = String(computed.points);

      rows.push(raw);
    });
    return rows;
  };

  return {
    group1: readGroup(1),
    group2: readGroup(2)
  };
};
