function renderPrayerSyncControls(container) {
  // Styles: public/css/prayer-sync-controls.css (QNA anabi / grey theme).
  const section=document.createElement('section');section.className='prayer-sync-card';
  const label=document.createElement('label');label.className='prayer-sync-title';label.textContent='تاريخ مواقيت الصلاة — الدوحة';label.htmlFor='prayerSyncDate';
  const picker=document.createElement('input');picker.id='prayerSyncDate';picker.type='date';picker.className='prayer-sync-date';picker.value=window.getPrayerSelectedDate(window.infographicValues);picker.addEventListener('change',window.changePrayerSyncDate);
  const actions=document.createElement('div');actions.className='prayer-sync-actions';
  const reload=document.createElement('button');reload.type='button';reload.className='prayer-sync-btn prayer-sync-btn-anabi';reload.textContent='⟳ استيراد المواقيت';reload.title='استيراد المواقيت الرسمية من دار التقويم القطري';reload.addEventListener('click',window.syncOfficialPrayerTimes);
  const tomorrow=document.createElement('button');tomorrow.type='button';tomorrow.className='prayer-sync-btn prayer-sync-btn-grey';tomorrow.dataset.tomorrow='1';tomorrow.textContent='📅 غدًا تلقائيًا';tomorrow.addEventListener('click',window.changePrayerSyncDate);
  actions.append(reload,tomorrow);
  const link=document.createElement('a');link.className='prayer-sync-source';link.href='https://www.qatarch.com/cal';link.target='_blank';link.rel='noopener';link.textContent='🔗 المصدر: دار التقويم القطري';
  const status=document.createElement('p');status.id='prayerSourceStatus';status.className='prayer-sync-status';status.setAttribute('role','status');status.textContent=window.infographicValues.prayerManual?'الأوقات معدلة يدويًا':'المواقيت وفق التقويم الرسمي؛ الأوقات قابلة للتعديل';
  section.append(label,picker,actions,link,status);container.prepend(section);
  window.syncOfficialPrayerTimes();
}
window.renderPrayerSyncControls=renderPrayerSyncControls;
