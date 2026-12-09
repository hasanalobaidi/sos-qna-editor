// Switches the portrait window between the two fits:
//   'cover'   — default; the image fills the 365x435 frame by height, sides cropped
//   'contain' — إظهار الصورة كاملة; the whole image fits inside the frame, nothing cropped
window.QNA.setImageFit = function(mode) {
  const wrap = document.getElementById('photoWrap');
  if (!wrap) return;
  wrap.classList.toggle('fit-contain', String(mode) === 'contain');
};
