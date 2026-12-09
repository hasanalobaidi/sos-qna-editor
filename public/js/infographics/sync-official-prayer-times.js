async function syncOfficialPrayerTimes(event) {
  if(window.state?.template!=='infographic-prayer-times')return;
  const values=window.infographicValues;
  const date=window.getPrayerSelectedDate(values);
  const force=!!event;
  if(!force && values.prayerTimesDate===date)return;
  // After a failed fetch the automatic 30 s refresh retries this date at most every 5 minutes.
  if(!force && values.prayerRetryDate===date && Date.now()<(values.prayerRetryAt||0))return;
  const revision=window.prayerSyncRevision=(window.prayerSyncRevision||0)+1;
  values.prayerTimesDate=date;
  const status=document.getElementById('prayerSourceStatus');
  if(status)status.textContent='جارٍ تحميل مواقيت الدوحة من التقويم القطري…';
  try {
    const response=await fetch('/api/official-prayer-times?date='+encodeURIComponent(date));
    const result=await response.json();
    if(!response.ok || result.date!==date)throw new Error('Unavailable');
    if(revision!==window.prayerSyncRevision || window.state?.template!=='infographic-prayer-times' || window.getPrayerSelectedDate(window.infographicValues)!==date)return;
    for(let i=1;i<=6;i++){
      const key='card'+i,value=result.times[key];
      if(!/^[0-9]{2}:[0-9]{2}$/.test(value))throw new Error('Invalid time');
    }
    Object.assign(window.infographicValues,result.times,{prayerRetryAt:0,prayerTimesDate:date,prayerSource:result.source,prayerSourcePage:String(result.sourcePage),prayerManual:false});
    for(let i=1;i<=6;i++){const input=document.getElementById('info_field_card'+i);if(input)input.value=result.times['card'+i];}
    document.getElementById('previewFrame')?.contentWindow?.QNA?.setAll(window.infographicValues);
    if(status)status.textContent='تمت المزامنة — الدوحة — '+date+' — يمكنك تعديل الأوقات يدويًا';
  }catch{
    if(revision===window.prayerSyncRevision){
      // Not marked as synced, so the auto refresh tries again (throttled above) instead of staying blank all day.
      if(values.prayerTimesDate===date && !values.prayerManual)values.prayerTimesDate='';
      values.prayerRetryDate=date;values.prayerRetryAt=Date.now()+300000;
      if(status)status.textContent='لم تتوفر مواقيت رسمية لهذا التاريخ. يمكنك إدخالها يدويًا أو إعادة المحاولة.';
    }
  }
}
window.syncOfficialPrayerTimes=syncOfficialPrayerTimes;
