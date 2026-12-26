// v3.14.243 (Hasan, 2026-12-23: «no png save export for website posts … and from the website archive also»).
// Every download link to a «ارشيف الموقع» picture (/website-archive/exports/…) gives a JPG of at most 1.49 MB, also for
// the older PNG records: the click is taken over, the file fetched, converted (convert-image-blob-to-website-jpeg.js)
// and saved as «<name>.jpg». The click still reaches the archive activity tracker (no stopPropagation).
// On failure the normal download runs. One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.installWebsiteArchiveJpegDownloads = function installWebsiteArchiveJpegDownloads() {
  if (window.QNA.websiteArchiveJpegDownloadsInstalled) return;
  window.QNA.websiteArchiveJpegDownloadsInstalled = true;
  document.addEventListener('click', async (event) => {
    const link = event.target && event.target.closest ? event.target.closest('a[download]') : null;
    if (!link || link.dataset.websiteJpegReady === '1') return;
    let target;
    try { target = new URL(link.href, window.location.href); } catch (_) { return; }
    if (target.origin !== window.location.origin || !/^\/website-archive\/exports\/[^/]+$/.test(target.pathname)) return;
    if (typeof window.QNA.convertImageBlobToWebsiteJpeg !== 'function') {
      console.warn('[QNA] website JPG converter missing — normal download');
      return;
    }
    event.preventDefault();
    const baseName = String(link.getAttribute('download') || decodeURIComponent(target.pathname.split('/').pop()) || 'website_post')
      .replace(/\.(png|jpe?g|webp)$/i, '');
    try {
      const response = await fetch(target.href, { credentials: 'same-origin' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const fetched = await response.blob();
      // Already a JPG that fits (every export since v3.14.243): saved as it is, no second compression.
      const jpeg = (fetched.type === 'image/jpeg' && fetched.size <= 1490000) ? fetched : await window.QNA.convertImageBlobToWebsiteJpeg(fetched);
      const objectUrl = URL.createObjectURL(jpeg);
      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = `${baseName}.jpg`;
      a.dataset.websiteJpegReady = '1';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
    } catch (error) {
      console.warn('[QNA] website JPG download failed — normal download:', error && error.message);
      link.dataset.websiteJpegReady = '1';
      link.click();
      delete link.dataset.websiteJpegReady;
    }
  }, true);
};

window.QNA.installWebsiteArchiveJpegDownloads();
