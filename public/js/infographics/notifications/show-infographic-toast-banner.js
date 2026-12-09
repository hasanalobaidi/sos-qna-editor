window.QNA = window.QNA || {};

// Displays an animated floating toast notification in the corner of the screen when a new infographic is archived.
// Includes a thumbnail preview, the template/headline, author name, and a direct link to view it.
window.QNA.showInfographicToastBanner = function showInfographicToastBanner(item) {
  if (!item) return null;

  let container = document.getElementById('qnaInfographicToastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'qnaInfographicToastContainer';
    container.className = 'qna-infographic-toast-container';
    document.body.appendChild(container);
  }

  // Limit stacked notifications to prevent screen flooding
  while (container.children.length >= 3) {
    container.removeChild(container.firstChild);
  }

  const toast = document.createElement('div');
  toast.className = 'qna-infographic-toast';
  toast.setAttribute('role', 'alert');
  toast.setAttribute('dir', 'rtl');

  const headline = String(item.headline || item.template || 'إنفوجرافيك جديد').trim();
  const author = item.editorName ? `بواسطة ${item.editorName}` : '';
  // v3.13.03 — everything from the export is escaped before it goes into the HTML below (escape-notification-html.js).
  const esc = typeof window.QNA.escapeNotificationHtml === 'function' ? window.QNA.escapeNotificationHtml : (v) => String(v == null ? '' : v).replace(/[&<>"'`]/g, '');
  const isTest = item.isTest ? '<span class="qna-toast-badge-test">تجربة</span>' : '';
  const safeUrl = (u) => (/^\/(?!\/)/.test(String(u || '')) ? String(u) : ''); // v3.13.03: own-site addresses only
  const imgUrl = safeUrl(item.imageUrl || item.savedUrl);
  const viewUrl = safeUrl(item.savedUrl) || '/infographics-archive';
  const showPermBtn = 'Notification' in window && Notification.permission === 'default';

  toast.innerHTML = `
    <div class="qna-toast-header">
      <div class="qna-toast-badge">
        <span class="qna-toast-icon">📊</span>
        <span>إنفوجرافيك جديد في الأرشيف</span>
        ${isTest}
      </div>
      <button type="button" class="qna-toast-close" aria-label="إغلاق">&times;</button>
    </div>
    <div class="qna-toast-body">
      ${imgUrl ? `<img src="${esc(imgUrl)}" class="qna-toast-thumb" alt="Thumbnail" onerror="this.style.display='none'">` : ''}
      <div class="qna-toast-info">
        <div class="qna-toast-title">${esc(headline)}</div>
        ${author ? `<div class="qna-toast-author">${esc(author)}</div>` : ''}
        <div class="qna-toast-age" style="margin-top:4px;font-size:12px;font-weight:600;opacity:0.85"></div>
      </div>
    </div>
    <div class="qna-toast-actions">
      <a href="${esc(viewUrl)}" target="_blank" rel="noopener noreferrer" class="qna-toast-btn-view">
        👁️ عرض الإنفوجرافيك
      </a>
      <a href="/infographics-archive" class="qna-toast-btn-archive">
        📂 فتح الأرشيف
      </a>
      ${showPermBtn ? '<button type="button" class="qna-toast-btn-perm">🔔 تفعيل إشعارات سطح المكتب</button>' : ''}
    </div>
  `;

  const closeBtn = toast.querySelector('.qna-toast-close');
  const dismiss = () => {
    toast.classList.add('is-dismissing');
    setTimeout(() => {
      if (toast.parentElement) toast.parentElement.removeChild(toast);
    }, 300);
  };

  closeBtn.addEventListener('click', dismiss);

  const permBtn = toast.querySelector('.qna-toast-btn-perm');
  if (permBtn) {
    permBtn.addEventListener('click', async () => {
      if (typeof window.QNA.requestInfographicNotificationPermission === 'function') {
        const granted = await window.QNA.requestInfographicNotificationPermission();
        if (granted) {
          permBtn.textContent = '✅ تم التفعيل';
          permBtn.disabled = true;
          if (typeof window.QNA.showInfographicDesktopNotification === 'function') {
            window.QNA.showInfographicDesktopNotification(item);
          }
        } else {
          permBtn.style.display = 'none';
        }
      }
    });
  }

  // Hides itself after 30 minutes (v3.11.03, was 10 seconds); the × button closes it at once.
  const lifetimeMs = typeof window.QNA.getInfographicToastLifetimeMs === 'function'
    ? window.QNA.getInfographicToastLifetimeMs()
    : 30 * 60 * 1000;
  const autoTimer = setTimeout(dismiss, lifetimeMs);
  toast.addEventListener('mouseenter', () => clearTimeout(autoTimer));

  container.appendChild(toast);
  // Trigger slide-in animation
  requestAnimationFrame(() => toast.classList.add('is-visible'));

  // v3.11.07 — age line: «تم حفظ … في الأرشيف» then «… في الأرشيف منذ ١٥ دقيقة» (Hasan 2026-10-17).
  if (typeof window.QNA.startNotificationAgeTimer === 'function') {
    window.QNA.startNotificationAgeTimer(toast.querySelector('.qna-toast-age'), item.ts,
      `«${headline}» في الأرشيف`, `تم حفظ «${headline}» في الأرشيف الآن`);
  }

  return toast;
};
