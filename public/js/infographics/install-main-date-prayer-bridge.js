// Wires the main «التاريخ» chips and date input to «مواقيت الصلاة». Runs after editor.js's own
// listeners, so the main date state is already updated when the prayer date follows it.
function installMainDatePrayerBridge() {
  if (window.mainDatePrayerBridgeInstalled) return;
  window.mainDatePrayerBridgeInstalled = true;
  document.querySelectorAll('.date-quick .chip').forEach(chip => chip.addEventListener('click', window.applyMainDateToPrayer));
  document.getElementById('dateInput')?.addEventListener('change', window.applyMainDateToPrayer);
}
window.installMainDatePrayerBridge = installMainDatePrayerBridge;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installMainDatePrayerBridge);
else installMainDatePrayerBridge();
