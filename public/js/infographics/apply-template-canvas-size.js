window.QNA = window.QNA || {};

// editor.css hardcodes the preview at 1080x1350 - the post aspect. A square template (the match
// cards are 1080x1080) would be letterboxed inside it. This sizes the preview from the template's
// OWN meta.canvas instead.
//
// .preview-outer-container is scaled 0.5 and pulled back up with a negative margin-bottom equal to
// half its height, so that margin has to track the height or the page below it jumps.
//
// Passing null restores the 1080x1350 default, and only what this function set is ever cleared.
const DEFAULT_WIDTH = 1080;
const DEFAULT_HEIGHT = 1350;
const PREVIEW_SCALE = 0.5;

window.QNA.applyTemplateCanvasSize = function applyTemplateCanvasSize(meta) {
  const canvas = (meta && meta.canvas) || null;
  const width = canvas && canvas.width ? canvas.width : DEFAULT_WIDTH;
  const height = canvas && canvas.height ? canvas.height : DEFAULT_HEIGHT;

  const outer = document.querySelector('.preview-outer-container');
  const wrap = document.querySelector('.preview-frame-wrap');
  const frame = document.getElementById('previewFrame');

  for (const el of [outer, wrap, frame]) {
    if (!el) continue;
    el.style.width = width + 'px';
    el.style.height = height + 'px';
    el.dataset.canvasSized = '1';
  }
  if (outer) outer.style.marginBottom = -(height * PREVIEW_SCALE) + 'px';
};
