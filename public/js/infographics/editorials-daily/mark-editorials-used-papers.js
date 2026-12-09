// v3.14.85 — «افتتاحيات الصحف» one logo per newspaper, in each box's newspaper menu (Hasan, 28 Nov 2026):
//   - every newspaper stays selectable while editing («we can allow 2 same logos in the editing stage» — swapping two
//     logos is easier than moving whole boxes); a newspaper used by another box shows a short hint «(في 2)»;
//   - adds «⬜ بدون شعار (مؤقتاً)» (paperId 'none'): the box keeps its place with no logo until another one is chosen;
//   - a box that shares its newspaper with another one gets a red frame + a warning line under the menu
//     (save / export are blocked by install-editorials-unique-paper-export-gate.js until it is fixed);
//   - the menu never widens with the hint text, so the logo thumbnail beside it is never pushed out of the card.
// selectEl: the box's <select>; items: all boxes; idx: this box (0-based); catalog: getEditorialsNewspapersCatalog().
// UI wiring for this one menu, one function per file (Rule A1).

function markEditorialsUsedPapers(selectEl, items, idx, catalog) {
  if (!selectEl) return;
  var list = Array.isArray(items) ? items : [];
  var labels = {};
  (catalog || []).forEach(function (c) { labels[c.id] = c.labelAr; });

  if (!Array.prototype.some.call(selectEl.options, function (o) { return o.value === 'none'; })) {
    var noneOpt = document.createElement('option');
    noneOpt.value = 'none';
    noneOpt.textContent = '⬜ بدون شعار (مؤقتاً)';
    var customOpt = Array.prototype.filter.call(selectEl.options, function (o) { return o.value === 'custom'; })[0];
    selectEl.insertBefore(noneOpt, customOpt || null);
    if (list[idx] && list[idx].paperId === 'none') selectEl.value = 'none';
  }
  selectEl.style.minWidth = '0';
  selectEl.style.width = '0';
  selectEl.style.maxWidth = '100%';
  selectEl.style.textOverflow = 'ellipsis';

  Array.prototype.forEach.call(selectEl.options, function (opt) {
    opt.disabled = false;
    if (opt.value === 'custom' || opt.value === 'none') return;
    var usedBy = [];
    list.forEach(function (it, j) { if (j !== idx && it && (it.paperId || 'sharq') === opt.value) usedBy.push(j + 1); });
    var base = '🗞️ ' + (labels[opt.value] || opt.value);
    opt.textContent = usedBy.length ? base + ' (في ' + usedBy.join('، ') + ')' : base;
  });

  var find = (typeof window !== 'undefined' && window.QNA && window.QNA.findEditorialsDuplicatePapers) || null;
  var dups = typeof find === 'function' ? find(list) : [];
  var clashWith = [];
  dups.forEach(function (d) { if (d.boxes.indexOf(idx + 1) !== -1) clashWith = d.boxes.filter(function (n) { return n !== idx + 1; }); });
  var clash = clashWith.length > 0;
  selectEl.style.borderColor = clash ? '#c0392b' : '#d4cbd0';
  selectEl.style.boxShadow = clash ? '0 0 0 2px rgba(192,57,43,0.18)' : '';
  selectEl.title = clash ? 'نفس الصحيفة في الصندوق ' + clashWith.join('، ') + ' — غيّر إحداهما قبل الحفظ / التصدير' : '';
  // The panel marks the menu before it is placed in the box card: place the warning line once it is.
  if (clash && !(selectEl.parentNode && selectEl.parentNode.parentNode) && !selectEl.__dupNoteRetry) {
    selectEl.__dupNoteRetry = true;
    setTimeout(function () { markEditorialsUsedPapers(selectEl, items, idx, catalog); }, 0);
    return;
  }
  var row = selectEl.parentNode;
  var note = row && row.nextSibling && row.nextSibling.classList && row.nextSibling.classList.contains('editorials-paper-dup-note') ? row.nextSibling : null;
  if (clash && !note && row && row.parentNode) {
    note = document.createElement('div');
    note.className = 'editorials-paper-dup-note';
    note.style.cssText = 'color:#c0392b;font-size:11.5px;font-weight:700;margin:-3px 0 6px';
    row.parentNode.insertBefore(note, row.nextSibling);
  }
  if (note) {
    note.textContent = clash ? '⚠️ نفس الصحيفة في الصندوق ' + clashWith.join('، ') + ' — مسموح أثناء التعديل، لكن الحفظ والتصدير متوقفان حتى تختلف الشعارات.' : '';
    note.style.display = clash ? 'block' : 'none';
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.markEditorialsUsedPapers = markEditorialsUsedPapers;
}
if (typeof module !== 'undefined' && module.exports) module.exports = markEditorialsUsedPapers;
