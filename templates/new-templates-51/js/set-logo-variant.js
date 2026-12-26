window.QNA.setLogoVariant = function setLogoVariant(variant) {
  const canvas = document.getElementById('canvas');
  // 'gray' (رمادي, 80% black logo) is offered on the gray section only; 'white' is shared;
  // anything else falls back to the default anabi image (no class).
  canvas.classList.toggle('logo-gray', variant === 'gray');
  canvas.classList.toggle('logo-white', variant === 'white');
};
