function applyLogoVariantAvailability(meta, logoMode) {
  // Hidden in logo mode: an entity/gov logo post always uses the standard QNA
  // logo (the render already forces 'anabi' under logoMode), so the colour
  // toggle has no effect there.
  const available = Boolean(meta && meta.variant === 'newTemplates51') && !logoMode;
  for (const element of document.querySelectorAll('[data-template-control="logo-variant"]')) {
    element.hidden = !available;
  }
  // Per-section options: the gray 51 template offers أبيض + رمادي (no عنابي);
  // colored 51 templates keep أبيض + عنابي (no رمادي).
  const isGraySection = typeof getCurrent51Section === 'function' && getCurrent51Section() === 'gray';
  const anabiButton = document.querySelector('[data-logo-variant="anabi"]');
  const grayButton = document.querySelector('[data-logo-variant="gray"]');
  if (anabiButton) anabiButton.hidden = isGraySection;
  if (grayButton) grayButton.hidden = !isGraySection;
}
