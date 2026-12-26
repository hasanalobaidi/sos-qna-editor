// v3.10.94 — One planned-maintenance note as a maroon bar at the BOTTOM of the editor (the top is kept for the
// live update banner). Arabic or English by the editor's UI language; «×» hides it for this note only
// (remembered in this browser). Returns the element, or null when it was hidden before.
function renderScheduledMaintenanceBanner(notice) {
  if (!notice || !notice.id) { console.warn('[QNA] maintenance notice missing'); return null; }
  const key = `qnaMaintenanceNoticeHidden:${notice.id}`;
  try { if (localStorage.getItem(key) === '1') return null; } catch (_) { /* storage blocked: just show it */ }
  let lang = 'ar';
  try { lang = localStorage.getItem('qnaEditorLang') === 'en' ? 'en' : 'ar'; } catch (_) { lang = 'ar'; }
  const old = document.getElementById(`qnaMaintenanceNotice-${notice.id}`);
  if (old) old.remove();
  const box = document.createElement('div');
  box.id = `qnaMaintenanceNotice-${notice.id}`;
  box.className = 'qna-maintenance-notice';
  box.setAttribute('role', 'note');
  box.dir = lang === 'en' ? 'ltr' : 'rtl';
  box.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:100000;padding:10px 44px;text-align:center;'
    + 'font-weight:700;font-size:14px;line-height:1.6;font-family:inherit;color:#fff;background:#8A1538;box-shadow:0 -3px 14px rgba(0,0,0,.25);';
  box.textContent = lang === 'en' ? notice.en : notice.ar;
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', lang === 'en' ? 'Close' : 'إغلاق');
  close.style.cssText = `position:absolute;top:6px;${lang === 'en' ? 'right' : 'left'}:12px;border:0;background:transparent;color:#fff;font-size:20px;cursor:pointer`;
  close.onclick = () => {
    try { localStorage.setItem(key, '1'); } catch (_) { /* ignore */ }
    box.remove();
  };
  box.appendChild(close);
  document.body.appendChild(box);
  return box;
}

window.QNA = window.QNA || {};
window.QNA.renderScheduledMaintenanceBanner = renderScheduledMaintenanceBanner;
