window.applyAmirSecondaryImageFit = function applyAmirSecondaryImageFit(photo, wrap) {
  if (!window.isSecondary || !photo || !wrap) return false;

  wrap.style.setProperty('--image-y', '50%');
  photo.style.setProperty('--image-y', '50%');
  photo.style.objectFit = 'contain';
  photo.style.objectPosition = '50% 50%';
  photo.style.transform = 'none';
  return true;
};
