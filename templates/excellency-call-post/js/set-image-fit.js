// Switches the portrait window between the two fits:
//   'cover'   — default; fills the 366x435 window by height, sides cropped
//   'contain' — إظهار الصورة كاملة; the whole image fits inside, nothing cropped
window.QNA.setImageFit = function(mode) {
  const wrap = document.getElementById('photoWrap');
  if (!wrap) return;
  wrap.classList.toggle('fit-contain', String(mode) === 'contain');
};
