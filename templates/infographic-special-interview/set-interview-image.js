// Shows or clears the speaker portrait, and swaps the grey placeholder figure with it.
// The placeholder marks the photo area while the slot is empty, exactly as the
// statement templates do; a chosen photo replaces it with no frame of its own.
export function setInterviewImage(src) {
  const image = document.getElementById('speakerImage');
  const placeholder = document.getElementById('portraitPlaceholder');
  const hasImage = typeof src === 'string' && src.trim() !== '';
  if (image) {
    image.style.display = hasImage ? '' : 'none';
    if (hasImage) image.src = src;
    else image.removeAttribute('src');
  }
  if (placeholder) placeholder.style.display = hasImage ? 'none' : '';
  document.getElementById('portrait')?.classList.toggle('custom', hasImage);
}
