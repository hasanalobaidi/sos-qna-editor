// v3.11.48 — <key>Hidden hides a lower-photo group (group-builder-photo-objects.js: the photo box + its frame line)
// — canvas 🗑 / Delete, «↺ إظهارها» brings it back. Position / size come from applyInfographicTextBoxLayout.
export function applyBuilderPhotoBoxes(values = {}) {
  for (const group of document.querySelectorAll('#builderPhotos .builder-photo-group[data-photo-group]')) {
    const v = values[group.dataset.photoGroup + 'Hidden'];
    group.classList.toggle('is-hidden', v === true || v === '1');
  }
}
