window.QNA = window.QNA || {};

// Manual reorder. The official order already applies head-to-head, which the printed columns cannot
// express - round 4 had العربي/الدحيل and الوكرة/قطر level on every visible number yet correctly at
// 4/5 and 10/11. So a sync gives the right order, and this is the override for when it does not.
window.QNA.moveStandingsRow = function moveStandingsRow(rows, index, direction) {
  const target = index + direction;
  if (index < 0 || index >= rows.length || target < 0 || target >= rows.length) return rows;
  const next = rows.slice();
  [next[index], next[target]] = [next[target], next[index]];
  return next;
};
