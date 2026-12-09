window.QNA = window.QNA || {};

// v3.13.41 — The Admin page's 1-minute tick: nothing while the tab is hidden (it refreshes as soon as it is shown
// again), and the list is re-drawn only when there is new activity — so its pictures are not asked for again every
// minute. Filters still re-draw at once (they call refresh() directly). One function per file (QNA rule).
window.QNA.refreshAdminActivityIfChanged = async function refreshAdminActivityIfChanged(refresh) {
  if (typeof refresh !== 'function') { console.warn('[QNA] refreshAdminActivityIfChanged: refresh missing'); return false; }
  if (document.hidden) return false;
  let data = null;
  try { data = await window.QNA.fetchAdminActivityData(90); } catch (_) { data = null; }
  if (data && data.changed === false) return false;
  await refresh();
  return true;
};
