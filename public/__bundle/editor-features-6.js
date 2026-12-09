;try {
window.QNA = window.QNA || {};

window.QNA.createChatSocketConnection = function createChatSocketConnection() {
  if (window.QNA.chatSocket) return window.QNA.chatSocket;
  const socket = io({ path: '/sos-qna-editor/socket.io', transports: ['websocket', 'polling'] });
  window.QNA.chatSocket = socket;
  return socket;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/create-chat-socket-connection.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.isChatAdminViewer = function isChatAdminViewer() {
  const profile = window.QNA.editorProfile || {};
  const email = String(profile.email || '').trim().toLowerCase();
  const name = String(profile.name || '').trim();
  if (name === 'Admin TEST') return false;
  return email === 'h.hussein@qna.org.qa';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/is-chat-admin-viewer.js:", qnaErr); }
;try {
/**
 * lockChatButtonPosition
 * Locks the floating chat button permanently to the upper right corner of the canvas preview container.
 * Disables dragging so the position never changes.
 *
 * @param {HTMLElement} button - The chat widget button element
 */
function lockChatButtonPosition(button) {
  if (!button) return;
  button.style.position = 'absolute';
  button.style.top = '54px';
  button.style.right = '16px';
  button.style.left = 'auto';
  button.style.bottom = 'auto';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.lockChatButtonPosition = lockChatButtonPosition;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { lockChatButtonPosition };
}

;if (typeof lockChatButtonPosition === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'lockChatButtonPosition')) window.lockChatButtonPosition = lockChatButtonPosition; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/lock-chat-button-position.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.renderChatWidgetButton = function renderChatWidgetButton() {
  const button = document.createElement('button');
  button.id = 'chatWidgetButton';
  button.className = 'chat-widget-button';
  button.type = 'button';
  const t = typeof window.QNA.getChatText === 'function' ? window.QNA.getChatText : (k) => k;
  const label = t('chat');
  button.setAttribute('aria-label', label);
  button.innerHTML = '<span class="chat-widget-button-icon">💬</span><span id="chatWidgetButtonText" class="chat-widget-button-text">' + label + '</span><span id="chatUnreadBadge" class="chat-unread-badge" hidden>0</span>';
  // Attach to canvas preview panel container (.panel-preview) at the upper corner
  const container = document.querySelector('.panel-preview') || document.body;
  container.appendChild(button);
  if (window.QNA && typeof window.QNA.lockChatButtonPosition === 'function') {
    window.QNA.lockChatButtonPosition(button);
  }
  return button;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/render-chat-widget-button.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

/**
 * makeChatButtonDraggable
 * Position is locked to the upper right corner of the canvas panel container.
 * Dragging is permanently disabled per requirement ("never to change its position").
 */
window.QNA.makeChatButtonDraggable = function makeChatButtonDraggable(button) {
  if (!button) return;
  if (typeof window.QNA.lockChatButtonPosition === 'function') {
    window.QNA.lockChatButtonPosition(button);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/make-chat-button-draggable.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Anchor the (open or minimized) chat window to the chat bubble, so moving the
// bubble moves the window with it. The window stays position:fixed; we compute
// its top/left from the button's viewport rect: right edges aligned, opening
// below the button (or above if there isn't room), clamped to the viewport.
window.QNA.positionChatWindowToButton = function positionChatWindowToButton() {
  const button = document.getElementById('chatWidgetButton');
  const win = document.getElementById('chatWindow');
  if (!button || !win || win.hidden) return;

  const r = button.getBoundingClientRect();
  const winW = win.offsetWidth || 380;
  const winH = win.offsetHeight || 520;
  const margin = 8;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  let left = r.right - winW;
  let top = r.bottom + margin;
  if (top + winH > vh - margin) {
    top = r.top - winH - margin;
  }
  left = Math.max(margin, Math.min(left, vw - winW - margin));
  top = Math.max(margin, Math.min(top, vh - winH - margin));

  win.style.left = left + 'px';
  win.style.top = top + 'px';
  win.style.right = 'auto';
  win.style.bottom = 'auto';
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/position-chat-window-to-button.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.renderChatWindow = function renderChatWindow(isAdmin) {
  const win = document.createElement('div');
  win.id = 'chatWindow';
  win.className = 'chat-window';
  win.hidden = true;
  win.innerHTML = `
    <div class="chat-window-header">
      <span class="chat-window-title">${isAdmin ? window.QNA.getChatText('conversations') : window.QNA.getChatText('supportIdentity')}</span>
      <div class="chat-window-controls">
        <button type="button" id="chatMinimizeBtn" class="chat-window-control" aria-label="minimize">−</button>
        <button type="button" id="chatCloseBtn" class="chat-window-control" aria-label="close">✕</button>
      </div>
    </div>
    <div class="chat-window-body">
      ${isAdmin ? '<div id="chatThreadSidebar" class="chat-thread-sidebar"></div>' : ''}
      <div class="chat-conversation-pane">
        ${isAdmin ? '<div id="chatActiveRecipient" class="chat-active-recipient"></div>' : ''}
        <div id="chatMessageList" class="chat-message-list"></div>
        <div id="chatTypingIndicator" class="chat-typing-indicator" hidden>${window.QNA.getChatText('typing')}</div>
        <div class="chat-input-bar">
          <input id="chatImageInput" type="file" accept="image/*" hidden>
          <button type="button" id="chatAttachBtn" class="chat-input-icon-btn" aria-label="attach image">📷</button>
          <button type="button" id="chatVoiceBtn" class="chat-input-icon-btn" aria-label="record voice">🎤</button>
          <button type="button" id="chatEmojiBtn" class="chat-input-icon-btn" aria-label="emoji">😊</button>
          <input id="chatTextInput" type="text" class="chat-text-input" placeholder="${window.QNA.getChatText('messagePlaceholder')}">
          <button type="button" id="chatSendBtn" class="chat-send-btn" aria-label="send">➤</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(win);
  return win;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/render-chat-window.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.toggleChatWindow = function toggleChatWindow(action, activeThreadId) {
  const win = document.getElementById('chatWindow');
  if (!win) return;
  if (action === 'open') {
    win.hidden = false;
    win.classList.remove('chat-window--minimized');
  } else if (action === 'minimize') {
    win.classList.add('chat-window--minimized');
  } else if (action === 'maximize') {
    win.classList.remove('chat-window--minimized');
  } else if (action === 'close') {
    const wasVisible = !win.hidden && !win.classList.contains('chat-window--minimized');
    win.hidden = true;
    if (wasVisible && activeThreadId && typeof window.QNA.markChatThreadRead === 'function') {
      window.QNA.markChatThreadRead(activeThreadId);
    }
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/toggle-chat-window.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.fetchChatHistory = async function fetchChatHistory(threadId) {
  const key = threadId ? String(threadId) : '__default__';
  const cache = window.QNA._chatHistoryBootCache || (window.QNA._chatHistoryBootCache = {});
  const now = Date.now();
  const entry = cache[key];
  if (entry) {
    if (entry.inFlight) return entry.inFlight;
    if (!threadId && entry.data && now - entry.at < 1500) return entry.data;
  }
  const query = threadId ? `?threadId=${encodeURIComponent(threadId)}` : '';
  const reqPromise = (async function () {
    const response = await fetch(`/api/chat/history${query}`, { credentials: 'same-origin' });
    if (response.status === 401 || response.status === 403) {
      return { threadId: threadId || null, unreadCount: 0, messages: [], seenUpToId: null };
    }
    if (!response.ok) throw new Error('failed to load chat history');
    return response.json();
  })();
  cache[key] = { inFlight: reqPromise, data: null, at: 0 };
  try {
    const data = await reqPromise;
    cache[key] = { inFlight: null, data, at: Date.now() };
    return data;
  } catch (err) {
    delete cache[key];
    throw err;
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/fetch-chat-history.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Scroll the message list to the newest (bottom) message. Called after a
// conversation's history loads so opening the chat lands on the latest message.
// Runs on the next frame and once more shortly after, so late-loading images
// don't leave it stuck mid-list.
window.QNA.scrollChatToBottom = function scrollChatToBottom() {
  const list = document.getElementById('chatMessageList');
  if (!list) return;
  const jump = () => { list.scrollTop = list.scrollHeight; };
  requestAnimationFrame(jump);
  setTimeout(jump, 150);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/scroll-chat-to-bottom.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Render a voice message: an <audio> player plus our own duration label. We show
// the recorded `durationMs` because MediaRecorder WebM blobs have no duration in
// their metadata, so the native player's total time shows 0:00 in most browsers.
window.QNA.renderVoiceMessagePlayer = function renderVoiceMessagePlayer(message) {
  const wrap = document.createElement('div');
  wrap.className = 'chat-bubble-voice';

  const audio = document.createElement('audio');
  audio.controls = true;
  audio.preload = 'metadata';
  audio.src = (typeof window.QNA.isSafeChatUrl === 'function' && window.QNA.isSafeChatUrl(message.url)) ? message.url : '';
  wrap.appendChild(audio);

  const ms = Number(message.durationMs) || 0;
  if (ms > 0) {
    const label = document.createElement('span');
    label.className = 'chat-bubble-voice-duration';
    const totalSeconds = Math.round(ms / 1000);
    const mm = Math.floor(totalSeconds / 60);
    const ss = String(totalSeconds % 60).padStart(2, '0');
    label.textContent = `${mm}:${ss}`;
    wrap.appendChild(label);
  }

  return wrap;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/render-voice-message-player.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Toggle a small popup of the 10 most-used emojis above the chat input. Picking
// one inserts it at the caret in #chatTextInput. The picker auto-closes after
// 5s (so it doesn't keep covering the other chat tools); picking an emoji resets
// that timer, and tapping the emoji button again closes it manually.
window.QNA.toggleEmojiPicker = function toggleEmojiPicker() {
  const existing = document.getElementById('chatEmojiPicker');
  if (existing) {
    if (window.QNA._emojiPickerTimer) clearTimeout(window.QNA._emojiPickerTimer);
    existing.remove();
    return;
  }

  const bar = document.querySelector('.chat-input-bar');
  if (!bar) return;

  const EMOJIS = [
    '👍', '👌', '😀', '😂', '😍', '🙏', '❤️', '😢', '🔥', '🎉',
    '👏', '🙌', '💪', '✨', '🤝', '✅', '🚀', '💡', '📌', '🎯',
    '📈', '📰', '🔊', '🤩', '🥳', '🤔', '😎', '🙈', '💖', '⚡'
  ];
  const picker = document.createElement('div');
  picker.id = 'chatEmojiPicker';
  picker.className = 'chat-emoji-picker';

  const resetAutoHide = () => {
    if (window.QNA._emojiPickerTimer) clearTimeout(window.QNA._emojiPickerTimer);
    window.QNA._emojiPickerTimer = setTimeout(() => {
      const p = document.getElementById('chatEmojiPicker');
      if (p) p.remove();
    }, 5000);
  };

  EMOJIS.forEach(emoji => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'chat-emoji-item';
    item.textContent = emoji;
    item.addEventListener('click', () => {
      const input = document.getElementById('chatTextInput');
      if (!input) return;
      const start = typeof input.selectionStart === 'number' ? input.selectionStart : input.value.length;
      const end = typeof input.selectionEnd === 'number' ? input.selectionEnd : input.value.length;
      input.value = input.value.slice(0, start) + emoji + input.value.slice(end);
      const pos = start + emoji.length;
      input.focus();
      try { input.setSelectionRange(pos, pos); } catch (_) { /* ignore */ }
      resetAutoHide();
    });
    picker.appendChild(item);
  });

  bar.appendChild(picker);
  resetAutoHide();
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/toggle-emoji-picker.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Accept only same-origin, root-relative attachment paths for chat images/voice.
// Blocks javascript:, data:, and remote URLs that a crafted chat:message could
// carry in its `url` field (defense in depth; the server only ever issues
// /api/chat/attachments/... paths).
window.QNA.isSafeChatUrl = function isSafeChatUrl(url) {
  const u = String(url || '');
  return u.startsWith('/') && !u.startsWith('//');
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/is-safe-chat-url.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Display label for a message's sender. Admin messages always show as
// the localized support identity to editors and in the admin's
// own view; editor messages show the editor's stored name.
window.QNA.resolveChatSenderLabel = function resolveChatSenderLabel(message) {
  if (message && message.senderRole === 'admin') {
    return window.QNA.getChatText('supportIdentity');
  }
  return (message && message.senderName) || window.QNA.getChatText('editor');
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/resolve-chat-sender-label.js:", qnaErr); }
;try {
// The chat widget follows the *interface* language, not the post-text language.
//
// That distinction matters: the post-text toggle decides which script a news
// post is written in, while the chat is a conversation between colleagues about
// the tool itself. An editor writing an English post is not necessarily
// chatting in English, so the chat reads qnaEditorLang rather than
// qnaContentLang.
//
// The widget is installed inside the main editor page, so it shares that page's
// localStorage and needs no plumbing from the editor to know the language.
window.QNA = window.QNA || {};

window.QNA.getChatUiLanguage = function getChatUiLanguage() {
  try {
    return localStorage.getItem('qnaEditorLang') === 'en' ? 'en' : 'ar';
  } catch (_) {
    return 'ar';
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/get-chat-ui-language.js:", qnaErr); }
;try {
// Every user-facing string in the chat widget, in both languages.
//
// The widget had none of this: 21 strings were hard-coded in Arabic across 10
// files, so an editor on the English interface got an entirely Arabic chat
// panel. Keeping them in one table means a new string cannot be added in only
// one language without it being obvious here.
//
// The support identity deliberately keeps the same shape in both languages so
// editors recognise who they are talking to regardless of interface.
window.QNA = window.QNA || {};

window.QNA.getChatText = function getChatText(key) {
  const STRINGS = {
    ar: {
      conversations: 'المحادثات',
      supportIdentity: 'الدعم الفني / حسن العبيدي',
      editor: 'محرر',
      typing: 'يكتب…',
      messagePlaceholder: 'اكتب رسالة...',
      searchEditor: 'ابحث عن محرر...',
      noEditors: 'لا يوجد محررون',
      startNewChat: 'بدء محادثة جديدة',
      imageMessage: '📷 صورة',
      voiceMessage: '🎤 رسالة صوتية',
      newMessage: 'رسالة جديدة',
      close: 'إغلاق',
      deleteMessage: 'حذف الرسالة',
      delete: 'حذف',
      confirmDeleteMessage: 'حذف هذه الرسالة؟',
      download: '⬇ تنزيل',
      recording: 'جاري التسجيل',
      chat: 'الدعم / مساعدة'
    },
    en: {
      conversations: 'Conversations',
      supportIdentity: 'Technical Support / Hasan Al-Obaidi',
      editor: 'Editor',
      typing: 'typing…',
      messagePlaceholder: 'Write a message...',
      searchEditor: 'Search for an editor...',
      noEditors: 'No editors found',
      startNewChat: 'Start a new conversation',
      imageMessage: '📷 Image',
      voiceMessage: '🎤 Voice message',
      newMessage: 'New message',
      close: 'Close',
      deleteMessage: 'Delete message',
      delete: 'Delete',
      confirmDeleteMessage: 'Delete this message?',
      download: '⬇ Download',
      recording: 'Recording',
      chat: 'Support'
    }
  };

  const lang = window.QNA.getChatUiLanguage();
  return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/get-chat-text.js:", qnaErr); }
;try {
// Retranslates a chat window that is already on screen.
//
// The window's markup is built once, when the widget is installed, so switching
// the interface language afterwards would otherwise leave the header, the
// typing indicator and the input placeholders in the previous language until a
// reload. Newly rendered windows pick the language up on their own; this exists
// only for the one already in the DOM.
//
// Only the fixed furniture is touched. Messages are never retranslated - they
// are what people actually said, in whatever language they said it.
window.QNA = window.QNA || {};

window.QNA.applyChatLanguage = function applyChatLanguage() {
  const t = window.QNA.getChatText;
  if (!t) return;

  const btnText = document.getElementById('chatWidgetButtonText');
  if (btnText) btnText.textContent = t('chat');
  const btn = document.getElementById('chatWidgetButton');
  if (btn) btn.setAttribute('aria-label', t('chat'));

  const win = document.getElementById('chatWindow');
  if (!win) return;

  const isAdmin = !!document.getElementById('chatThreadSidebar');

  const title = win.querySelector('.chat-window-title');
  if (title) title.textContent = isAdmin ? t('conversations') : t('supportIdentity');

  const typing = document.getElementById('chatTypingIndicator');
  if (typing) typing.textContent = t('typing');

  const input = document.getElementById('chatTextInput');
  if (input) input.placeholder = t('messagePlaceholder');

  const search = document.getElementById('chatRecipientSearch');
  if (search) search.placeholder = t('searchEditor');
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/apply-chat-language.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// True when a text message is nothing but emoji (plus whitespace) — used to
// render such messages at a larger size, WhatsApp-style. Strips whitespace,
// ZWJ, variation selectors, skin-tone and regional-indicator modifiers, and all
// pictographic characters; if nothing remains and at least one emoji was
// present, it's emoji-only.
window.QNA.isEmojiOnlyText = function isEmojiOnlyText(text) {
  const t = String(text || '').trim();
  if (!t) return false;
  if (!/\p{Extended_Pictographic}/u.test(t)) return false;
  const stripped = t
    .replace(/[\s‍️\u{1F3FB}-\u{1F3FF}\u{1F1E6}-\u{1F1FF}]/gu, '')
    .replace(/\p{Extended_Pictographic}/gu, '');
  return stripped.length === 0;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/is-emoji-only-text.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Ask the server to delete a message. threadId is taken from the message itself;
// the server re-checks permissions and isolation (a non-admin can only delete
// their own message in their own thread), so this is only a request.
window.QNA.deleteChatMessage = function deleteChatMessage(messageId, threadId) {
  const socket = window.QNA.chatSocket;
  if (!socket || !messageId) return;
  if (!window.confirm(window.QNA.getChatText('confirmDeleteMessage'))) return;
  socket.emit('chat:delete', { messageId, threadId });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/delete-chat-message.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Remove a deleted message's bubble from the DOM when the server broadcasts
// chat:deleted. Message ids are server-generated UUIDs, so the attribute
// selector is safe.
window.QNA.handleChatDeletedEvent = function handleChatDeletedEvent(data) {
  if (!data || !data.messageId) return;
  const el = document.querySelector(`[data-message-id="${data.messageId}"]`);
  if (el && el.parentNode) el.parentNode.removeChild(el);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/handle-chat-deleted-event.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// A small delete (trash) button for a message bubble. Wired to request deletion
// of this message; the server enforces who may actually delete it.
window.QNA.renderMessageDeleteButton = function renderMessageDeleteButton(message) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'chat-bubble-delete';
  btn.setAttribute('aria-label', window.QNA.getChatText('deleteMessage'));
  btn.title = window.QNA.getChatText('delete');
  btn.textContent = '🗑';
  btn.addEventListener('click', () => window.QNA.deleteChatMessage(message.id, message.threadId));
  return btn;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/render-message-delete-button.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// A small "download" link for an image message. Uses the download attribute so
// the browser saves the file rather than navigating. Opens in a new tab as a
// fallback for cross-origin cases where download is ignored.
window.QNA.renderImageDownloadButton = function renderImageDownloadButton(url) {
  const link = document.createElement('a');
  link.className = 'chat-bubble-image-download';
  link.href = url;
  link.download = '';
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = window.QNA.getChatText('download');
  return link;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/render-image-download-button.js:", qnaErr); }
;try {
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

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/open-chat-image-lightbox.js:", qnaErr); }
;try {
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

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/append-chat-message-to-dom.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.sendChatTextMessage = function sendChatTextMessage(text, activeThreadId) {
  let socket = window.QNA.chatSocket;
  if (!socket && typeof window.QNA.createChatSocketConnection === 'function') {
    socket = window.QNA.createChatSocketConnection();
  }
  const content = String(text || '').trim();
  if (!socket || !content) return;
  const tempId = `tmp_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  socket.emit('chat:message', { type: 'text', content, threadId: activeThreadId, tempId }, () => {});
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/send-chat-text-message.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.uploadChatAttachment = async function uploadChatAttachment(blob, filename, activeThreadId) {
  const formData = new FormData();
  formData.append('attachment', blob, filename);
  if (activeThreadId) formData.append('threadId', activeThreadId);
  const response = await fetch('/api/chat/upload', {
    method: 'POST',
    credentials: 'same-origin',
    body: formData
  });
  if (!response.ok) throw new Error('upload failed');
  return response.json();
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/upload-chat-attachment.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.handleChatImageInputChange = async function handleChatImageInputChange(event, activeThreadId) {
  const file = event.target.files && event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    const uploaded = await window.QNA.uploadChatAttachment(file, file.name, activeThreadId);
    const socket = window.QNA.chatSocket;
    socket.emit('chat:message', {
      type: 'image',
      url: uploaded.url,
      mimeType: uploaded.mimeType,
      size: uploaded.size,
      threadId: activeThreadId
    }, () => {});
  } catch (err) {
    console.error('chat image upload failed', err);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/handle-chat-image-input-change.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};
window.QNA._chatVoiceRecorder = null;

window.QNA.startVoiceRecording = async function startVoiceRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const recorder = new MediaRecorder(stream);
  const chunks = [];
  recorder.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  recorder.start();
  window.QNA._chatVoiceRecorder = { recorder, chunks, stream, startedAt: Date.now() };
  return window.QNA._chatVoiceRecorder;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/start-voice-recording.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.stopVoiceRecording = function stopVoiceRecording(activeThreadId) {
  const handle = window.QNA._chatVoiceRecorder;
  if (!handle) return Promise.resolve(null);
  return new Promise(resolve => {
    handle.recorder.onstop = async () => {
      const durationMs = Date.now() - handle.startedAt;
      const blob = new Blob(handle.chunks, { type: 'audio/webm' });
      handle.stream.getTracks().forEach(track => track.stop());
      window.QNA._chatVoiceRecorder = null;
      try {
        const uploaded = await window.QNA.uploadChatAttachment(blob, 'voice-message.webm', activeThreadId);
        const socket = window.QNA.chatSocket;
        socket.emit('chat:message', {
          type: 'voice',
          url: uploaded.url,
          mimeType: uploaded.mimeType,
          size: uploaded.size,
          durationMs,
          threadId: activeThreadId
        }, () => {});
      } catch (err) {
        console.error('chat voice upload failed', err);
      }
      resolve(null);
    };
    handle.recorder.stop();
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/stop-voice-recording.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Show a live "recording…" indicator with an elapsed mm:ss timer inside the
// chat input bar, so the user can tell recording is active (tap mic again to
// stop and send). State is kept on window.QNA._voiceIndicator.
window.QNA.showVoiceRecordingIndicator = function showVoiceRecordingIndicator() {
  const inputBar = document.querySelector('.chat-input-bar');
  if (!inputBar) return;
  let el = document.getElementById('chatVoiceIndicator');
  if (!el) {
    el = document.createElement('div');
    el.id = 'chatVoiceIndicator';
    el.className = 'chat-voice-indicator';
    inputBar.appendChild(el);
  }
  const startedAt = Date.now();
  const render = () => {
    const s = Math.floor((Date.now() - startedAt) / 1000);
    const mm = String(Math.floor(s / 60)).padStart(1, '0');
    const ss = String(s % 60).padStart(2, '0');
    el.innerHTML = `<span class="chat-voice-indicator-dot"></span>${window.QNA.getChatText('recording')} ${mm}:${ss}`;
  };
  render();
  const timer = window.setInterval(render, 500);
  window.QNA._voiceIndicator = { el, timer };
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/show-voice-recording-indicator.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Stop the recording timer and remove the "recording…" indicator element.
window.QNA.hideVoiceRecordingIndicator = function hideVoiceRecordingIndicator() {
  const state = window.QNA._voiceIndicator;
  if (!state) return;
  if (state.timer) window.clearInterval(state.timer);
  if (state.el && state.el.parentNode) state.el.parentNode.removeChild(state.el);
  window.QNA._voiceIndicator = null;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/hide-voice-recording-indicator.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Mirror the unread count into the browser tab title, e.g. "(3) QNA Editor".
// The original title is captured once so it can be restored when count hits 0.
window.QNA.updateBrowserTabUnread = function updateBrowserTabUnread(count) {
  if (window.QNA._baseTitle === undefined) {
    window.QNA._baseTitle = document.title.replace(/^\(\d+\+?\)\s*/, '');
  }
  const base = window.QNA._baseTitle;
  const n = Number(count) || 0;
  document.title = n > 0 ? `(${n > 99 ? '99+' : n}) ${base}` : base;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/update-browser-tab-unread.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Toggle the "new message" pulse animation on the floating chat button. Adds the
// animation class when there are unread messages, removes it when the count is 0.
window.QNA.toggleChatButtonAlert = function toggleChatButtonAlert(hasUnread) {
  const button = document.getElementById('chatWidgetButton');
  if (!button) return;
  button.classList.toggle('chat-widget-button--alert', !!hasUnread);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/toggle-chat-button-alert.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.updateChatUnreadBadge = function updateChatUnreadBadge(count) {
  const badge = document.getElementById('chatUnreadBadge');
  if (!badge) return;
  const n = Number(count) || 0;
  badge.textContent = n > 99 ? '99+' : String(n);
  badge.hidden = n <= 0;
  if (typeof window.QNA.updateBrowserTabUnread === 'function') {
    window.QNA.updateBrowserTabUnread(n);
  }
  if (typeof window.QNA.toggleChatButtonAlert === 'function') {
    window.QNA.toggleChatButtonAlert(n > 0);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/update-chat-unread-badge.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Fetch the current unread count once on page load so the chat bubble + tab
// title reflect messages that arrived while the user was away — without needing
// to open the chat window first. Admin: total across all threads. User: their
// own thread's unread. Both routes end at updateChatUnreadBadge, which also
// updates the browser tab title.
window.QNA.initChatUnreadBadge = async function initChatUnreadBadge(ctx) {
  try {
    let unreadCount = 0;
    if (ctx && ctx.isAdmin) {
      const threads = await window.QNA.fetchChatThreads();
      unreadCount = Array.isArray(threads) ? threads.reduce((sum, t) => sum + (t.unreadCountForAdmin || 0), 0) : 0;
      window.QNA.updateChatUnreadBadge(unreadCount);
    } else {
      const data = await window.QNA.fetchChatHistory();
      unreadCount = data ? (data.unreadCount || 0) : 0;
      window.QNA.updateChatUnreadBadge(unreadCount);
    }

  } catch (err) {
    if (err && err.name === 'AbortError') return;
    console.warn('chat initial unread load deferred', err && err.message ? err.message : err);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/init-chat-unread-badge.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Short two-tone chime for an incoming chat message, synthesized with WebAudio
// so no audio asset is needed. A single AudioContext is reused. Browsers may
// block audio until the user has interacted with the page; failures are ignored.
window.QNA.playChatNotificationSound = function playChatNotificationSound() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!window.QNA._chatAudioCtx) window.QNA._chatAudioCtx = new Ctx();
    const ctx = window.QNA._chatAudioCtx;
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
    const now = ctx.currentTime;
    [880, 1174].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = now + i * 0.14;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.14);
    });
  } catch (err) {
    // audio is best-effort
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/play-chat-notification-sound.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Ask for browser desktop-notification permission once (only if not already
// decided). Safe to call when the Notification API is unavailable.
window.QNA.requestNotificationPermission = function requestNotificationPermission() {
  try {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }
  } catch (err) {
    // ignore
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/request-notification-permission.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Show a browser desktop notification for an incoming chat message when
// permission is granted. `label` is the resolved sender label; the body is a
// short preview based on message type. Clicking focuses this window.
window.QNA.showDesktopNotification = function showDesktopNotification(message, label) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    let body;
    if (message.type === 'image') body = window.QNA.getChatText('imageMessage');
    else if (message.type === 'voice') body = window.QNA.getChatText('voiceMessage');
    else body = String(message.content || '').slice(0, 120);
    const n = new Notification(label || window.QNA.getChatText('newMessage'), {
      body,
      tag: `chat-${message.threadId || ''}`,
      icon: '/sos-qna-editor/public/favicon.ico'
    });
    n.onclick = () => {
      window.focus();
      n.close();
    };
  } catch (err) {
    // notifications are best-effort
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/show-desktop-notification.js:", qnaErr); }
;try {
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

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/show-chat-message-preview.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

function autoOpenChatOnIncomingMessage(message, isFromOther) {
  if (!isFromOther || (window.QNA && window.QNA.disableChatAutoOpen)) return;

  const win = document.getElementById('chatWindow');
  const isClosed = !win || win.hidden || win.classList.contains('chat-window--minimized');

  if (isClosed) {
    if (typeof window.QNA.openChat === 'function') {
      window.QNA.openChat();
    } else if (typeof window.QNA.toggleChatWindow === 'function') {
      window.QNA.toggleChatWindow('open');
      if (typeof window.QNA.positionChatWindowToButton === 'function') {
        window.QNA.positionChatWindowToButton();
      }
      if (typeof window.QNA.scrollChatToBottom === 'function') {
        window.QNA.scrollChatToBottom();
      }
    }

    if (typeof window.QNA.playChatNotificationSound === 'function') {
      window.QNA.playChatNotificationSound();
    }
  }
}

window.QNA.autoOpenChatOnIncomingMessage = autoOpenChatOnIncomingMessage;

;if (typeof autoOpenChatOnIncomingMessage === 'function' && typeof window !== 'undefined' && !Object.prototype.hasOwnProperty.call(window, 'autoOpenChatOnIncomingMessage')) window.autoOpenChatOnIncomingMessage = autoOpenChatOnIncomingMessage; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/auto-open-chat-on-incoming-message.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.handleIncomingChatMessageEvent = function handleIncomingChatMessageEvent(message, ctx) {
  const isAdmin = ctx.isAdmin;
  const relevantThread = ctx.getActiveThreadId();
  const win = document.getElementById('chatWindow');
  const isOpenAndVisible = win && !win.hidden && !win.classList.contains('chat-window--minimized');

  if (isAdmin && typeof window.QNA.updateThreadSidebarUnreadBadges === 'function') {
    window.QNA.updateThreadSidebarUnreadBadges();
  }

  const belongsToActiveView = isAdmin ? message.threadId === relevantThread : true;
  if (belongsToActiveView) {
    window.QNA.appendChatMessageToDom(message, isAdmin ? 'admin' : 'user');
  }

  const currentEmail = (window.QNA && window.QNA.editorProfile && window.QNA.editorProfile.email) || '';
  const currentName = (window.QNA && window.QNA.editorProfile && window.QNA.editorProfile.name) || '';
  const senderEmail = message ? (message.senderEmail || '') : '';
  const senderName = message ? (message.senderName || '') : '';

  let isFromOther = false;
  if (senderEmail && currentEmail) {
    isFromOther = senderEmail.toLowerCase() !== currentEmail.toLowerCase();
  } else if (senderName && currentName) {
    isFromOther = senderName !== currentName;
  } else {
    isFromOther = isAdmin ? (message.senderRole === 'user' || message.senderRole === 'editor') : (message.senderRole === 'admin' || message.senderRole !== (ctx && ctx.role));
  }

  if (isFromOther && typeof window.QNA.autoOpenChatOnIncomingMessage === 'function') {
    window.QNA.autoOpenChatOnIncomingMessage(message, isFromOther);
  }
  if (isFromOther && isOpenAndVisible && belongsToActiveView && relevantThread &&
      typeof window.QNA.markChatThreadRead === 'function') {
    window.QNA.markChatThreadRead(relevantThread);
  }
  if (isFromOther && (!isOpenAndVisible || !belongsToActiveView) && !isAdmin) {
    const badge = document.getElementById('chatUnreadBadge');
    const current = badge && !badge.hidden ? (parseInt(badge.textContent, 10) || 0) : 0;
    window.QNA.updateChatUnreadBadge(current + 1);
  }

  const shouldAlert = isFromOther && (document.hidden || !isOpenAndVisible || !belongsToActiveView);
  if (shouldAlert) {
    if (typeof window.QNA.playChatNotificationSound === 'function') {
      window.QNA.playChatNotificationSound();
    }
    if (typeof window.QNA.showDesktopNotification === 'function') {
      const label = typeof window.QNA.resolveChatSenderLabel === 'function'
        ? window.QNA.resolveChatSenderLabel(message)
        : '';
      window.QNA.showDesktopNotification(message, label);
    }
    if (typeof window.QNA.showChatMessagePreview === 'function') {
      window.QNA.showChatMessagePreview(message);
    }
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/handle-incoming-chat-message-event.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.handleChatReconnect = async function handleChatReconnect(ctx) {
  try {
    const threadId = ctx.isAdmin ? ctx.getActiveThreadId() : null;
    if (ctx.isAdmin && !threadId) return;
    const data = await window.QNA.fetchChatHistory(threadId);
    const list = document.getElementById('chatMessageList');
    if (list) list.innerHTML = '';
    data.messages.forEach(m => window.QNA.appendChatMessageToDom(m, ctx.isAdmin ? 'admin' : 'user'));
  } catch (err) {
    console.error('chat reconnect history reload failed', err);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/handle-chat-reconnect.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.markChatThreadRead = function markChatThreadRead(activeThreadId) {
  const socket = window.QNA.chatSocket;
  if (socket && activeThreadId) {
    socket.emit('chat:read', { threadId: activeThreadId });
  }
  if (activeThreadId && typeof window.QNA.isChatAdminViewer === 'function' && !window.QNA.isChatAdminViewer()) {
    window.QNA.updateChatUnreadBadge(0);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/mark-chat-thread-read.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Restore read receipts (✓✓) after a history load: every own message up to and
// including the other party's last-read message id (seenUpToId) is marked seen.
// This makes receipts persist across refreshes, not just from live chat:seen.
window.QNA.applySeenReceipts = function applySeenReceipts(messages, seenUpToId) {
  if (!seenUpToId || !Array.isArray(messages)) return;
  const idx = messages.findIndex(m => m.id === seenUpToId);
  if (idx === -1) return;
  for (let i = 0; i <= idx; i++) {
    const bubble = document.querySelector(
      `#chatMessageList .chat-bubble--own[data-message-id="${messages[i].id}"] .chat-bubble-status`
    );
    if (bubble) {
      bubble.textContent = '✓✓';
      bubble.classList.add('chat-bubble-status--seen');
    }
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/apply-seen-receipts.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Keep the chat live without a page refresh. Refreshes unread badges, and if the
// window is open, appends any messages that arrived since the last render
// (append-only by message id, so scroll/typing/receipts are preserved). Called
// on (re)connect, when the tab becomes visible, and on a short poll — a safety
// net over the live socket events, important on free-tier hosts that sleep and
// drop the socket.
window.QNA.resyncChat = async function resyncChat(ctx) {
  try {
    if (ctx && ctx.isAdmin) {
      if (typeof window.QNA.updateThreadSidebarUnreadBadges === 'function') {
        window.QNA.updateThreadSidebarUnreadBadges();
      }
    } else if (typeof window.QNA.initChatUnreadBadge === 'function') {
      window.QNA.initChatUnreadBadge(ctx);
    }

    const win = document.getElementById('chatWindow');
    if (!win || win.hidden) return;

    const threadId = ctx && ctx.isAdmin ? ctx.getActiveThreadId() : null;
    if (ctx && ctx.isAdmin && !threadId) return;

    const data = await window.QNA.fetchChatHistory(threadId);
    const list = document.getElementById('chatMessageList');
    if (!list || !data || !Array.isArray(data.messages)) return;

    const shown = new Set(
      Array.from(list.querySelectorAll('[data-message-id]')).map(el => el.dataset.messageId)
    );
    let appended = false;
    data.messages.forEach(m => {
      if (!shown.has(m.id)) {
        window.QNA.appendChatMessageToDom(m, ctx && ctx.isAdmin ? 'admin' : 'user');
        appended = true;
      }
    });

    if (typeof window.QNA.applySeenReceipts === 'function') {
      window.QNA.applySeenReceipts(data.messages, data.seenUpToId);
    }
    if (appended) {
      if (typeof window.QNA.scrollChatToBottom === 'function') window.QNA.scrollChatToBottom();
      if (typeof window.QNA.markChatThreadRead === 'function') window.QNA.markChatThreadRead(threadId);
    }
  } catch (err) {
    /* best-effort resync */
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/resync-chat.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.fetchChatThreads = async function fetchChatThreads() {
  if (window.QNA._chatThreadsInFlight) {
    return window.QNA._chatThreadsInFlight;
  }
  const runPromise = (async () => {
    let response = await fetch('/api/chat/threads', { credentials: 'same-origin' });
    if ((response.status === 401 || response.status === 403)
      && window.QNA
      && typeof window.QNA.autoReauthenticateEditorProfile === 'function') {
      try {
        const reauthed = await window.QNA.autoReauthenticateEditorProfile();
        if (reauthed) {
          response = await fetch('/api/chat/threads', { credentials: 'same-origin' });
        }
      } catch (_) {}
    }
    if (response.status === 401 || response.status === 403) {
      return [];
    }
    if (!response.ok) throw new Error('failed to load chat threads');
    const data = await response.json();
    return data.threads || [];
  })().finally(() => {
    if (window.QNA && window.QNA._chatThreadsInFlight === runPromise) {
      window.QNA._chatThreadsInFlight = null;
    }
  });
  window.QNA._chatThreadsInFlight = runPromise;
  return runPromise;
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/admin/fetch-chat-threads.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Admin-only: fetch every registered editor the admin can start a chat with.
window.QNA.fetchChatRecipients = async function fetchChatRecipients() {
  const response = await fetch('/api/chat/recipients', { credentials: 'same-origin' });
  if (!response.ok) throw new Error('failed to load chat recipients');
  const data = await response.json();
  return data.recipients || [];
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/admin/fetch-chat-recipients.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Merge existing conversation threads with the full recipient (editor) list
// into one deduped, ordered array keyed by threadId. Existing threads keep
// their last-message preview / unread badge; editors with no thread yet appear
// as fresh, zero-unread entries so the admin can start a conversation.
// Ordering: threads that have activity first (most recent last-message on top),
// then never-messaged editors by name.
window.QNA.buildChatSidebarEntries = function buildChatSidebarEntries(threads, recipients) {
  const byId = new Map();

  (recipients || []).forEach(r => {
    byId.set(r.threadId, {
      threadId: r.threadId,
      name: r.name || r.email || r.threadId,
      email: r.email || '',
      lastMessage: '',
      lastMessageAt: '',
      unreadCountForAdmin: 0,
      hasThread: false
    });
  });

  (threads || []).forEach(t => {
    const existing = byId.get(t.threadId) || {};
    byId.set(t.threadId, {
      threadId: t.threadId,
      name: existing.name || t.userName || t.userEmail || t.threadId,
      email: existing.email || t.userEmail || '',
      lastMessage: t.lastMessage || '',
      lastMessageAt: t.lastMessageAt || '',
      unreadCountForAdmin: t.unreadCountForAdmin || 0,
      hasThread: true
    });
  });

  return Array.from(byId.values()).sort((a, b) => {
    if (a.hasThread !== b.hasThread) return a.hasThread ? -1 : 1;
    if (a.hasThread && b.hasThread) return String(b.lastMessageAt).localeCompare(String(a.lastMessageAt));
    return String(a.name).localeCompare(String(b.name), 'ar');
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/admin/build-chat-sidebar-entries.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Case-insensitive filter of sidebar entries by editor name or email.
// Empty/blank query returns the list unchanged.
window.QNA.filterChatSidebarEntries = function filterChatSidebarEntries(entries, query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return entries || [];
  return (entries || []).filter(entry => {
    const name = String(entry.name || '').toLowerCase();
    const email = String(entry.email || '').toLowerCase();
    return name.includes(q) || email.includes(q);
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/admin/filter-chat-sidebar-entries.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.selectChatThread = async function selectChatThread(threadId, onSelectThread, displayName) {
  document.querySelectorAll('.chat-thread-row').forEach(row => {
    const isTarget = row.dataset.threadId === threadId;
    row.classList.toggle('chat-thread-row--active', isTarget);
    if (isTarget) {
      const badge = row.querySelector('.chat-thread-row-badge');
      if (badge) {
        badge.textContent = '';
        badge.hidden = true;
      }
    }
  });
  const label = document.getElementById('chatActiveRecipient');
  if (label) label.textContent = displayName || '';
  const list = document.getElementById('chatMessageList');
  if (list) list.innerHTML = '';
  onSelectThread(threadId);
  try {
    const data = await window.QNA.fetchChatHistory(threadId);
    data.messages.forEach(m => window.QNA.appendChatMessageToDom(m, 'admin'));
    if (typeof window.QNA.applySeenReceipts === 'function') window.QNA.applySeenReceipts(data.messages, data.seenUpToId);
    if (typeof window.QNA.scrollChatToBottom === 'function') window.QNA.scrollChatToBottom();
    const win = document.getElementById('chatWindow');
    if (win && !win.hidden && !win.classList.contains('chat-window--minimized')) {
      window.QNA.markChatThreadRead(threadId);
    }
  } catch (err) {
    console.error('chat thread history load failed', err);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/admin/select-chat-thread.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Admin sidebar: a search box plus a unified list of every editor. Existing
// conversations show their last-message preview and unread badge; editors the
// admin has never messaged appear as fresh entries so a conversation can be
// started with anyone. Filtering is client-side over the already-fetched list.
window.QNA.renderChatThreadSidebar = async function renderChatThreadSidebar(ctx, onSelectThread) {
  const sidebar = document.getElementById('chatThreadSidebar');
  if (!sidebar) return;

  sidebar.innerHTML = `
    <div class="chat-recipient-search-wrap">
      <input id="chatRecipientSearch" type="text" class="chat-recipient-search"
             placeholder="${window.QNA.getChatText('searchEditor')}" autocomplete="off">
    </div>
    <div id="chatThreadList" class="chat-thread-list"></div>`;

  const listEl = document.getElementById('chatThreadList');
  const searchEl = document.getElementById('chatRecipientSearch');

  let threads = [];
  let recipients = [];
  try {
    [threads, recipients] = await Promise.all([
      window.QNA.fetchChatThreads(),
      window.QNA.fetchChatRecipients()
    ]);
  } catch (err) {
    console.error('chat sidebar load failed', err);
  }

  const entries = window.QNA.buildChatSidebarEntries(threads, recipients);
  window.QNA._chatSidebarEntries = entries;

  const renderRows = list => {
    listEl.innerHTML = '';
    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'chat-thread-empty';
      empty.textContent = window.QNA.getChatText('noEditors');
      listEl.appendChild(empty);
      return;
    }
    list.forEach(entry => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'chat-thread-row' + (entry.hasThread ? '' : ' chat-thread-row--new');
      row.dataset.threadId = entry.threadId;

      // Build with textContent, never innerHTML: entry.name / lastMessage are
      // user-supplied, so interpolating them into HTML would be a stored XSS.
      const nameEl = document.createElement('span');
      nameEl.className = 'chat-thread-row-name';
      nameEl.textContent = entry.name || '';

      const previewEl = document.createElement('span');
      previewEl.className = 'chat-thread-row-preview';
      previewEl.textContent = entry.lastMessage || (entry.hasThread ? '' : window.QNA.getChatText('startNewChat'));

      const badgeEl = document.createElement('span');
      badgeEl.className = 'chat-thread-row-badge';
      badgeEl.hidden = !entry.unreadCountForAdmin;
      badgeEl.textContent = entry.unreadCountForAdmin || '';

      row.appendChild(nameEl);
      row.appendChild(previewEl);
      row.appendChild(badgeEl);
      row.addEventListener('click', () => window.QNA.selectChatThread(entry.threadId, onSelectThread, entry.name));
      listEl.appendChild(row);
    });
  };

  renderRows(entries);

  if (searchEl) {
    searchEl.addEventListener('input', () => {
      const filtered = window.QNA.filterChatSidebarEntries(window.QNA._chatSidebarEntries || [], searchEl.value);
      renderRows(filtered);
    });
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/admin/render-chat-thread-sidebar.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

window.QNA.updateThreadSidebarUnreadBadges = async function updateThreadSidebarUnreadBadges() {
  const sidebar = document.getElementById('chatThreadSidebar');
  if (!sidebar) return;
  let threads;
  try {
    threads = await window.QNA.fetchChatThreads();
  } catch (err) {
    console.error('chat thread badge refresh failed', err);
    return;
  }
  const totalUnread = threads.reduce((sum, t) => sum + (t.unreadCountForAdmin || 0), 0);
  window.QNA.updateChatUnreadBadge(totalUnread);
  threads.forEach(thread => {
    const row = sidebar.querySelector(`.chat-thread-row[data-thread-id="${thread.threadId}"]`);
    if (!row) return;
    const badge = row.querySelector('.chat-thread-row-badge');
    if (!badge) return;
    badge.textContent = thread.unreadCountForAdmin || '';
    badge.hidden = !thread.unreadCountForAdmin;
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/admin/update-thread-sidebar-unread-badges.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Ensure the chat button stays permanently locked to the upper-right corner
// of the canvas preview container panel without any displacement or drifting.
// Clears any legacy drag coordinates and enforces lockChatButtonPosition.
window.QNA.placeChatButtonDefault = function placeChatButtonDefault() {
  try {
    localStorage.removeItem('qnaChatButtonPos2');
    localStorage.removeItem('qnaChatButtonPos');
  } catch (_) { /* ignore */ }

  const button = document.getElementById('chatWidgetButton');
  if (!button) return;

  if (typeof window.QNA.lockChatButtonPosition === 'function') {
    window.QNA.lockChatButtonPosition(button);
  } else {
    button.style.position = 'absolute';
    button.style.top = '54px';
    button.style.right = '16px';
    button.style.left = 'auto';
    button.style.bottom = 'auto';
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/place-chat-button-default.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Tell the other side we're typing. Throttled to at most once per ~1.5s so we
// don't flood the socket while the user types. The server relays it to the
// matching thread (admin) or to the admin room (editor).
window.QNA.emitChatTyping = function emitChatTyping(threadId) {
  const socket = window.QNA.chatSocket;
  if (!socket) return;
  const now = Date.now();
  if (window.QNA._lastTypingEmit && now - window.QNA._lastTypingEmit < 1500) return;
  window.QNA._lastTypingEmit = now;
  socket.emit('chat:typing', { threadId });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/emit-chat-typing.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Show the "typing…" indicator when the other side is typing, auto-hiding after
// a short delay. For the admin, only show it for the currently open thread.
window.QNA.handleChatTypingEvent = function handleChatTypingEvent(data, ctx) {
  if (!data) return;
  if (ctx && ctx.isAdmin && data.threadId !== ctx.getActiveThreadId()) return;
  const el = document.getElementById('chatTypingIndicator');
  if (!el) return;
  el.hidden = false;
  if (window.QNA._typingHideTimer) clearTimeout(window.QNA._typingHideTimer);
  window.QNA._typingHideTimer = setTimeout(() => { el.hidden = true; }, 2500);
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/handle-chat-typing-event.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Read receipt: when the OTHER party has read the thread, mark all of my own
// visible messages as seen (✓✓). For the admin, only apply to the open thread.
window.QNA.handleChatSeenEvent = function handleChatSeenEvent(data, ctx) {
  if (!data) return;
  const viewerRole = ctx && ctx.isAdmin ? 'admin' : 'user';
  if (data.readerRole === viewerRole) return; // this is my own read, not a receipt
  if (ctx && ctx.isAdmin && data.threadId !== ctx.getActiveThreadId()) return;
  document.querySelectorAll('#chatMessageList .chat-bubble--own .chat-bubble-status').forEach(el => {
    el.textContent = '✓✓';
    el.classList.add('chat-bubble-status--seen');
  });
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/handle-chat-seen-event.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

// Single-function module: Notify all editor listeners that the editor profile is authenticated.
// Triggers chat widget installation and other profile-dependent UI components.
window.QNA.notifyProfileLoaded = function notifyProfileLoaded(profile) {
  const p = profile || window.QNA.editorProfile || {};
  if (!p.known) return;
  document.dispatchEvent(new CustomEvent('qna:profile-loaded', { detail: p }));
  if (typeof window.QNA.installChatWidget === 'function') {
    window.QNA.installChatWidget();
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/notify-profile-loaded.js:", qnaErr); }
;try {
window.QNA = window.QNA || {};

if (!window.QNA._chatWidgetProfileListenerInstalled && typeof document !== 'undefined') {
  window.QNA._chatWidgetProfileListenerInstalled = true;
  document.addEventListener('qna:profile-loaded', () => {
    const wasInstalled = Boolean(document.getElementById('chatWidgetButton'));
    if (typeof window.QNA.installChatWidget === 'function') {
      window.QNA.installChatWidget();
    }
    if (wasInstalled && window.QNA._chatWidgetCtx && typeof window.QNA.initChatUnreadBadge === 'function') {
      const nextIsAdmin = Boolean(
        typeof window.QNA.isChatAdminViewer === 'function' && window.QNA.isChatAdminViewer()
      );
      const prof = window.QNA.editorProfile || {};
      const nextKey = `${prof.email || prof.name || ''}|${nextIsAdmin}`;
      const ctx = window.QNA._chatWidgetCtx;
      ctx.isAdmin = nextIsAdmin;
      if (ctx.lastUnreadProfileKey === nextKey && Date.now() - (ctx.lastUnreadLoadedAt || 0) < 10000) {
        return;
      }
      ctx.lastUnreadProfileKey = nextKey;
      ctx.lastUnreadLoadedAt = Date.now();
      window.QNA.initChatUnreadBadge(ctx);
    }
  });
}

window.QNA.installChatWidget = function installChatWidget() {
  const profile = window.QNA.editorProfile || {};
  if (!profile.known || !profile.name) {
    setTimeout(() => {
      if (typeof window.QNA.installChatWidget === 'function') {
        window.QNA.installChatWidget();
      }
    }, 500);
    return;
  }
  if (document.getElementById('chatWidgetButton')) return;

  const isAdmin = window.QNA.isChatAdminViewer();
  let activeThreadId = null;
  const ctx = { isAdmin, getActiveThreadId: () => activeThreadId };
  window.QNA._chatWidgetCtx = ctx;

  window.QNA.renderChatWidgetButton();
  if (typeof window.QNA.makeChatButtonDraggable === 'function') {
    window.QNA.makeChatButtonDraggable(document.getElementById('chatWidgetButton'));
  }
  if (typeof window.QNA.placeChatButtonDefault === 'function') {
    window.QNA.placeChatButtonDefault();
    window.addEventListener('resize', () => {
      window.QNA.placeChatButtonDefault();
      if (typeof window.QNA.positionChatWindowToButton === 'function') window.QNA.positionChatWindowToButton();
    });
  }
  window.QNA.renderChatWindow(isAdmin);
  const socket = window.QNA.createChatSocketConnection();

  const openChat = () => {
    window.QNA.toggleChatWindow('open');
    if (!isAdmin) {
      activeThreadId = null;
      window.QNA.fetchChatHistory().then(data => {
        const win = document.getElementById('chatWindow');
        if (!win || win.hidden) return;
        activeThreadId = data.threadId;
        const list = document.getElementById('chatMessageList');
        if (list) list.innerHTML = '';
        data.messages.forEach(m => window.QNA.appendChatMessageToDom(m, 'user'));
        if (typeof window.QNA.applySeenReceipts === 'function') window.QNA.applySeenReceipts(data.messages, data.seenUpToId);
        if (typeof window.QNA.scrollChatToBottom === 'function') window.QNA.scrollChatToBottom();
        window.QNA.markChatThreadRead(activeThreadId);
      }).catch(err => console.error('chat history load failed', err));
    } else if (typeof window.QNA.renderChatThreadSidebar === 'function') {
      window.QNA.renderChatThreadSidebar(ctx, threadId => { activeThreadId = threadId; });
    }
    if (typeof window.QNA.positionChatWindowToButton === 'function') {
      window.QNA.positionChatWindowToButton();
    }
  };
  window.QNA.openChat = openChat;

  const toggleChatFromButton = () => {
    const win = document.getElementById('chatWindow');
    if (win && !win.hidden) {
      window.QNA.toggleChatWindow('close', activeThreadId);
    } else {
      openChat();
    }
  };

  document.getElementById('chatWidgetButton').addEventListener('click', toggleChatFromButton);
  document.getElementById('chatMinimizeBtn').addEventListener('click', () => {
    window.QNA.toggleChatWindow('minimize');
    if (typeof window.QNA.positionChatWindowToButton === 'function') {
      window.QNA.positionChatWindowToButton();
    }
  });
  document.getElementById('chatCloseBtn').addEventListener('click', () => window.QNA.toggleChatWindow('close', activeThreadId));

  let isRecording = false;
  const stopAndSendVoice = async () => {
    if (!isRecording) return;
    isRecording = false;
    const btn = document.getElementById('chatVoiceBtn');
    if (btn) btn.classList.remove('chat-input-icon-btn--recording');
    if (typeof window.QNA.hideVoiceRecordingIndicator === 'function') {
      window.QNA.hideVoiceRecordingIndicator();
    }
    await window.QNA.stopVoiceRecording(activeThreadId);
  };

  document.getElementById('chatSendBtn').addEventListener('click', () => {
    if (isRecording) {
      stopAndSendVoice();
      return;
    }
    const input = document.getElementById('chatTextInput');
    window.QNA.sendChatTextMessage(input.value, activeThreadId);
    input.value = '';
  });
  document.getElementById('chatTextInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      document.getElementById('chatSendBtn').click();
    }
  });
  document.getElementById('chatTextInput').addEventListener('input', () => {
    if (typeof window.QNA.emitChatTyping === 'function') window.QNA.emitChatTyping(activeThreadId);
  });
  document.getElementById('chatAttachBtn').addEventListener('click', () => {
    document.getElementById('chatImageInput').click();
  });
  document.getElementById('chatEmojiBtn').addEventListener('click', () => {
    if (typeof window.QNA.toggleEmojiPicker === 'function') window.QNA.toggleEmojiPicker();
  });
  document.getElementById('chatImageInput').addEventListener('change', e => window.QNA.handleChatImageInputChange(e, activeThreadId));

  document.getElementById('chatVoiceBtn').addEventListener('click', async () => {
    const btn = document.getElementById('chatVoiceBtn');
    if (!isRecording) {
      try {
        await window.QNA.startVoiceRecording();
        isRecording = true;
        btn.classList.add('chat-input-icon-btn--recording');
        if (typeof window.QNA.showVoiceRecordingIndicator === 'function') {
          window.QNA.showVoiceRecordingIndicator();
        }
      } catch (err) {
        console.error('mic permission failed', err);
      }
    } else {
      await stopAndSendVoice();
    }
  });

  socket.on('chat:message', message => window.QNA.handleIncomingChatMessageEvent(message, ctx));
  socket.on('chat:deleted', data => {
    if (typeof window.QNA.handleChatDeletedEvent === 'function') window.QNA.handleChatDeletedEvent(data);
  });
  socket.on('chat:typing', data => {
    if (typeof window.QNA.handleChatTypingEvent === 'function') window.QNA.handleChatTypingEvent(data, ctx);
  });
  socket.on('chat:seen', data => {
    if (typeof window.QNA.handleChatSeenEvent === 'function') window.QNA.handleChatSeenEvent(data, ctx);
  });
  socket.on('chat:unread-count', data => {
    if (isAdmin && typeof window.QNA.updateThreadSidebarUnreadBadges === 'function') {
      window.QNA.updateThreadSidebarUnreadBadges();
    } else if (!isAdmin) {
      const userUnread = data ? (data.unreadForUser || 0) : 0;
      window.QNA.updateChatUnreadBadge(userUnread);
    }
  });
  // Keep chat live without a refresh. 'connect' fires on the initial connect AND
  // after every reconnect (socket.io v4), so this resyncs whenever the socket
  // comes back (e.g. after a free-tier server sleep). Plus tab-focus and a short
  // poll as a safety net for any missed live event.
  const initialBadgeLoadedAt = Date.now();
  let sawInitialSocketConnect = false;
  const resync = () => { if (typeof window.QNA.resyncChat === 'function') window.QNA.resyncChat(ctx); };
  socket.on('connect', () => {
    // Skip redundant duplicate unread fetch on the initial socket handshake right after
    // initChatUnreadBadge(ctx) already fetched it; every reconnect still resyncs immediately.
    if (!sawInitialSocketConnect) {
      sawInitialSocketConnect = true;
      if (Date.now() - initialBadgeLoadedAt < 10000) return;
    }
    resync();
  });
  socket.on('reconnect', resync);
  socket.io.on('reconnect', resync);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && Date.now() - initialBadgeLoadedAt >= 10000) resync();
  });
  // v3.13.40 — bandwidth saver: safety-net poll every 60 s instead of 10 s (live socket events unchanged).
  setInterval(() => { if (!document.hidden && !(window.QNA.shouldSkipBackgroundCheck && window.QNA.shouldSkipBackgroundCheck('chat-resync', 60 * 1000))) resync(); }, 10000);

  if (typeof window.QNA.requestNotificationPermission === 'function') {
    window.QNA.requestNotificationPermission();
  }
  if (typeof window.QNA.initChatUnreadBadge === 'function') {
    ctx.lastUnreadProfileKey = `${profile.email || profile.name || ''}|${Boolean(isAdmin)}`;
    ctx.lastUnreadLoadedAt = Date.now();
    window.QNA.initChatUnreadBadge(ctx);
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get('openChat') === '1') {
    openChat();
    params.delete('openChat');
    const newUrl = window.location.pathname + (params.toString() ? `?${params.toString()}` : '');
    window.history.replaceState({}, '', newUrl);
  }
};

; } catch (qnaErr) { console.error("[QNA] Script error in /public/js/chat/install-chat-widget.js:", qnaErr); }
//# sourceMappingURL=/sos-qna-editor/public/__bundle/editor-features-6.js.map?v=998521092355