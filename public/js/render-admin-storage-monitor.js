// Fetches /api/admin/storage and renders the usage bar + folder breakdown into the
// given container element. Leaves prior content in place on a fetch failure instead
// of blanking the section. v3.10.12: disk size and archive cleanup size come from the
// server (real Render disk via statfs), nothing is hard-coded here any more.

async function renderAdminStorageMonitor(container) {
  if (!container) return;
  try {
    const res = await fetch('/api/admin/storage');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    const fmt = (bytes) => `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    const pct = Math.min(100, data.usedPercent);
    const barClass = pct >= 90 ? 'is-critical' : pct >= 75 ? 'is-warning' : '';
    const capBytes = data.archiveCapBytes || 0;
    const infoCapBytes = data.infographicsArchiveCapBytes || (500 * 1024 * 1024);
    const videoCapBytes = data.videoArchiveCapBytes || (200 * 1024 * 1024);
    const webCapBytes = data.websiteArchiveCapBytes || (300 * 1024 * 1024); // v3.14.168 «ارشيف الموقع»
    const archiveMarkerPct = Math.min(100, (capBytes / data.totalBytes) * 100);
    const fmtSize = (bytes) => bytes >= 1024 * 1024 * 1024 ? `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB` : fmt(bytes);
    const sourceNote = data.diskSource === 'disk'
      ? 'Measured live from the Render persistent disk.'
      : 'Disk not detected — size taken from QNA_DISK_TOTAL_GB (default 2 GB); usage counts the storage folder only.';

    container.innerHTML = `
      <div class="storage-summary">
        <strong>${fmtSize(data.usedBytes)}</strong> used of <strong>${fmtSize(data.totalBytes)}</strong>
        (${data.usedPercent}%) &middot; ${fmtSize(data.freeBytes)} free
      </div>
      <div class="storage-bar">
        <div class="storage-bar-fill ${barClass}" style="width:${pct}%"></div>
        <div class="storage-bar-marker" style="left:${archiveMarkerPct}%" title="Posts archive cleanup threshold: ${fmt(capBytes)}"></div>
      </div>
      <div class="storage-breakdown">
        <div><span>Archive metadata</span><span>${fmt(data.breakdown.metadataBytes)}</span></div>
        <div><span>Archive source images</span><span>${fmt(data.breakdown.sourceImagesBytes)}</span></div>
        <div><span>Exports</span><span>${fmt(data.breakdown.exportsBytes)}</span></div>
        <div><span>Infographics archive</span><span>${fmt(data.breakdown.infographicsArchiveBytes || 0)} <small style="color:var(--text-muted);font-weight:normal">(cap: ${fmt(infoCapBytes)})</small></span></div>
        <div><span>Video archive</span><span>${fmt(data.breakdown.videoArchiveBytes || 0)} <small style="color:var(--text-muted);font-weight:normal">(cap: ${fmt(videoCapBytes)})</small></span></div>
        <div><span>Website archive «ارشيف الموقع»</span><span>${fmt(data.breakdown.websiteArchiveBytes || 0)} <small style="color:var(--text-muted);font-weight:normal">(cap: ${fmt(webCapBytes)})</small></span></div>
        <div><span>Chat &amp; attachments</span><span>${fmt(data.breakdown.chatBytes || 0)}</span></div>
        <div><span>Accounts, templates &amp; other</span><span>${fmt(data.breakdown.otherBytes)}</span></div>
        <div class="storage-tmp-note"><span>Uploaded photos of open posts (3 days, up to 200 MB)</span><span>${fmt(data.breakdown.uploadsTmpBytes)}</span></div>
      </div>
      <div class="storage-footnote">
        ${sourceNote} The posts archive is cleaned oldest-first (images only; the record stays) once it passes ${fmt(capBytes)} (500 MB cap).
        The infographics archive is cleaned oldest-first once it passes ${fmt(infoCapBytes)} (500 MB cap).
        The video archive is cleaned oldest-first once it passes ${fmt(videoCapBytes)} (200 MB cap).
        The website archive is cleaned oldest-first (images only; the record stays) once it passes ${fmt(webCapBytes)} (300 MB cap).
      </div>
    `;
  } catch (err) {
    container.innerHTML = `<div class="empty">Could not load storage usage: ${err.message}</div>`;
  }
}
