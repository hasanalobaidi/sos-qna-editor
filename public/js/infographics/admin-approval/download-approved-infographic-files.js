// v3.11.92 — After the admin's ✅: downloads the approved pictures from the infographics archive to this device
// (one after another, like a normal multi-file export). Returns how many downloads were started.
async function downloadApprovedInfographicFiles(files) {
  const list = (Array.isArray(files) ? files : []).filter((file) => file && /^\/infographics-archive\//.test(String(file.savedUrl || '')));
  for (let i = 0; i < list.length; i += 1) {
    const a = document.createElement('a');
    a.href = list[i].savedUrl;
    a.download = list[i].name || '';
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (i < list.length - 1) await new Promise((resolve) => setTimeout(resolve, 350));
  }
  return list.length;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.downloadApprovedInfographicFiles = downloadApprovedInfographicFiles;
}
if (typeof module !== 'undefined' && module.exports) module.exports = downloadApprovedInfographicFiles;
