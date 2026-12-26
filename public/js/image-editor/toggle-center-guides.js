// Show/hide the center guidelines overlay in the image-editor work area. The
// guides are a DOM-only editing aid (the export redraws layers, so they never
// appear in the output).
export function toggleCenterGuides() {
  const guides = document.getElementById('centerGuides');
  const btn = document.getElementById('btnToggleGuides');
  if (!guides) return;
  const visible = guides.classList.toggle('is-visible');
  if (btn) btn.classList.toggle('is-active', visible);
}
