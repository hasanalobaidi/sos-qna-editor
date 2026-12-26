window.QNA = window.QNA || {};

// A small "download" link for an image message. Uses the download attribute so
// the browser saves the file rather than navigating. Opens in a new tab as a
// fallback for cross-origin cases where download is ignored.
window.QNA.renderImageDownloadButton = function renderImageDownloadButton(url) {
  const link = document.createElement('a');
  link.className = 'chat-bubble-image-download';
  link.href = url;
  link.download = '';
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = window.QNA.getChatText('download');
  return link;
};
