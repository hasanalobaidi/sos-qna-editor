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
