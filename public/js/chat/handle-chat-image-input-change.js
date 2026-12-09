window.QNA = window.QNA || {};

window.QNA.handleChatImageInputChange = async function handleChatImageInputChange(event, activeThreadId) {
  const file = event.target.files && event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    const uploaded = await window.QNA.uploadChatAttachment(file, file.name, activeThreadId);
    const socket = window.QNA.chatSocket;
    socket.emit('chat:message', {
      type: 'image',
      url: uploaded.url,
      mimeType: uploaded.mimeType,
      size: uploaded.size,
      threadId: activeThreadId
    }, () => {});
  } catch (err) {
    console.error('chat image upload failed', err);
  }
};
