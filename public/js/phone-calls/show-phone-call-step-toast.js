window.QNA = window.QNA || {};

// Displays step-by-step live notifications:
// - When `workflow === 'manual'` (pasting `نص الاتصال` + clicking `📞 معالجة منشور الاتصال`):
//   shown at the exact middle of the template (`#previewFrame` center) while editing is disabled.
// - When `workflow === 'auto'` (new phone call arriving from official sources):
//   shown at the TOP of the page (`top: 18px`) so it never covers or disables the user's current post,
//   and respects the Admin Control Panel toggle (`window.QNA._phoneCallShowAutoNotifs`).
window.QNA.showPhoneCallStepToast = function showPhoneCallStepToast(payload) {
  const item = payload || {};
  if (item.done === true) {
    if (window.QNA._phoneCallToastTimer) {
      clearTimeout(window.QNA._phoneCallToastTimer);
      window.QNA._phoneCallToastTimer = null;
    }
    const oldEl = document.getElementById('qnaPhoneCallToastContainer');
    if (oldEl) oldEl.remove();
    return;
  }
  const msg = String(item.message || item.text || item.messageAr || '').trim();
  if (!msg) return;

  const isManual = item.workflow === 'manual';
  if (!isManual && (item.showToUsers !== true || window.QNA._phoneCallShowAutoNotifs !== true)) {
    return;
  }

  let container = document.getElementById('qnaPhoneCallToastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'qnaPhoneCallToastContainer';
    document.body.appendChild(container);
  }

  if (isManual) {
    // Manual `معالجة منشور الاتصال`: position right at the middle of the template preview (`#previewFrame`)
    const frame = document.getElementById('previewFrame') || document.querySelector('.canvas-wrap, .preview-stage');
    const rect = frame && typeof frame.getBoundingClientRect === 'function' ? frame.getBoundingClientRect() : null;
    const centerX = rect && rect.width > 80 ? `${Math.round(rect.left + rect.width / 2)}px` : '50%';
    const centerY = rect && rect.height > 80 ? `${Math.round(rect.top + rect.height / 2)}px` : '50%';

    container.style.cssText = [
      'position: fixed',
      `top: ${centerY}`,
      `left: ${centerX}`,
      'transform: translate(-50%, -50%)',
      'z-index: 2147483647',
      'display: flex',
      'flex-direction: column',
      'align-items: center',
      'gap: 8px',
      'width: 390px',
      'max-width: 90vw',
      'pointer-events: none'
    ].join(';');
  } else {
    // Full Auto workflow: position at the TOP of the page (never on top of the user's current post)
    container.style.cssText = [
      'position: fixed',
      'top: 18px',
      'left: 50%',
      'transform: translateX(-50%)',
      'z-index: 2147483647',
      'display: flex',
      'flex-direction: column',
      'align-items: center',
      'gap: 8px',
      'width: 390px',
      'max-width: 90vw',
      'pointer-events: none'
    ].join(';');
  }

  // Clear previous step card so the user sees each notification one by one with its current process
  if (window.QNA._phoneCallToastTimer) {
    clearTimeout(window.QNA._phoneCallToastTimer);
    window.QNA._phoneCallToastTimer = null;
  }
  container.innerHTML = '';

  const step = String(item.step || 'info');
  const isTerminalStep = (
    step === 'completed' ||
    step === 'completed-manual' ||
    step === 'warning' ||
    step === 'error'
  );

  const card = document.createElement('div');
  card.className = 'qna-phone-call-step-toast';
  card.setAttribute('data-step', step);
  card.setAttribute('data-workflow', isManual ? 'manual' : 'auto');
  card.style.cssText = [
    'pointer-events: auto',
    'width: 100%',
    'background: rgba(20, 20, 25, 0.96)',
    'border: 1.5px solid rgba(138, 21, 56, 0.85)',
    'border-right: 5px solid #8A1538',
    'border-radius: 12px',
    'padding: 13px 16px',
    'color: #f5f5f7',
    'font-family: "Cairo", "DINNextArabic-Bold", system-ui, sans-serif',
    'font-size: 13px',
    'line-height: 1.5',
    'box-shadow: 0 16px 38px rgba(0, 0, 0, 0.52)',
    'transition: opacity 0.22s ease, transform 0.22s ease'
  ].join(';');

  const header = document.createElement('div');
  header.dir = 'rtl';
  header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:5px;font-weight:700;color:#ff8fa8;font-size:12px;';
  const badgeLabel = isManual
    ? '📞 معالجة منشور الاتصال — Helium'
    : '📞 رصد ومعالجة الاتصالات التلقائي — Helium';
  header.textContent = badgeLabel;
  card.appendChild(header);

  if (item.messageAr) {
    const bodyAr = document.createElement('div');
    bodyAr.dir = 'rtl';
    bodyAr.style.cssText = 'font-weight:700;color:#ffffff;font-size:13.5px;word-break:break-word;';
    bodyAr.textContent = String(item.messageAr);
    card.appendChild(bodyAr);
  }

  const bodyEn = document.createElement('div');
  bodyEn.dir = 'ltr';
  bodyEn.style.cssText = item.messageAr
    ? 'margin-top:3px;font-weight:500;color:#d1d1d6;font-size:11.5px;word-break:break-word;'
    : 'font-weight:600;color:#ffffff;font-size:13px;word-break:break-word;';
  bodyEn.textContent = msg;
  card.appendChild(bodyEn);

  if (item.archiveUrl && step === 'completed') {
    const linkRow = document.createElement('div');
    linkRow.dir = 'rtl';
    linkRow.style.cssText = 'margin-top:7px;display:flex;align-items:center;gap:8px;';
    const link = document.createElement('a');
    link.href = item.archiveUrl;
    link.style.cssText = 'color:#ffb3c4;font-weight:700;text-decoration:underline;font-size:12px;';
    link.textContent = 'فتح أرشيف البوستات (غير معتمد ، يرجى المراجعة) ←';
    linkRow.appendChild(link);
    card.appendChild(linkRow);
  }

  container.appendChild(card);

  const ttl = step === 'completed' ? 9000 : (isTerminalStep ? 3800 : 15000);
  window.QNA._phoneCallToastTimer = setTimeout(() => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(6px)';
    setTimeout(() => {
      if (card.parentNode) card.parentNode.removeChild(card);
    }, 240);
  }, ttl);
};
