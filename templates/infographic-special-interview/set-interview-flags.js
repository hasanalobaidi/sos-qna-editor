// Shows or clears the second image (الصورة الثانية).
// The slot starts EMPTY: nothing is drawn until an image is chosen, so the frame
// leaves no mark on the post. 'custom' switches the frame from the old windowed
// sample crop to a plain contained fit.
export function setInterviewFlags(src) {
  const frame = document.querySelector('.flags');
  if (!frame) return;
  const image = frame.querySelector('img');
  const hasImage = typeof src === 'string' && src.trim() !== '';
  frame.classList.toggle('custom', hasImage);
  if (!image) return;
  image.style.display = hasImage ? '' : 'none';
  if (hasImage) image.src = src;
  else image.removeAttribute('src');
}
