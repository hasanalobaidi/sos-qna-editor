// Renders the official fuel prices monitoring card in the editor's right panel
// Displays official source links, monthly release schedule guidance, current monitoring status,
// and latest detected QatarEnergy announcement post.
function renderFuelPricesSourcePanel(container) {
  if (!container) return;

  // Avoid duplicate injection
  const existing = container.querySelector('.fuel-source-card');
  if (existing) existing.remove();

  const card = document.createElement('section');
  card.className = 'fuel-source-card';

  // 1. Header
  const header = document.createElement('div');
  header.className = 'fuel-source-header';

  const titleGroup = document.createElement('div');
  titleGroup.className = 'fuel-source-title-group';

  const icon = document.createElement('span');
  icon.className = 'fuel-source-icon';
  icon.textContent = '⛽';

  const title = document.createElement('h3');
  title.className = 'fuel-source-title';
  title.textContent = 'المصدر الرسمي — أسعار الوقود';

  titleGroup.append(icon, title);

  const accountBadge = document.createElement('a');
  accountBadge.className = 'fuel-source-account-badge';
  accountBadge.href = 'https://x.com/qatarenergy';
  accountBadge.target = '_blank';
  accountBadge.rel = 'noopener noreferrer';
  accountBadge.innerHTML = '<span>قطر للطاقة</span> <span style="direction:ltr;font-family:sans-serif">@qatarenergy</span>';
  accountBadge.title = 'فتح الحساب الرسمي لقطر للطاقة على منصة X';

  header.append(titleGroup, accountBadge);

  // 2. Schedule Banner (Monthly info, last day of month, 1:00 PM)
  const scheduleBanner = document.createElement('div');
  scheduleBanner.className = 'fuel-source-schedule-banner';
  scheduleBanner.innerHTML = '<span>ℹ️</span> <div>تُعلن أسعار الوقود شهرياً في <strong>اليوم الأخير من كل شهر</strong> بدءاً من الساعة <strong>1:00 ظهراً</strong> بتوقيت الدوحة.</div>';

  // 3. Timing & Live Monitoring Row
  const timingRow = document.createElement('div');
  timingRow.className = 'fuel-source-timing-row';

  const timingBadge = document.createElement('div');
  timingBadge.className = 'fuel-source-timing-badge';
  timingBadge.innerHTML = '<span class="fuel-source-pulse"></span> <span id="fuelScheduleText">جاري تحميل موعد الإعلان...</span>';

  const checkStatusText = document.createElement('div');
  checkStatusText.id = 'fuelLastCheckText';
  checkStatusText.style.cssText = 'font-size:11px;color:#777;margin-top:2px;';
  checkStatusText.textContent = 'الجلب يدوي: اضغط «فحص المصدر الآن» أو زر «قطر للطاقة (X)» لجلب أحدث إعلان.';

  timingRow.append(timingBadge, checkStatusText);

  // 4. Latest Detected Post Box
  const postBox = document.createElement('div');
  postBox.className = 'fuel-source-post-box';
  postBox.id = 'fuelLatestPostBox';

  const postMeta = document.createElement('div');
  postMeta.className = 'fuel-source-post-meta';
  postMeta.innerHTML = '<span>آخر إعلان رُصد على X</span> <span id="fuelPostTime">--</span>';

  const postText = document.createElement('p');
  postText.className = 'fuel-source-post-text';
  postText.id = 'fuelPostText';
  postText.textContent = 'جاري التحقق من آخر إعلان...';

  const postThumb = document.createElement('img');
  postThumb.id = 'fuelPostThumb';
  postThumb.className = 'fuel-source-post-img-thumb';
  postThumb.style.display = 'none';
  postThumb.alt = 'إنفوجرافيك أسعار الوقود الرسمي';

  postBox.append(postMeta, postText, postThumb);

  // 5. Actions Row
  const actions = document.createElement('div');
  actions.className = 'fuel-source-actions';

  const refreshBtn = document.createElement('button');
  refreshBtn.type = 'button';
  refreshBtn.className = 'fuel-source-btn fuel-source-btn-refresh';
  refreshBtn.id = 'fuelCheckNowBtn';
  refreshBtn.textContent = '🔄 فحص المصدر الآن';

  const visitPostBtn = document.createElement('a');
  visitPostBtn.className = 'fuel-source-btn fuel-source-btn-visit';
  visitPostBtn.id = 'fuelVisitPostBtn';
  visitPostBtn.href = 'https://x.com/qatarenergy'; // v3.14.89: the account until a real post is found (was the September sample)
  visitPostBtn.target = '_blank';
  visitPostBtn.rel = 'noopener noreferrer';
  visitPostBtn.textContent = 'عرض الإعلان على X ↗';

  actions.append(refreshBtn, visitPostBtn);

  card.append(header, scheduleBanner, timingRow, postBox, actions);
  container.append(card);

  // Helper to update card content from API response
  function updateCardUI(data) {
    if (!data) return;
    const { state, schedule } = data;

    if (schedule && schedule.statusTextAr) {
      const scheduleElem = document.getElementById('fuelScheduleText');
      if (scheduleElem) {
        scheduleElem.textContent = schedule.statusTextAr;
      }
      if (schedule.isAnnouncementWindow) {
        timingBadge.classList.add('is-urgent');
      } else {
        timingBadge.classList.remove('is-urgent');
      }
    }

    if (state && state.lastCheckedAt) {
      const checkElem = document.getElementById('fuelLastCheckText');
      if (checkElem) {
        const checkDate = new Date(state.lastCheckedAt);
        const timeStr = checkDate.toLocaleTimeString('ar-QA', { hour: '2-digit', minute: '2-digit' });
        checkElem.textContent = `آخر فحص يدوي: ${timeStr}`;
      }
    }

    if (state && state.lastAnnouncement) {
      const ann = state.lastAnnouncement;
      const textElem = document.getElementById('fuelPostText');
      const timeElem = document.getElementById('fuelPostTime');
      const thumbElem = document.getElementById('fuelPostThumb');
      const linkElem = document.getElementById('fuelVisitPostBtn');

      if (textElem) textElem.textContent = ann.text;
      if (timeElem && ann.publishedAt) {
        timeElem.textContent = ann.month ? `لشهر ${ann.month}` : '';
      }
      if (linkElem && ann.url) {
        linkElem.href = ann.url;
      }
      if (thumbElem && ann.photoUrl) {
        thumbElem.src = ann.photoUrl;
        thumbElem.style.display = 'block';
        thumbElem.onclick = () => window.open(ann.url, '_blank');
      }
    } else if (state) {
      // v3.14.89: no real X post saved yet (was: a built-in September sample) — say so instead of «جاري التحقق…».
      const textElem = document.getElementById('fuelPostText');
      const timeElem = document.getElementById('fuelPostTime');
      const thumbElem = document.getElementById('fuelPostThumb');
      if (textElem) textElem.textContent = 'لم يُرصد إعلان أسعار وقود ضمن آخر منشورات قطر للطاقة على X بعد — اضغط «فحص المصدر الآن» بعد نشر الإعلان، أو استخدم نشرة قنا.';
      if (timeElem) timeElem.textContent = '--';
      if (thumbElem) thumbElem.style.display = 'none';
    }
  }

  // Load initial status
  if (typeof window.fetchFuelPricesStatus === 'function') {
    window.fetchFuelPricesStatus().then(updateCardUI);
  }

  // Bind live check button
  refreshBtn.addEventListener('click', async () => {
    refreshBtn.disabled = true;
    const oldText = refreshBtn.textContent;
    refreshBtn.textContent = '⏳ جاري الفحص...';
    try {
      if (typeof window.triggerFuelPricesCheck === 'function') {
        const res = await window.triggerFuelPricesCheck();
        updateCardUI(res);
      }
    } finally {
      refreshBtn.disabled = false;
      refreshBtn.textContent = oldText;
    }
  });
}

window.renderFuelPricesSourcePanel = renderFuelPricesSourcePanel;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = renderFuelPricesSourcePanel;
}
