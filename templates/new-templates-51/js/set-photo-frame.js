window.QNA.setPhotoFrame = function setPhotoFrame(heightPx, scalePercent, gapPx) {
  const wrap = document.getElementById('photoWrap');
  const headline = document.getElementById('headline');
  let height = parseInt(heightPx, 10);
  if (isNaN(height) || height <= 0) return;
  if (height > 1350) height = 1350;
  wrap.style.setProperty('--photo-height', height + 'px');
  const headlineTop = height;
  headline.style.setProperty('--headline-top', headlineTop + 'px');
  document.getElementById('t2Background').style.setProperty('--t2-top', (headlineTop - 66.709) + 'px');
  window.QNA.applyHeadlineBoxLayout();
};
