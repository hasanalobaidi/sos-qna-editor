import { trimAndRemoveWhiteLogo } from './trim-and-remove-white-logo.js';

// Removes white background, trims uneven white margins, and centers logo with equal padding.
export function processUnLogoImage(imageSource, targetWidth = 880, targetHeight = 410) {
  if (!imageSource) return null;
  return trimAndRemoveWhiteLogo(imageSource, targetWidth, targetHeight);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.processUnLogoImage = processUnLogoImage;
}
