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
