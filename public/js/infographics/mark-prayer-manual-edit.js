function markPrayerManualEdit(event) {
  if(window.state?.template!=='infographic-prayer-times' || !/^card[1-6]$/.test(event.target.dataset.field||''))return;
  window.prayerSyncRevision=(window.prayerSyncRevision||0)+1;
  window.infographicValues.prayerManual=true;
  window.infographicValues.prayerTimesDate=window.getPrayerSelectedDate(window.infographicValues);
  const status=document.getElementById('prayerSourceStatus');
  if(status)status.textContent='تعديل يدوي — لن تُستبدل الأوقات إلا عند إعادة المزامنة أو تغيير التاريخ';
}
window.markPrayerManualEdit=markPrayerManualEdit;
