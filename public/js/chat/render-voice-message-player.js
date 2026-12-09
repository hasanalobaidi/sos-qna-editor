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
