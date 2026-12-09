// v3.11.38 — Wiring only: wraps QNA.showInfographicToastBanner and QNA.showInfographicDesktopNotification so an
// admin-sent notification (item.customMessage) shows the message; every other notification is unchanged.
// Load after both. One function per file (QNA rule).
function installInfographicToastCustomMessage() {
  window.QNA = window.QNA || {};
  const QNA = window.QNA;
  if (QNA.infographicToastCustomMessageInstalled) return true;
  QNA.infographicToastCustomMessageInstalled = true;
  if (typeof QNA.showInfographicToastBanner === 'function') {
    const originalToast = QNA.showInfographicToastBanner;
    QNA.showInfographicToastBanner = function (item) {
      const toast = originalToast.apply(this, arguments);
      try { if (item && item.customMessage && typeof QNA.addCustomMessageToInfographicToast === 'function') QNA.addCustomMessageToInfographicToast(toast, item); } catch (_) {}
      return toast;
    };
  }
  if (typeof QNA.showInfographicDesktopNotification === 'function') {
    const originalDesktop = QNA.showInfographicDesktopNotification;
    QNA.showInfographicDesktopNotification = function (item) {
      if (!item || !item.customMessage) return originalDesktop.apply(this, arguments);
      const headline = String(item.headline || item.template || '').trim();
      return originalDesktop.call(this, { ...item, headline: `${headline}${headline ? ' — ' : ''}📣 ${item.customMessage}`.slice(0, 180) });
    };
  }
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicToastCustomMessage = installInfographicToastCustomMessage;
  installInfographicToastCustomMessage();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicToastCustomMessage;
