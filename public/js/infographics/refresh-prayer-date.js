function refreshPrayerDate() {
  if (window.state?.template !== 'infographic-prayer-times') return;
  const date = window.formatPrayerSelectedDate(window.infographicValues);
  const iso = window.getPrayerSelectedDate(window.infographicValues);
  const previous = window.infographicValues.prayerTimesDate;
  if (previous && previous !== iso) {
    for (let i=1;i<=6;i++) { window.infographicValues['card'+i]=''; const el=document.getElementById('info_field_card'+i); if(el)el.value=''; }
    window.infographicValues.prayerTimesDate='';
    window.infographicValues.prayerManual=false;
  }
  window.infographicValues.speakerRole = date;
  const input = document.getElementById('info_field_speakerRole');
  if (input) { input.value = date; input.readOnly = true; }
  document.getElementById('previewFrame')?.contentWindow?.QNA?.setAll(window.infographicValues);
  const picker=document.getElementById('prayerSyncDate');if(picker)picker.value=iso;
  window.syncMainDateFromPrayer?.(); // main «التاريخ» panel follows the prayer date
  if (document.getElementById('prayerSourceStatus')) window.syncOfficialPrayerTimes();
}
window.refreshPrayerDate = refreshPrayerDate;
setInterval(refreshPrayerDate, 30000);
