window.QNA = window.QNA || {};

// Toggle a small popup of the 10 most-used emojis above the chat input. Picking
// one inserts it at the caret in #chatTextInput. The picker auto-closes after
// 5s (so it doesn't keep covering the other chat tools); picking an emoji resets
// that timer, and tapping the emoji button again closes it manually.
window.QNA.toggleEmojiPicker = function toggleEmojiPicker() {
  const existing = document.getElementById('chatEmojiPicker');
  if (existing) {
    if (window.QNA._emojiPickerTimer) clearTimeout(window.QNA._emojiPickerTimer);
    existing.remove();
    return;
  }

  const bar = document.querySelector('.chat-input-bar');
  if (!bar) return;

  const EMOJIS = [
    '👍', '👌', '😀', '😂', '😍', '🙏', '❤️', '😢', '🔥', '🎉',
    '👏', '🙌', '💪', '✨', '🤝', '✅', '🚀', '💡', '📌', '🎯',
    '📈', '📰', '🔊', '🤩', '🥳', '🤔', '😎', '🙈', '💖', '⚡'
  ];
  const picker = document.createElement('div');
  picker.id = 'chatEmojiPicker';
  picker.className = 'chat-emoji-picker';

  const resetAutoHide = () => {
    if (window.QNA._emojiPickerTimer) clearTimeout(window.QNA._emojiPickerTimer);
    window.QNA._emojiPickerTimer = setTimeout(() => {
      const p = document.getElementById('chatEmojiPicker');
      if (p) p.remove();
    }, 5000);
  };

  EMOJIS.forEach(emoji => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'chat-emoji-item';
    item.textContent = emoji;
    item.addEventListener('click', () => {
      const input = document.getElementById('chatTextInput');
      if (!input) return;
      const start = typeof input.selectionStart === 'number' ? input.selectionStart : input.value.length;
      const end = typeof input.selectionEnd === 'number' ? input.selectionEnd : input.value.length;
      input.value = input.value.slice(0, start) + emoji + input.value.slice(end);
      const pos = start + emoji.length;
      input.focus();
      try { input.setSelectionRange(pos, pos); } catch (_) { /* ignore */ }
      resetAutoHide();
    });
    picker.appendChild(item);
  });

  bar.appendChild(picker);
  resetAutoHide();
};
