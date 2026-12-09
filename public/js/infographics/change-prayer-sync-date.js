function changePrayerSyncDate(event) {
  window.prayerSyncRevision=(window.prayerSyncRevision||0)+1;
  const values=window.infographicValues;
  values.prayerDate=event.currentTarget.dataset.tomorrow ? '' : event.currentTarget.value;
  values.prayerTimesDate='';values.prayerSource='';values.prayerManual=false;
  for(let i=1;i<=6;i++){values['card'+i]='';const input=document.getElementById('info_field_card'+i);if(input)input.value='';}
  const picker=document.getElementById('prayerSyncDate');if(picker)picker.value=window.getPrayerSelectedDate(values);
  values.speakerRole=window.formatPrayerSelectedDate(values);
  document.getElementById('previewFrame')?.contentWindow?.QNA?.setAll(values);
  window.syncMainDateFromPrayer?.(); // main «التاريخ» panel follows the prayer date
  window.syncOfficialPrayerTimes();
}
window.changePrayerSyncDate=changePrayerSyncDate;
