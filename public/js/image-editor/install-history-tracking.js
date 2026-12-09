import { pushHistorySnapshot } from './push-history-snapshot.js';

// Watches the workspace and records an undo point whenever the canvas settles.
//
// OBSERVED rather than wired into each action on purpose. Roughly thirty modules mutate
// layers — add, delete, duplicate, drag, every slider and colour picker, the align tools,
// the icon recolour, the white remover. Calling a recorder from each would mean editing
// all of them, and the one that got missed would be an action you silently cannot undo.
// Watching the result catches every one of them, including any added later.
//
// Three signals, because no single one covers everything:
//   • a MutationObserver on the canvas container — layers added, removed, or restyled
//     (a drag writes style.left, a slider writes a transform);
//   • pointerup anywhere — the end of a drag or resize, which is one action, not fifty;
//   • change/input on the sidebars — sliders, colour pickers, selects and checkboxes.
//
// Everything is funnelled through one debounce, so a slider dragged across its range is a
// single undo step rather than two hundred. pushHistorySnapshot() then compares a
// signature and keeps nothing at all if the canvas did not actually change.
export function installHistoryTracking(delay = 350) {
  const container = document.getElementById('canvasContainer');
  if (!container) return;

  let timer = null;
  const commit = () => {
    clearTimeout(timer);
    timer = setTimeout(pushHistorySnapshot, delay);
  };

  new MutationObserver(commit).observe(container, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class', 'src']
  });

  // Capture phase: a handler on the element itself may stop propagation, and a missed
  // undo point is worse than an extra one that the signature check discards anyway.
  window.addEventListener('pointerup', commit, true);
  for (const sidebar of document.querySelectorAll('.sidebar-left, .sidebar-right')) {
    sidebar.addEventListener('input', commit, true);
    sidebar.addEventListener('change', commit, true);
  }

  // The empty canvas is the first present, so the very first action has something to
  // return to.
  pushHistorySnapshot();
}
