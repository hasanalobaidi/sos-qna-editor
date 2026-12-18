import { state } from './state.js';
import { setGridGuides } from './set-grid-guides.js';

// One control for both kinds of guide: the centre lines and the measurement grid.
//
// They were two separate toolbar controls costing 292px together, which is what
// forced the whole row to scroll. They are also mutually exclusive in practice —
// nobody measures against centre lines and a 5px grid at once — so a single select
// reads better and costs ~150px.
//
// The value is kept on state so it survives a canvas resize, which rebuilds the
// workspace and would otherwise silently drop the guides mid-measurement.
export function installGuidesControl() {
  const select = document.getElementById('guidesSelect');
  const centre = document.getElementById('centerGuides');
  if (!select) return;

  const apply = (value) => {
    const showCentre = value === 'center';
    if (centre) centre.classList.toggle('is-visible', showCentre);
    // Anything numeric is a grid spacing; 'center' and 'none' both mean no grid.
    const step = /^\d+$/.test(value) ? Number(value) : 0;
    state.gridStep = setGridGuides(step);
    state.guidesMode = value;
    select.value = value;
  };

  select.addEventListener('change', () => apply(select.value));

  // Centre lines on by default, matching how the studio has always opened.
  apply(state.guidesMode || 'center');
}
