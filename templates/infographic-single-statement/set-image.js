// Shows or clears the speaker portrait and swaps the grey placeholder figure with it.
// A set photo is treated as a background-removed cut-out: 'has-photo' hides the grey
// figure so the portrait stands on the collar with no frame of any kind.
export function setImage(src) {
  const img = document.getElementById('speakerImage');
  const placeholder = document.getElementById('avatarPlaceholder');
  const figure = document.getElementById('avatarFigure');
  const hasImage = typeof src === 'string' && src.trim() !== '';
  if (img) {
    img.style.display = hasImage ? 'block' : 'none';
    if (hasImage) img.src = src;
    else img.removeAttribute('src');
  }
  if (placeholder) placeholder.style.display = hasImage ? 'none' : 'block';
  if (figure) figure.classList.toggle('has-photo', hasImage);
}
