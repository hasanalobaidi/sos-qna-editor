window.QNA = window.QNA || {};

/**
 * installArchiveChatWidget
 * Initializes the chat widget inside the archive view with auto-open disabled,
 * so incoming messages do not open duplicate chat windows while editor is open.
 */
function installArchiveChatWidget() {
  window.QNA.disableChatAutoOpen = true;

  if (typeof window.QNA.renderArchiveChatButton === 'function') {
    window.QNA.renderArchiveChatButton();
  }

  const resolveProfile = () => {
    let p = window.QNA.editorProfile || {};
    if (!p.name) {
      try {
        const stored = JSON.parse(localStorage.getItem('qnaEditorProfile') || '{}');
        if (stored && stored.name) {
          p = { known: true, name: stored.name, email: stored.email || '', role: stored.role || 'editor', ip: stored.ip || '' };
          window.QNA.editorProfile = p;
        }
      } catch (_) {}
    }
    return p;
  };

  const initSocketAndHandlers = () => {
    const isAdmin = typeof window.QNA.isChatAdminViewer === 'function' ? window.QNA.isChatAdminViewer() : false;
    let activeThreadId = null;
    const ctx = { isAdmin, getActiveThreadId: () => activeThreadId };

    if (typeof window.QNA.renderChatWindow === 'function') {
      window.QNA.renderChatWindow(isAdmin);
    }

    const socket = typeof window.QNA.createChatSocketConnection === 'function'
      ? window.QNA.createChatSocketConnection()
      : null;

    const openChat = () => {
      if (typeof window.QNA.toggleChatWindow === 'function') {
        window.QNA.toggleChatWindow('open');
      }
      if (!isAdmin) {
        activeThreadId = null;
        if (typeof window.QNA.fetchChatHistory === 'function') {
          window.QNA.fetchChatHistory().then(data => {
            const win = document.getElementById('chatWindow');
            if (!win || win.hidden) return;
            activeThreadId = data.threadId;
            const list = document.getElementById('chatMessageList');
            if (list) list.innerHTML = '';
            if (Array.isArray(data.messages)) {
              data.messages.forEach(m => {
                if (typeof window.QNA.appendChatMessageToDom === 'function') {
                  window.QNA.appendChatMessageToDom(m, 'user');
                }
              });
            }
            if (typeof window.QNA.applySeenReceipts === 'function') {
              window.QNA.applySeenReceipts(data.messages, data.seenUpToId);
            }
            if (typeof window.QNA.scrollChatToBottom === 'function') {
              window.QNA.scrollChatToBottom();
            }
            if (typeof window.QNA.markChatThreadRead === 'function') {
              window.QNA.markChatThreadRead(activeThreadId);
            }
          }).catch(err => console.error('archive chat history load failed', err));
        }
      } else if (typeof window.QNA.renderChatThreadSidebar === 'function') {
        window.QNA.renderChatThreadSidebar(ctx, threadId => { activeThreadId = threadId; });
      }
      if (typeof window.QNA.positionChatWindowToButton === 'function') {
        window.QNA.positionChatWindowToButton();
      }
    };
    window.QNA.openChat = openChat;

    const btn = document.getElementById('chatWidgetButton');
    if (btn && !btn._chatClickBound) {
      btn._chatClickBound = true;
      btn.addEventListener('click', () => {
        const win = document.getElementById('chatWindow');
        if (win && !win.hidden) {
          if (typeof window.QNA.toggleChatWindow === 'function') window.QNA.toggleChatWindow('close', activeThreadId);
        } else {
          openChat();
        }
      });
    }

    const minBtn = document.getElementById('chatMinimizeBtn');
    if (minBtn && !minBtn._chatMinBound) {
      minBtn._chatMinBound = true;
      minBtn.addEventListener('click', () => {
        if (typeof window.QNA.toggleChatWindow === 'function') window.QNA.toggleChatWindow('minimize');
        if (typeof window.QNA.positionChatWindowToButton === 'function') window.QNA.positionChatWindowToButton();
      });
    }

    const closeBtn = document.getElementById('chatCloseBtn');
    if (closeBtn && !closeBtn._chatCloseBound) {
      closeBtn._chatCloseBound = true;
      closeBtn.addEventListener('click', () => {
        if (typeof window.QNA.toggleChatWindow === 'function') window.QNA.toggleChatWindow('close', activeThreadId);
      });
    }

    let isRecording = false;
    const stopAndSendVoice = async () => {
      if (!isRecording) return;
      isRecording = false;
      const voiceBtn = document.getElementById('chatVoiceBtn');
      if (voiceBtn) voiceBtn.classList.remove('chat-input-icon-btn--recording');
      if (typeof window.QNA.hideVoiceRecordingIndicator === 'function') {
        window.QNA.hideVoiceRecordingIndicator();
      }
      if (typeof window.QNA.stopVoiceRecording === 'function') {
        await window.QNA.stopVoiceRecording(activeThreadId);
      }
    };

    const sendBtn = document.getElementById('chatSendBtn');
    if (sendBtn && !sendBtn._chatSendBound) {
      sendBtn._chatSendBound = true;
      sendBtn.addEventListener('click', () => {
        if (isRecording) {
          stopAndSendVoice();
          return;
        }
        const input = document.getElementById('chatTextInput');
        if (input && typeof window.QNA.sendChatTextMessage === 'function') {
          window.QNA.sendChatTextMessage(input.value, activeThreadId);
          input.value = '';
        }
      });
    }

    const textInput = document.getElementById('chatTextInput');
    if (textInput && !textInput._chatKeyBound) {
      textInput._chatKeyBound = true;
      textInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          const s = document.getElementById('chatSendBtn');
          if (s) s.click();
        }
      });
      textInput.addEventListener('input', () => {
        if (typeof window.QNA.emitChatTyping === 'function') window.QNA.emitChatTyping(activeThreadId);
      });
    }

    const attachBtn = document.getElementById('chatAttachBtn');
    const imageInput = document.getElementById('chatImageInput');
    if (attachBtn && imageInput && !attachBtn._chatAttachBound) {
      attachBtn._chatAttachBound = true;
      attachBtn.addEventListener('click', () => imageInput.click());
      imageInput.addEventListener('change', e => {
        if (typeof window.QNA.handleChatImageInputChange === 'function') {
          window.QNA.handleChatImageInputChange(e, activeThreadId);
        }
      });
    }

    const emojiBtn = document.getElementById('chatEmojiBtn');
    if (emojiBtn && !emojiBtn._chatEmojiBound) {
      emojiBtn._chatEmojiBound = true;
      emojiBtn.addEventListener('click', () => {
        if (typeof window.QNA.toggleEmojiPicker === 'function') window.QNA.toggleEmojiPicker();
      });
    }

    const voiceBtn = document.getElementById('chatVoiceBtn');
    if (voiceBtn && !voiceBtn._chatVoiceBound) {
      voiceBtn._chatVoiceBound = true;
      voiceBtn.addEventListener('click', async () => {
        if (!isRecording) {
          try {
            if (typeof window.QNA.startVoiceRecording === 'function') {
              await window.QNA.startVoiceRecording();
              isRecording = true;
              voiceBtn.classList.add('chat-input-icon-btn--recording');
              if (typeof window.QNA.showVoiceRecordingIndicator === 'function') {
                window.QNA.showVoiceRecordingIndicator();
              }
            }
          } catch (err) {
            console.error('mic permission failed', err);
          }
        } else {
          await stopAndSendVoice();
        }
      });
    }

    if (socket && !socket._archiveChatListenersBound) {
      socket._archiveChatListenersBound = true;
      socket.on('chat:message', message => {
        if (typeof window.QNA.handleIncomingChatMessageEvent === 'function') {
          window.QNA.handleIncomingChatMessageEvent(message, ctx);
        }
      });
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
          if (typeof window.QNA.updateChatUnreadBadge === 'function') {
            window.QNA.updateChatUnreadBadge(userUnread);
          }
        }
      });

      const resync = () => { if (typeof window.QNA.resyncChat === 'function') window.QNA.resyncChat(ctx); };
      socket.on('connect', resync);
      socket.on('reconnect', resync);
      if (socket.io) socket.io.on('reconnect', resync);
    }

    if (typeof window.QNA.initChatUnreadBadge === 'function') {
      window.QNA.initChatUnreadBadge(ctx);
    }

    window.addEventListener('resize', () => {
      if (typeof window.QNA.positionChatWindowToButton === 'function') {
        window.QNA.positionChatWindowToButton();
      }
    });
  };

  const currentProfile = resolveProfile();
  if (currentProfile && currentProfile.name) {
    initSocketAndHandlers();
  } else {
    fetch('/api/editor')
      .then(r => r.ok ? r.json() : null)
      .then(prof => {
        if (prof && prof.name) {
          window.QNA.editorProfile = {
            known: true,
            name: prof.name,
            email: prof.email || '',
            role: prof.role || 'editor',
            ip: prof.ip || ''
          };
        }
        initSocketAndHandlers();
      })
      .catch(() => {
        initSocketAndHandlers();
      });
  }
}

window.QNA.installArchiveChatWidget = installArchiveChatWidget;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = installArchiveChatWidget;
}
