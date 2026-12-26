window.QNA = window.QNA || {};

// Stop the recording timer and remove the "recording…" indicator element.
window.QNA.hideVoiceRecordingIndicator = function hideVoiceRecordingIndicator() {
  const state = window.QNA._voiceIndicator;
  if (!state) return;
  if (state.timer) window.clearInterval(state.timer);
  if (state.el && state.el.parentNode) state.el.parentNode.removeChild(state.el);
  window.QNA._voiceIndicator = null;
};
