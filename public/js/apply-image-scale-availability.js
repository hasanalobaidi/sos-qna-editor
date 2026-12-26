function applyImageScaleAvailability(meta) {
  const image = meta && meta.fields ? meta.fields.image : null;
  const scaleAvailable = (!image || image.scaleAdjustable !== false) && (!window.state || !window.state.logoMode);
  for (const element of document.querySelectorAll('[data-template-control="image-scale"]')) {
    element.hidden = !scaleAvailable;
  }
}
