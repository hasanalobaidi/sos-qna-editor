window.QNA = window.QNA || {};

// Full-screen overlay showing an image at full size. Click the backdrop, the
// close button, or press Escape to dismiss. Only one overlay exists at a time.
window.QNA.openChatImageLightbox = function openChatImageLightbox(url) {
  // Only same-origin attachment paths are shown, blocking javascript:/data:/
  // remote URLs a crafted message could carry.
  if (!url || typeof window.QNA.isSafeChatUrl !== 'function' || !window.QNA.isSafeChatUrl(url)) return;
  const existing = document.getElementById('chatImageLightbox');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'chatImageLightbox';
  overlay.className = 'chat-image-lightbox';

  // Build nodes (no innerHTML interpolation of the URL — attribute-injection safe).
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'chat-image-lightbox-close';
  closeBtn.setAttribute('aria-label', window.QNA.getChatText('close'));
  closeBtn.textContent = '✕';

  const img = document.createElement('img');
  img.className = 'chat-image-lightbox-img';
  img.alt = 'image';
  img.src = url;

  overlay.appendChild(closeBtn);
  overlay.appendChild(img);

  const close = () => {
    document.removeEventListener('keydown', onKey);
    overlay.remove();
  };
  const onKey = e => { if (e.key === 'Escape') close(); };

  overlay.addEventListener('click', e => {
    if (e.target === overlay || e.target.classList.contains('chat-image-lightbox-close')) close();
  });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(overlay);
};
