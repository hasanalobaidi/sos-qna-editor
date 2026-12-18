// A date chosen in the main «التاريخ» panel while «مواقيت الصلاة» is open becomes the prayer-times date
// (times cleared and re-imported for that day). Tomorrow keeps the automatic «غدًا» mode.
function applyMainDateToPrayer() {
  if (window.state?.template !== 'infographic-prayer-times' || typeof window.changePrayerSyncDate !== 'function') return;
  const iso = state.pickedDate || ymd(dateFromOffset(state.dateOffset));
  if (window.getPrayerSelectedDate(window.infographicValues || {}) === iso) return;
  const isTomorrow = iso === window.getPrayerSelectedDate({});
  window.changePrayerSyncDate({ currentTarget: { dataset: isTomorrow ? { tomorrow: '1' } : {}, value: iso } });
}
window.applyMainDateToPrayer = applyMainDateToPrayer;
