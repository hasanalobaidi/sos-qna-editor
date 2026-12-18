const $ = (id) => document.getElementById(id);
const list = $('activityList');
const summary = $('summary');
const actionFilter = $('actionFilter');
const userFilter = $('userFilter');
// userKey() and buildAdminUserOptions() live in their own files
// (public/js/admin-user-key.js, public/js/build-admin-user-options.js).

function fmtTime(iso) {
  try {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso || '';
    
    const day = d.getDate();
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const month = months[d.getMonth()];
    const year = d.getFullYear();
    
    let hours = d.getHours();
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const seconds = String(d.getSeconds()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    
    return `${day} ${month} ${year}, ${hours}:${minutes}:${seconds} ${ampm}`;
  } catch (_) {
    return iso || '';
  }
}

function esc(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function actionLabel(action) {
  return String(action || '').replace(/_/g, ' ');
}

function imageLinks(entry) {
  const urls = [];
  if (entry.savedUrl) urls.push(entry.savedUrl);
  if (entry.imageUrl) urls.push(entry.imageUrl);
  if (Array.isArray(entry.images)) {
    entry.images.forEach(img => {
      if (img && img.url) urls.push(img.url);
    });
  }
  return urls;
}

function renderEntry(entry) {
  const imgs = imageLinks(entry);
  const title = entry.editorName || entry.ip || 'Unknown editor';
  const email = entry.editorEmail || '';
  const text = (window.QNA && typeof window.QNA.describeActivityEntryDetail === 'function')
    ? window.QNA.describeActivityEntryDetail(entry)
    : (entry.headline || entry.caption || entry.xPostUrl || entry.originalName || '');
  const fileLabel = entry.filename || entry.file || '';
  const links = [];
  if (entry.savedUrl) links.push(`<a href="${entry.savedUrl}" target="_blank">Open exported PNG</a>`);
  if (entry.imageUrl) links.push(`<a href="${entry.imageUrl}" target="_blank">Open input image</a>`);
  if (entry.xPostUrl) links.push(`<a href="${entry.xPostUrl}" target="_blank">Open X post</a>`);

  return `
    <article class="activity-card">
      <div class="activity-meta">
        <span class="activity-action" dir="auto">${esc((window.QNA && typeof window.QNA.describeActivityActionLabel === 'function' && window.QNA.describeActivityActionLabel(entry)) || actionLabel(entry.action))}</span><br>
        ${esc(fmtTime(entry.ts))}<br>
        ${esc(entry.ip || '')}
      </div>
      <div>
        <div class="activity-title">${esc(title)}</div>
        <div class="activity-meta">
          ${email ? `Email: ${esc(email)}<br>` : ''}
          ${entry.template ? `Template: ${esc(entry.template)}<br>` : ''}
          ${fileLabel ? `File: ${esc(fileLabel)}<br>` : ''}
          ${entry.renderMs ? `Render: ${esc(entry.renderMs)} ms<br>` : ''}
        </div>
        ${text ? `<div class="activity-text">${esc(text)}</div>` : ''}
        ${imgs.length ? `<div class="thumbs">${imgs.map(url => `<a href="${url}" target="_blank"><img src="${(window.QNA && window.QNA.getArchiveThumbnailUrl) ? window.QNA.getArchiveThumbnailUrl(url, 240, 'a1') : url}" alt="" loading="lazy"></a>`).join('')}</div>` : ''}
      </div>
      <div class="links">${links.join('')}</div>
    </article>
  `;
}

async function refresh() {
  try {
    // v3.13.41 — full list once, then only what is new (fetch-admin-activity-data.js); same data as before.
    const data = (window.QNA && typeof window.QNA.fetchAdminActivityData === 'function')
      ? await window.QNA.fetchAdminActivityData(90)
      : await fetch('/api/admin/activity?days=90').then((res) => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); });
    buildAdminUserOptions(data.entries, userFilter, esc);
    const aFilter = actionFilter.value;
    const uFilter = userFilter.value;
    let entries = data.entries;
    if (aFilter) {
      entries = entries.filter(e => aFilter === 'png_exported' ? e.action.startsWith('png_exported') : e.action === aFilter);
    }
    if (uFilter) {
      entries = entries.filter(e => userKey(e) === uFilter);
    }
    const selUser = uFilter ? ` · user: ${(userFilter.options[userFilter.selectedIndex] || {}).text || ''}` : '';
    const windowLabel = data.days ? ` · last ${data.days} days` : '';
    summary.textContent = `${entries.length} shown · ${data.entries.length} total${windowLabel}${selUser}`;
    list.innerHTML = entries.length
      ? entries.map(renderEntry).join('')
      : '<div class="empty">No activity yet.</div>';
  } catch (err) {
    summary.textContent = '';
    list.innerHTML = `<div class="empty">Could not load activity: ${esc(err.message)}</div>`;
  }
}

// Maintenance Mode controls
const btnToggleMaintenance = $('btnToggleMaintenance');

async function checkMaintenanceMode() {
  try {
    const res = await fetch('/api/admin/maintenance');
    if (res.ok) {
      const data = await res.json();
      updateMaintenanceButton(data.active);
    }
  } catch (err) {
    console.error('Failed to get maintenance status:', err);
  }
}

function updateMaintenanceButton(active) {
  if (!btnToggleMaintenance) return;
  btnToggleMaintenance.style.display = 'inline-block';
  if (active) {
    btnToggleMaintenance.textContent = 'Editor Disabled (Maintenance Mode)';
    btnToggleMaintenance.className = 'btn-maintenance inactive';
  } else {
    btnToggleMaintenance.textContent = 'Editor Enabled (Normal Access)';
    btnToggleMaintenance.className = 'btn-maintenance active';
  }
}

if (btnToggleMaintenance) {
  btnToggleMaintenance.addEventListener('click', async () => {
    const isActive = btnToggleMaintenance.classList.contains('inactive');
    const newActive = !isActive;
    btnToggleMaintenance.disabled = true;
    try {
      const res = await fetch('/api/admin/maintenance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: newActive })
      });
      if (res.ok) {
        const data = await res.json();
        updateMaintenanceButton(data.active);
      } else {
        alert('Failed to update maintenance mode status');
      }
    } catch (err) {
      alert('Error updating maintenance mode: ' + err.message);
    } finally {
      btnToggleMaintenance.disabled = false;
    }
  });
}

const storageMonitor = $('storageMonitor');
const templateAvailabilityPanel = $('templateAvailabilityPanel');

async function loadAndRenderTemplateAvailability() {
  if (!templateAvailabilityPanel || !window.QNA || typeof window.QNA.fetchAdminTemplateAvailability !== 'function') return;
  const matrix = await window.QNA.fetchAdminTemplateAvailability();
  // The rows for Design Studio templates come from the matrix itself (the panel's own list is
  // hand-written and cannot know about them). This is only their NAMES: without it a new
  // template's switch would be labelled with its folder id.
  try {
    const listed = await (await fetch('/api/templates', { credentials: 'same-origin' })).json();
    window.QNA.generatedTemplates = (listed.templates || []).filter(t => t && t.source === 'generated');
  } catch (_) { /* labels fall back to the id */ }
  if (typeof window.QNA.renderAdminTemplateAvailabilityPanel === 'function') {
    window.QNA.renderAdminTemplateAvailabilityPanel(templateAvailabilityPanel, matrix, async (tplIdOrPayload, langCode, enabled) => {
      if (typeof window.QNA.saveAdminTemplateAvailability === 'function') {
        return await window.QNA.saveAdminTemplateAvailability(tplIdOrPayload, langCode, enabled);
      }
      return false;
    });
  }
}

$('btnRefresh').addEventListener('click', () => {
  refresh();
  checkMaintenanceMode();
  renderAdminStorageMonitor(storageMonitor);
  loadAndRenderTemplateAvailability();
});
actionFilter.addEventListener('change', refresh);
userFilter.addEventListener('change', refresh);

// Initial loads
refresh();
checkMaintenanceMode();
renderAdminStorageMonitor(storageMonitor);
loadAndRenderTemplateAvailability();

// Auto refresh every 1 minute (60,000 ms)
// v3.13.41 — bandwidth: nothing while the tab is hidden; the activity list is re-drawn only when something is new.
setInterval(() => {
  if (document.hidden) return;
  if (window.QNA && typeof window.QNA.refreshAdminActivityIfChanged === 'function') window.QNA.refreshAdminActivityIfChanged(refresh);
  else refresh();
  checkMaintenanceMode();
  renderAdminStorageMonitor(storageMonitor);
}, 60000);
document.addEventListener('visibilitychange', () => {
  if (document.hidden || !window.QNA || typeof window.QNA.refreshAdminActivityIfChanged !== 'function') return;
  window.QNA.refreshAdminActivityIfChanged(refresh);
  checkMaintenanceMode();
  renderAdminStorageMonitor(storageMonitor);
});
