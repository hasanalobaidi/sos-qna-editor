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
