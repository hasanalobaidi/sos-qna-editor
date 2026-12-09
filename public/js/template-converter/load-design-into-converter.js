import { state } from '../image-editor/state.js';

// Loads one archived design and puts it into the Design Studio `state` the shared modules read.
//
// No DOM is built. The compositor and every draw-*-to-canvas module work from layer FIELDS
// alone — proven by rendering this design's export with no workspace on screen — so the
// converter can flatten a background and read geometry without embedding the whole studio.
//
// `state.layers` is re-pointed at the page's own array, exactly as switchToPage() does, and
// never replaced with a copy: ~30 shared modules hold that reference.
//
// The workspace size travels WITH the design and must be restored, not assumed. The compositor
// scales by canvas.width / workspaceWidth, so a design drawn at 480 wide and rendered against
// the default 800 would come out at 60% of its intended size — silently.
export async function loadDesignIntoConverter(filename) {
  const res = await fetch(`/api/template-converter/design?name=${encodeURIComponent(filename)}`,
                          { credentials: 'same-origin' });
  const raw = await res.text();
  let design;
  try { design = JSON.parse(raw); } catch { throw new Error(raw || 'Design could not be read.'); }
  if (!res.ok) throw new Error(design.error || `Could not load the design (${res.status})`);

  const pages = Array.isArray(design.pages) && design.pages.length
    ? design.pages
    : [{ layers: design.layers || [] }];

  pages.forEach((page, i) => {
    if (!page.id) page.id = `page-${i + 1}`;
    if (!Array.isArray(page.layers)) page.layers = [];
  });

  state.workspaceWidth = design.workspaceWidth || 800;
  state.workspaceHeight = design.workspaceHeight || 600;
  state.exportWidth = design.exportWidth || 1080;
  state.exportHeight = design.exportHeight || 1350;
  state.pages = pages;
  state.currentPageId = pages[0].id;
  state.layers = pages[0].layers;
  state.selectedLayerId = null;

  design.pages = pages;
  design.filename = design.filename || filename;
  return design;
}
