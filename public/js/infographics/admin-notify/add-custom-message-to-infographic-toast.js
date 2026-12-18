// v3.11.38 — Puts the admin's custom message inside a «إنفوجرافيك جديد في الأرشيف» toast (under the title,
// framed in Anabi #8A1538). Text only (no HTML from the message). v3.11.39 (Hasan): no «من الأدمن» tag.
// One function per file (QNA rule).
function addCustomMessageToInfographicToast(toast, item) {
  if (!toast || !item || !item.customMessage) return false;
  const info = toast.querySelector('.qna-toast-info') || toast.querySelector('.qna-toast-body') || toast;
  const box = document.createElement('div');
  box.className = 'qna-toast-custom-message';
  box.style.cssText = 'margin-top:6px;padding:6px 8px;border-inline-start:3px solid #8A1538;background:rgba(138,21,56,.08);border-radius:4px;font-size:13px;font-weight:700;line-height:1.5;white-space:pre-wrap';
  box.textContent = `📣 ${item.customMessage}`;
  const title = info.querySelector('.qna-toast-title');
  if (title && title.nextSibling) info.insertBefore(box, title.nextSibling);
  else info.appendChild(box);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.addCustomMessageToInfographicToast = addCustomMessageToInfographicToast;
}
if (typeof module !== 'undefined' && module.exports) module.exports = addCustomMessageToInfographicToast;
