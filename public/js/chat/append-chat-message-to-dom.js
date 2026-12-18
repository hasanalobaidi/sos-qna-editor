window.QNA = window.QNA || {};

window.QNA.appendChatMessageToDom = function appendChatMessageToDom(message, viewerRole) {
  const list = document.getElementById('chatMessageList');
  if (!list) return;
  const bubble = document.createElement('div');
  const isOwn = message.senderRole === viewerRole;
  bubble.className = `chat-bubble ${isOwn ? 'chat-bubble--own' : 'chat-bubble--other'}`;
  bubble.dataset.messageId = message.id;

  if (!isOwn && typeof window.QNA.resolveChatSenderLabel === 'function') {
    const nameEl = document.createElement('div');
    nameEl.className = 'chat-bubble-sender';
    nameEl.textContent = window.QNA.resolveChatSenderLabel(message);
    bubble.appendChild(nameEl);
  }

  if (message.type === 'text') {
    const textEl = document.createElement('div');
    textEl.className = 'chat-bubble-text';
    if (typeof window.QNA.isEmojiOnlyText === 'function' && window.QNA.isEmojiOnlyText(message.content)) {
      textEl.classList.add('chat-bubble-text--emoji');
      bubble.classList.add('chat-bubble--emoji-only');
    }
    textEl.textContent = message.content || '';
    bubble.appendChild(textEl);
  } else if (message.type === 'image') {
    bubble.classList.add('chat-bubble--has-image');
    const safeUrl = typeof window.QNA.isSafeChatUrl === 'function' && window.QNA.isSafeChatUrl(message.url)
      ? message.url
      : '';
    const img = document.createElement('img');
    img.className = 'chat-bubble-image';
    img.src = safeUrl;
    img.alt = 'image';
    if (safeUrl && typeof window.QNA.openChatImageLightbox === 'function') {
      img.addEventListener('click', () => window.QNA.openChatImageLightbox(safeUrl));
    }
    bubble.appendChild(img);
    if (safeUrl && typeof window.QNA.renderImageDownloadButton === 'function') {
      bubble.appendChild(window.QNA.renderImageDownloadButton(safeUrl));
    }
  } else if (message.type === 'voice') {
    bubble.appendChild(window.QNA.renderVoiceMessagePlayer(message));
  }

  const meta = document.createElement('div');
  meta.className = 'chat-bubble-meta';
  const time = new Date(message.ts);
  // `-u-nu-latn` keeps the Arabic locale while printing 03:45 (AM/PM) rather than Indic digits. The
  // agency publishes Western digits in Arabic as in every other language, and a plain 'ar-QA'
  // locale produces Arabic-Indic ones.
  meta.textContent = Number.isNaN(time.getTime()) ? '' : time.toLocaleTimeString('ar-QA-u-nu-latn', { hour: '2-digit', minute: '2-digit' });
  if (isOwn && message.type) {
    const status = document.createElement('span');
    status.className = 'chat-bubble-status';
    status.textContent = '✓';
    meta.appendChild(status);
  }
  bubble.appendChild(meta);

  const canDelete = viewerRole === 'admin' || message.senderRole === viewerRole;
  if (canDelete && typeof window.QNA.renderMessageDeleteButton === 'function') {
    bubble.appendChild(window.QNA.renderMessageDeleteButton(message));
  }

  list.appendChild(bubble);
  list.scrollTop = list.scrollHeight;
};
