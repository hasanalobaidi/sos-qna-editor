// v3.14.85 — «موجز الأخبار» city groups (Hasan, 28 Nov 2026: «the boxes with city name are the main ones, each box
// without city name should be below or beside the city name box … some boxes to be centered»), with the rules read
// from QNA's own published موجز on X since the new design (1–28 Nov 2026, 18 posts):
//   - a box WITH a city starts a group; the boxes after it WITHOUT a city belong to it (a first box without a city
//     starts a group of its own); the list order is never changed;
//   - a group fills Right then Left, row by row (beside, then below its main box);
//   - a group with an odd number of boxes ends with its last box CENTERED on its own row;
//   - two groups of ONE box each (two single main boxes) share a row side by side; a single box left over is centered;
//   - «full row» (fullRow) boxes are always centered on their own row.
// Any number of boxes, of lines per box, of main and linked boxes. Returns rows [{ cells: [{ entry, col: 'R'|'L'|'C' }],
// startsGroup }] where entry is the caller's object (needs .hasCity and .item). Pure (Rule B1), one function (A1).

function assignMojazGroupCells(entries) {
  var list = Array.isArray(entries) ? entries : [];
  var groups = [];
  list.forEach(function (e) {
    if (!groups.length || e.hasCity) groups.push([e]);
    else groups[groups.length - 1].push(e);
  });

  var rows = [];
  var pending = null; // a single-box group waiting for a partner
  var flushPending = function () {
    if (pending) rows.push({ cells: [{ entry: pending, col: 'C' }], startsGroup: true });
    pending = null;
  };

  groups.forEach(function (group) {
    var normal = group.filter(function (e) { return !(e.item && e.item.fullRow); });
    if (group.length === 1 && normal.length === 1) {
      if (pending) {
        rows.push({ cells: [{ entry: pending, col: 'R' }, { entry: group[0], col: 'L' }], startsGroup: true });
        pending = null;
      } else {
        pending = group[0];
      }
      return;
    }
    flushPending();
    var first = true;
    var run = [];
    var flushRun = function () {
      for (var i = 0; i < run.length; i += 2) {
        if (i + 1 < run.length) {
          rows.push({ cells: [{ entry: run[i], col: 'R' }, { entry: run[i + 1], col: 'L' }], startsGroup: first });
        } else {
          rows.push({ cells: [{ entry: run[i], col: 'C' }], startsGroup: first });
        }
        first = false;
      }
      run = [];
    };
    group.forEach(function (e) {
      if (e.item && e.item.fullRow) {
        flushRun();
        rows.push({ cells: [{ entry: e, col: 'C' }], startsGroup: first });
        first = false;
      } else {
        run.push(e);
      }
    });
    flushRun();
  });
  flushPending();
  return rows;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.assignMojazGroupCells = assignMojazGroupCells;
}
if (typeof module !== 'undefined' && module.exports) module.exports = assignMojazGroupCells;
