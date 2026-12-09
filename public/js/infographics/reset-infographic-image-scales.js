// Puts every «حجم الصورة» slider in the right panel back to 100%.
//
// resetInfographicFields blanks '<key>Scale' along with every other value, and a
// blank reads as 100 in the template (get-infographic-image-scale.js), so the
// PREVIEW already returns to full size on its own. Without this the panel would
// still show the old percentage next to a portrait that is no longer scaled.
function resetInfographicImageScales() {
  for (const slider of document.querySelectorAll('.infographic-image-scale-row input[type="range"]')) {
    slider.value = '100';
    const readout = document.getElementById('info_image_scale_value_' + slider.dataset.field);
    if (readout) readout.textContent = '100%';
  }
}
window.resetInfographicImageScales = resetInfographicImageScales;
window.QNA ||= {};
window.QNA.resetInfographicImageScales = resetInfographicImageScales;
