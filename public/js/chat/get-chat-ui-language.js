// The chat widget follows the *interface* language, not the post-text language.
//
// That distinction matters: the post-text toggle decides which script a news
// post is written in, while the chat is a conversation between colleagues about
// the tool itself. An editor writing an English post is not necessarily
// chatting in English, so the chat reads qnaEditorLang rather than
// qnaContentLang.
//
// The widget is installed inside the main editor page, so it shares that page's
// localStorage and needs no plumbing from the editor to know the language.
window.QNA = window.QNA || {};

window.QNA.getChatUiLanguage = function getChatUiLanguage() {
  try {
    return localStorage.getItem('qnaEditorLang') === 'en' ? 'en' : 'ar';
  } catch (_) {
    return 'ar';
  }
};
