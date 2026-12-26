// QND «قوالب الموقع» website templates (v3.14.160, Hasan 2026-12-11) are 1200x900 and photo only, but editor.css fixes the post
// preview at 1080x1350. While one of them is in the preview frame, this sizes the preview box (outer container,
// wrap, iframe) to 1200x900; when another template loads, it gives back 1080x1350 — only what it set itself.
// Post-side copy of the idea in infographics/apply-template-canvas-size.js (Post code never calls Infographics code).
// Runs on every change of the preview iframe's src / style (wired at the end of this file), so a reset made by other
// code while a website template is open is undone at once.
window.QNA = window.QNA || {};

window.QNA.syncWebsiteTemplateCanvasSize = function syncWebsiteTemplateCanvasSize() {
  const frame = document.getElementById('previewFrame');
  if (!frame) return;
  const outer = document.querySelector('.preview-outer-container');
  const wrap = document.querySelector('.preview-frame-wrap');
  const src = String(frame.getAttribute('src') || '');
  const isWebsite = /(?:^|[/=])(?:qnd2026-website-(?:news|amir)|website-(?:general|amir|amir-call|pm-call|flags))(?:[/?&.]|$)/.test(src);
  // Body class → public/css/qnd-website-template.css hides every text / date / logo / photo-slider control:
  // these templates are photo only (Hasan: «no text input or edit, no date, very simple»).
  const wasWebsite = !!(document.body && document.body.classList.contains('qnd-website-template'));
  if (document.body) document.body.classList.toggle('qnd-website-template', isWebsite);
  // v3.14.203: the zoom fits a 1200x900 post differently (get-website-preview-fit-scale.js): re-apply it on every switch.
  if (wasWebsite !== isWebsite && typeof window.applyPreviewZoom === 'function') window.applyPreviewZoom();
  // The two phone-call templates have a FIXED photo window: they keep the zoom and the two move sliders.
  if (document.body) document.body.classList.toggle('website-fixed-photo', /(?:^|[/=])website-(?:amir|pm)-call(?:[/?&.]|$)/.test(src));
  const label = document.querySelector('.preview-toolbar .preview-label');
  if (label && isWebsite && label.textContent.includes('1080 × 1350')) label.textContent = label.textContent.replace('1080 × 1350', '1200 × 900');
  if (!isWebsite && frame.dataset.qndWebsiteSized !== '1') return; // not ours: leave every other size (and label) alone
  // v3.14.167 (Carbon review): the label goes back only when leaving a size WE set — never another template's «1200 × 900».
  if (label && !isWebsite && label.textContent.includes('1200 × 900')) label.textContent = label.textContent.replace('1200 × 900', '1080 × 1350');
  if (isWebsite) {
    for (const el of [outer, wrap, frame]) {
      if (!el) continue;
      if (el.style.width !== '1200px') el.style.width = '1200px';
      if (el.style.height !== '900px') el.style.height = '900px';
    }
    frame.dataset.qndWebsiteSized = '1';
    return;
  }
  // Leaving: clear ONLY what still holds our values (Hydrogen review v3.14.161) — a size another template set meanwhile
  // (infographics 1080x1080 …) is kept, and editor.css's 1080x1350 comes back by itself.
  for (const el of [outer, wrap, frame]) {
    if (!el) continue;
    if (el.style.width === '1200px') el.style.width = '';
    if (el.style.height === '900px') el.style.height = '';
  }
  delete frame.dataset.qndWebsiteSized;
};

// Wiring (IIFE: no top-level const, safe in the fast-boot bundle). The preview frame exists in index.html before
// this script runs; the DOMContentLoaded path only covers a page where it does not yet.
(function () {
  if (typeof MutationObserver === 'undefined' || typeof document === 'undefined') return;
  const sync = window.QNA.syncWebsiteTemplateCanvasSize;
  const watch = new MutationObserver(sync);
  const attach = () => {
    const frame = document.getElementById('previewFrame');
    if (!frame) { console.warn('[QNA] website template size: #previewFrame missing'); return; }
    watch.observe(frame, { attributes: true, attributeFilter: ['src', 'style'] });
    // The size label is rewritten when the interface language changes: keep it right too.
    const toolbar = document.querySelector('.preview-toolbar');
    if (toolbar) watch.observe(toolbar, { childList: true, subtree: true, characterData: true });
    sync();
  };
  if (document.getElementById('previewFrame')) attach();
  else document.addEventListener('DOMContentLoaded', attach);
})();
