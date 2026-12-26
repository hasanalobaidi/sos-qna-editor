window.QNA = window.QNA || {};

window.QNA.showInfographicsArchiveImageModal = function showInfographicsArchiveImageModal(url, title) {
  if (!url || typeof window.QNA.closeInfographicsArchiveImageModal !== 'function' || typeof window.QNA.getInfographicsArchiveLanguage !== 'function') {
    console.warn('[QNA] Infographics archive image URL or modal helper missing');
    return;
  }
  const overlay = document.createElement('div');
  overlay.id = 'infographicsArchiveImageModal';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;gap:12px';
  const image = document.createElement('img');
  image.src = url;
  image.alt = title || '';
  image.style.cssText = 'display:block;max-width:min(92vw,700px);max-height:78vh;object-fit:contain;border-radius:8px';
  const actions = document.createElement('div');
  actions.style.cssText = 'display:flex;gap:10px';
  const download = document.createElement('a');
  download.className = 'btn btn-primary';
  download.href = url;
  download.download = title || 'infographic.png';
  download.textContent = window.QNA.getInfographicsArchiveLanguage() === 'en' ? 'Download image' : 'تنزيل الصورة';
  const close = document.createElement('button');
  close.className = 'btn btn-secondary';
  close.dataset.closeArchiveImage = 'true';
  close.textContent = window.QNA.getInfographicsArchiveLanguage() === 'en' ? 'Close' : 'إغلاق';
  actions.append(download, close);
  overlay.append(image, actions);
  overlay.addEventListener('click', window.QNA.closeInfographicsArchiveImageModal);
  document.body.appendChild(overlay);
};
