export function setImage2(src) {
  const img = document.getElementById('speakerImage2');
  const placeholder = document.getElementById('avatarPlaceholder2');
  if (!img) return;

  // A set photo is treated as a background-removed cut-out: 'has-photo' hides the
  // grey person figure so the portrait stands on the collar with no frame at all.
  const figure = img.closest('.avatar-figure');

  if (src && typeof src === 'string' && src.trim() !== '') {
    img.src = src;
    img.style.display = 'block';
    if (figure) figure.classList.add('has-photo');
    if (placeholder) placeholder.style.display = 'none';
  } else {
    img.removeAttribute('src');
    img.style.display = 'none';
    if (figure) figure.classList.remove('has-photo');
    if (placeholder) placeholder.style.display = 'block';
  }
}
