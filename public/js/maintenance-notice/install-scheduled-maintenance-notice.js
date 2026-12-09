// v3.10.94 — Asks the server for the planned-maintenance notes once the editor is ready and shows each one;
// removes a note by itself when its end time passes while the page stays open.
async function installScheduledMaintenanceNotice() {
  if (!window.QNA || typeof window.QNA.renderScheduledMaintenanceBanner !== 'function') {
    console.warn('[QNA] maintenance notice renderer missing');
    return;
  }
  try {
    const res = await fetch(`/api/maintenance-notices?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    (Array.isArray(data && data.notices) ? data.notices : []).forEach((notice) => {
      const box = window.QNA.renderScheduledMaintenanceBanner(notice);
      const left = Date.parse(notice.endsAt) - Date.now();
      if (box && left > 0 && left < 7 * 24 * 3600 * 1000) setTimeout(() => box.remove(), left);
    });
  } catch (error) {
    console.warn('[QNA] maintenance notices could not load', error);
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installScheduledMaintenanceNotice);
else installScheduledMaintenanceNotice();
