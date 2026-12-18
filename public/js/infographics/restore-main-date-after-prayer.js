// Leaving «مواقيت الصلاة»: puts the main «التاريخ» panel back to what it was before (usually «اليوم»),
// so a post is not exported with the prayer-times date.
function restoreMainDateAfterPrayer(templateId) {
  const saved = window.mainDateBeforePrayer;
  if (!saved || templateId === 'infographic-prayer-times' || typeof applyDateState !== 'function') return;
  window.mainDateBeforePrayer = null;
  state.dateOffset = Number(saved.dateOffset) || 0;
  state.pickedDate = saved.pickedDate || null;
  document.querySelectorAll('.date-quick .chip').forEach(chip => {
    chip.classList.toggle('is-active', !state.pickedDate && Number(chip.dataset.offset) === state.dateOffset);
  });
  applyDateState();
}
window.restoreMainDateAfterPrayer = restoreMainDateAfterPrayer;
