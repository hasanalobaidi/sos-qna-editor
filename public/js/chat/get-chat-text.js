// Every user-facing string in the chat widget, in both languages.
//
// The widget had none of this: 21 strings were hard-coded in Arabic across 10
// files, so an editor on the English interface got an entirely Arabic chat
// panel. Keeping them in one table means a new string cannot be added in only
// one language without it being obvious here.
//
// The support identity deliberately keeps the same shape in both languages so
// editors recognise who they are talking to regardless of interface.
window.QNA = window.QNA || {};

window.QNA.getChatText = function getChatText(key) {
  const STRINGS = {
    ar: {
      conversations: 'المحادثات',
      supportIdentity: 'الدعم الفني / حسن العبيدي',
      editor: 'محرر',
      typing: 'يكتب…',
      messagePlaceholder: 'اكتب رسالة...',
      searchEditor: 'ابحث عن محرر...',
      noEditors: 'لا يوجد محررون',
      startNewChat: 'بدء محادثة جديدة',
      imageMessage: '📷 صورة',
      voiceMessage: '🎤 رسالة صوتية',
      newMessage: 'رسالة جديدة',
      close: 'إغلاق',
      deleteMessage: 'حذف الرسالة',
      delete: 'حذف',
      confirmDeleteMessage: 'حذف هذه الرسالة؟',
      download: '⬇ تنزيل',
      recording: 'جاري التسجيل',
      chat: 'الدعم / مساعدة'
    },
    en: {
      conversations: 'Conversations',
      supportIdentity: 'Technical Support / Hasan Al-Obaidi',
      editor: 'Editor',
      typing: 'typing…',
      messagePlaceholder: 'Write a message...',
      searchEditor: 'Search for an editor...',
      noEditors: 'No editors found',
      startNewChat: 'Start a new conversation',
      imageMessage: '📷 Image',
      voiceMessage: '🎤 Voice message',
      newMessage: 'New message',
      close: 'Close',
      deleteMessage: 'Delete message',
      delete: 'Delete',
      confirmDeleteMessage: 'Delete this message?',
      download: '⬇ Download',
      recording: 'Recording',
      chat: 'Support'
    }
  };

  const lang = window.QNA.getChatUiLanguage();
  return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;
};
