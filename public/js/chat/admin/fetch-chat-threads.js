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
