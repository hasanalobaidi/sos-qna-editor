// Puts every «موضع الصورة» slider in the right panel back to 0.
// resetInfographicFields blanks '<key>OffsetY' with everything else and a blank
// reads as 0 in the template, so the PREVIEW already returns to its default
// position; without this the panel would still show the old offset.
function resetInfographicImageOffsets() {
  for (const slider of document.querySelectorAll('.infographic-image-offset-row input[type="range"]')) {
    slider.value = '0';
    const readout = document.getElementById('info_image_offset_value_' + slider.dataset.field);
    if (readout) readout.textContent = '0px';
  }
}
window.resetInfographicImageOffsets = resetInfographicImageOffsets;
window.QNA ||= {};
window.QNA.resetInfographicImageOffsets = resetInfographicImageOffsets;
