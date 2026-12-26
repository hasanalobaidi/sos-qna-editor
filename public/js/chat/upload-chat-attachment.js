window.QNA = window.QNA || {};

window.QNA.uploadChatAttachment = async function uploadChatAttachment(blob, filename, activeThreadId) {
  const formData = new FormData();
  formData.append('attachment', blob, filename);
  if (activeThreadId) formData.append('threadId', activeThreadId);
  const response = await fetch('/api/chat/upload', {
    method: 'POST',
    credentials: 'same-origin',
    body: formData
  });
  if (!response.ok) throw new Error('upload failed');
  return response.json();
};
