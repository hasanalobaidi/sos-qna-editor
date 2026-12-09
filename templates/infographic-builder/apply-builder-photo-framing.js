// Preserve the original: fit its full bounds, then apply the user's scale and shifts inside the frame.
export function applyBuilderPhotoFraming(values = {}) {
  for (const slot of document.querySelectorAll('#builderPhotos .builder-photo[data-key]')) {
    const photo = slot.querySelector('img');
    if (!photo) { console.warn('[QNA] regular image element missing', slot.dataset.key); continue; }
    const key = slot.dataset.key;
    const scale = Number(values[key + 'Scale']) || 100;
    const x = Number(values[key + 'OffsetX']) || 0;
    const y = Number(values[key + 'OffsetY']) || 0;
    photo.style.objectFit = 'contain';
    photo.style.transformOrigin = 'center center';
    photo.style.transform = `translate(${x}px, ${y}px) scale(${scale / 100})`;
  }
}
