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
