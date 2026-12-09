// v3.14.85 — «موجز الأخبار» compact rows, used ONLY when the city-group rows (assignMojazGroupCells) do not fit above
// the ships on a heavy day (many boxes / long texts): the group rules add rows (an odd group's last box and a single
// main box get a centered row of their own). Compact = the boxes in list order fill Right then Left, row by row (RTL),
// so a free Left place is taken by the next box even from the next city group (QNA did the same on 27 Nov 2026:
// a Doha linked box beside the جنيف main box). «full row» boxes stay centered on their own row; an odd last box is
// centered. Same return shape as assignMojazGroupCells. Pure (Rule B1), one function per file (Rule A1).

function assignMojazCompactCells(entries) {
  var rows = [];
  var pending = null;
  (Array.isArray(entries) ? entries : []).forEach(function (e) {
    if (e.item && e.item.fullRow) {
      if (pending) rows.push({ cells: [{ entry: pending, col: 'C' }] });
      pending = null;
      rows.push({ cells: [{ entry: e, col: 'C' }] });
    } else if (!pending) {
      pending = e;
    } else {
      rows.push({ cells: [{ entry: pending, col: 'R' }, { entry: e, col: 'L' }] });
      pending = null;
    }
  });
  if (pending) rows.push({ cells: [{ entry: pending, col: 'C' }] });
  return rows;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.assignMojazCompactCells = assignMojazCompactCells;
}
if (typeof module !== 'undefined' && module.exports) module.exports = assignMojazCompactCells;
