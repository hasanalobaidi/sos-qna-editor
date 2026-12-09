window.QNA = window.QNA || {};

// Shows a fixed Anabi banner at the top of the page when the server says this is the emergency
// copy (GET /api/emergency-banner → { on: true }). Only the office Mac mirror turns it on
// (QNA_EMERGENCY_BANNER=on in its PM2 config); on Render stable/beta the call answers { on: false }
// and nothing is added. Shared wording with the browser-only sos copy:
//   «⚠️ نسخة الطوارئ — هذه نسخة احتياطية مؤقتة من محرر قنا. الأرشيف غير متاح، احفظ منشوراتك على جهازك.»
window.QNA.showEmergencyBanner = async function showEmergencyBanner() {
  if (window.QNA._emergencyBannerShown) return;
  let data = null;
  try {
    const resp = await fetch('/api/emergency-banner', { cache: 'no-store' });
    if (!resp.ok) return;
    data = await resp.json();
  } catch (_) {
    return;
  }
  if (!data || data.on !== true) return;
  if (!document.body) { console.warn('[QNA] emergency banner: document.body missing'); return; }
  window.QNA._emergencyBannerShown = true;

  const text = (data.text && String(data.text).trim()) ||
    '⚠️ نسخة الطوارئ — هذه نسخة احتياطية مؤقتة من محرر قنا. الأرشيف غير متاح، احفظ منشوراتك على جهازك.';
  const bar = document.createElement('div');
  bar.id = 'qnaEmergencyBanner';
  bar.setAttribute('role', 'alert');
  bar.dir = 'rtl';
  bar.textContent = text;
  bar.style.cssText = [
    'position:fixed', 'top:0', 'left:0', 'right:0', 'z-index:2147483000',
    'background:#8A1538', 'color:#fff', 'font:600 15px/1.5 inherit',
    'text-align:center', 'padding:8px 16px', 'box-shadow:0 2px 6px rgba(0,0,0,.25)'
  ].join(';');
  document.body.appendChild(bar);
  // Push the page down so the banner never covers the editor's own top bar.
  const height = bar.offsetHeight || 40;
  const current = parseFloat(getComputedStyle(document.body).paddingTop) || 0;
  document.body.style.paddingTop = (current + height) + 'px';
};

window.QNA.showEmergencyBanner();
