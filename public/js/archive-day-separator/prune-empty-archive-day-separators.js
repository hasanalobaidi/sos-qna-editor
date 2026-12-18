'use strict';

function pruneEmptyArchiveDaySeparators(grid) {
  if (!grid || !grid.children) {
    console.warn('[QNA] pruneEmptyArchiveDaySeparators: grid element missing');
    return 0;
  }
  const children = Array.from(grid.children);
  let removed = 0;
  for (let i = 0; i < children.length; i += 1) {
    const el = children[i];
    if (!el || !el.classList || !el.classList.contains('qna-archive-day-separator')) continue;
    const next = el.nextElementSibling;
    if (!next || (next.classList && next.classList.contains('qna-archive-day-separator'))) {
      el.remove();
      removed += 1;
    }
  }
  return removed;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.pruneEmptyArchiveDaySeparators = pruneEmptyArchiveDaySeparators;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = pruneEmptyArchiveDaySeparators;
}
