window.QNA.setPhotoFrame = function(heightPx, scalePercent, gapPx) {
  const wrap = document.getElementById('photoWrap');
  if (!wrap) return;

  // 100% is the minimum: object-fit: cover already fills the window with no white gaps,
  // so there is nothing below 100 to show. Above 100 the image is zoomed further in.
  const scale = Math.max(1, Math.min(2, (parseFloat(scalePercent) || 100) / 100));

  // Locked to the window baked into the background
  wrap.style.setProperty('--photo-width', '365px');
  wrap.style.setProperty('--photo-height', '435px');
  wrap.style.setProperty('--photo-left', '51px');
  wrap.style.setProperty('--photo-top', '205px');

  wrap.style.setProperty('--image-scale', scale);
  // No shift maths here any more: cover + object-position handles cropping and panning.
};
