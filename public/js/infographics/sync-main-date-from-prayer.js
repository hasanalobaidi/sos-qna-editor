// «مواقيت الصلاة»: keeps the main «التاريخ» panel on the same day as the prayer-times date.
// The main date chosen before opening the prayer template is remembered and restored on leaving it.
function syncMainDateFromPrayer() {
  if (window.state?.template !== 'infographic-prayer-times' || typeof window.getPrayerSelectedDate !== 'function') return;
  if (!window.mainDateBeforePrayer) {
    window.mainDateBeforePrayer = { dateOffset: state.dateOffset, pickedDate: state.pickedDate };
  }
  const iso = window.getPrayerSelectedDate(window.infographicValues || {});
  const current = state.pickedDate || ymd(dateFromOffset(state.dateOffset));
  if (current !== iso || document.getElementById('dateInput')?.value !== iso) window.setMainDateFromIso(iso);
}
window.syncMainDateFromPrayer = syncMainDateFromPrayer;
