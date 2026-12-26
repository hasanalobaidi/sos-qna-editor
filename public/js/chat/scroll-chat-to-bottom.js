window.QNA = window.QNA || {};

// Scroll the message list to the newest (bottom) message. Called after a
// conversation's history loads so opening the chat lands on the latest message.
// Runs on the next frame and once more shortly after, so late-loading images
// don't leave it stuck mid-list.
window.QNA.scrollChatToBottom = function scrollChatToBottom() {
  const list = document.getElementById('chatMessageList');
  if (!list) return;
  const jump = () => { list.scrollTop = list.scrollHeight; };
  requestAnimationFrame(jump);
  setTimeout(jump, 150);
};
