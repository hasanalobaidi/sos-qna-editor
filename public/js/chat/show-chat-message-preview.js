window.QNA = window.QNA || {};

// Show a small speech-bubble preview of the last received message next to the
// chat button: sender label + a short preview, a ✕ to dismiss, and clicking the
// body opens the chat. Auto-dismisses after ~7s. Built with textContent (no
// innerHTML) so message text can't inject markup.
window.QNA.showChatMessagePreview = function showChatMessagePreview(message) {
  if (window.QNA && window.QNA.disableChatAutoOpen) return;
  const button = document.getElementById('chatWidgetButton');
  if (!button) return;

  const existing = document.getElementById('chatMessagePreview');
  if (existing) existing.remove();

  const label = typeof window.QNA.resolveChatSenderLabel === 'function'
    ? window.QNA.resolveChatSenderLabel(message)
    : '';
  let text;
  if (message.type === 'image') text = window.QNA.getChatText('imageMessage');
  else if (message.type === 'voice') text = window.QNA.getChatText('voiceMessage');
  else text = String(message.content || '');

  const preview = document.createElement('div');
  preview.id = 'chatMessagePreview';
  preview.className = 'chat-message-preview';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'chat-message-preview-close';
  closeBtn.setAttribute('aria-label', window.QNA.getChatText('close'));
  closeBtn.textContent = '✕';
  closeBtn.addEventListener('click', e => {
    e.stopPropagation();
    preview.remove();
  });

  const nameEl = document.createElement('div');
  nameEl.className = 'chat-message-preview-name';
  nameEl.textContent = label;

  const textEl = document.createElement('div');
  textEl.className = 'chat-message-preview-text';
  textEl.textContent = text;

  const body = document.createElement('div');
  body.className = 'chat-message-preview-body';
  body.appendChild(nameEl);
  body.appendChild(textEl);
  body.addEventListener('click', () => {
    preview.remove();
    const btn = document.getElementById('chatWidgetButton');
    if (btn) btn.click();
  });

  preview.appendChild(closeBtn);
  preview.appendChild(body);
  document.body.appendChild(preview);

  // Position next to the button (left of it, or right if there isn't room).
  const r = button.getBoundingClientRect();
  const w = preview.offsetWidth || 240;
  const h = preview.offsetHeight || 60;
  const margin = 10;
  let left = r.left - w - margin;
  if (left < 8) left = r.right + margin;
  left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
  let top = r.top + (r.height / 2) - (h / 2);
  top = Math.max(8, Math.min(top, window.innerHeight - h - 8));
  preview.style.left = left + 'px';
  preview.style.top = top + 'px';

  if (window.QNA._chatPreviewTimer) clearTimeout(window.QNA._chatPreviewTimer);
  window.QNA._chatPreviewTimer = setTimeout(() => {
    const p = document.getElementById('chatMessagePreview');
    if (p) p.remove();
  }, 7000);
};
