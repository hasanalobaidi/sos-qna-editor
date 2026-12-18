// v3.11.18 — Hasan (2026-10-18): "allow each part to be blank, add blank choice, can be used while
// editing, then the user will choose another part; no export with any blank part".
// The «⬜ فارغ» tile of a part chooser window: an empty dashed frame + its name. Marked active when
// the area has no part. onPick runs on click.
function createInfographicBuilderBlankTile(isActive, onPick) {
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'infographic-builder-chooser__tile infographic-builder-blank-tile' + (isActive ? ' is-active' : '');
  tile.dataset.blank = '1'; // not data-layout: «[data-layout]» lists the real designs
  const frame = document.createElement('span');
  frame.className = 'infographic-builder-blank-tile__frame';
  frame.textContent = 'بدون تصميم مؤقتاً';
  const label = document.createElement('span');
  label.textContent = '⬜ فارغ';
  tile.append(frame, label);
  tile.title = 'يُترك هذا الجزء فارغاً أثناء التحرير — لا يُصدَّر الإنفوجرافيك قبل اختيار تصميم له.';
  tile.addEventListener('click', () => { if (typeof onPick === 'function') onPick(); });
  return tile;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createInfographicBuilderBlankTile = createInfographicBuilderBlankTile;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createInfographicBuilderBlankTile;
