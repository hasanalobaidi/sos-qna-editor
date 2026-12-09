// Moves the editor's main «التاريخ» panel (−2 … +2 chips + date input) to an ISO date (YYYY-MM-DD).
// Within ±2 days of today (Qatar) the matching chip is used; otherwise the date is set as a picked date.
function setMainDateFromIso(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso || '')) || typeof applyDateState !== 'function') return;
  const today = ymd(dateFromOffset(0));
  const diff = Math.round((Date.parse(iso + 'T12:00:00Z') - Date.parse(today + 'T12:00:00Z')) / 86400000);
  if (Math.abs(diff) <= 2) {
    state.dateOffset = diff;
    state.pickedDate = null;
  } else {
    state.dateOffset = 0;
    state.pickedDate = iso;
  }
  document.querySelectorAll('.date-quick .chip').forEach(chip => {
    chip.classList.toggle('is-active', !state.pickedDate && Number(chip.dataset.offset) === state.dateOffset);
  });
  applyDateState();
}
window.setMainDateFromIso = setMainDateFromIso;
