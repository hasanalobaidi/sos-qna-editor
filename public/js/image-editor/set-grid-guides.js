// Draws a measurement grid over the canvas at a chosen spacing.
//
// Rendered as a repeating CSS gradient rather than DOM elements: a 5px grid on an
// 800×600 workspace is 280 lines, and as elements they would slow every drag and
// every re-render. A gradient costs one background and is composited by the GPU.
//
// Spacing 0 means off. Like the centre guides this is a DOM-only editing aid — the
// export redraws layers onto a fresh canvas, so a grid can never reach the output.
//
// Every 5th line is drawn stronger so the grid stays readable at tight spacings:
// at 5px an even grid reads as flat grey, and counting squares becomes impossible.
const MINOR = 'rgba(122, 31, 61, 0.18)';
const MAJOR = 'rgba(122, 31, 61, 0.38)';

export function setGridGuides(spacing) {
  const grid = document.getElementById('gridGuides');
  if (!grid) return 0;

  const step = Math.max(0, parseInt(spacing, 10) || 0);
  if (!step) {
    grid.style.backgroundImage = '';
    grid.classList.remove('is-visible');
    return 0;
  }

  const major = step * 5;
  grid.style.backgroundImage = [
    `repeating-linear-gradient(to right, ${MAJOR} 0 1px, transparent 1px ${major}px)`,
    `repeating-linear-gradient(to bottom, ${MAJOR} 0 1px, transparent 1px ${major}px)`,
    `repeating-linear-gradient(to right, ${MINOR} 0 1px, transparent 1px ${step}px)`,
    `repeating-linear-gradient(to bottom, ${MINOR} 0 1px, transparent 1px ${step}px)`
  ].join(', ');
  grid.classList.add('is-visible');
  return step;
}
