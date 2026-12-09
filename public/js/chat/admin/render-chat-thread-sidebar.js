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
