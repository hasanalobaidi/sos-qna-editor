window.QNA = window.QNA || {};

// Reads the panel back into the rows array the template draws. Computed columns are recalculated
// here rather than read from the DOM, so what is printed always follows from the five inputs.
window.QNA.readStandingsPanel = function readStandingsPanel(container) {
  const rows = [];
  for (const line of container.querySelectorAll('[data-standings-row]')) {
    const get = name => line.querySelector('[data-cell="' + name + '"]');
    const clubSelect = get('club');
    const clubId = clubSelect ? clubSelect.value : '';
    const raw = {
      clubId,
      nameAr: clubSelect && clubSelect.selectedOptions[0] ? clubSelect.selectedOptions[0].textContent : '',
      played: get('played') ? get('played').value : '',
      won: get('won') ? get('won').value : '',
      lost: get('lost') ? get('lost').value : '',
      forGoals: get('forGoals') ? get('forGoals').value : '',
      against: get('against') ? get('against').value : ''
    };
    rows.push(clubId ? window.QNA.computeStandingsRow(raw) : { clubId: '' });
  }
  return rows;
};
