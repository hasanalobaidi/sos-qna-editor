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
