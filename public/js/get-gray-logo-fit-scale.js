function getGrayLogoFitScale(imageWidth, canvasWidth) {
  if (!imageWidth || !canvasWidth) return 1;
  return canvasWidth / imageWidth;
}
