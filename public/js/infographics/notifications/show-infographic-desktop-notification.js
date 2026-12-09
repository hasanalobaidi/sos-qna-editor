window.QNA = window.QNA || {};

// Shows a native browser/OS desktop notification for a newly archived infographic.
// Requires Notification.permission === 'granted'. Clicking the notification focuses the window.
window.QNA.showInfographicDesktopNotification = function showInfographicDesktopNotification(item) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return null;
    if (!item) return null;

    const headline = String(item.headline || item.template || 'إنفوجرافيك جديد').trim();
    const title = `📊 إنفوجرافيك جديد: ${headline}`;
    const author = item.editorName ? `بواسطة ${item.editorName} · ` : '';
    const body = `${author}تمت الإضافة إلى أرشيف الإنفوجرافيك`;

    const notification = new Notification(title, {
      body,
      icon: '/sos-qna-editor/public/qna-logo.jpeg?v=20260704_qna_icon_1',
      tag: `qna-infographic-${item.id || Date.now()}`,
      silent: false
    });

    notification.onclick = () => {
      try {
        window.focus();
        if (item.savedUrl && window.location.pathname !== '/infographics-archive') {
          window.open(item.savedUrl, '_blank', 'noopener,noreferrer');
        }
      } catch (_) {}
      notification.close();
    };

    return notification;
  } catch (_) {
    return null;
  }
};
