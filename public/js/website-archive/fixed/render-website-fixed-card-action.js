// v3.14.270 — HTML of the «ثوابت الموقع» line on one website archive card:
//   website archive: «📌 إضافة إلى ثوابت الموقع», or «✓ في ثوابت الموقع · قطر» when it is already there;
//   «ثوابت الموقع» page (onFixedPage): «إزالة من ثوابت الموقع» for who added it + the admin (metadata.canRemoveFixed, set by
//   the server for each viewer); nothing for the others. A post whose picture was cleaned up cannot be added.
// v3.14.271: on the «ثوابت الموقع» page the post's name comes first, with «تسمية / تعديل الاسم» for the same people.
// One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.renderWebsiteFixedCardAction = function renderWebsiteFixedCardAction(file, uiLang, onFixedPage) {
  const metadata = (file && file.metadata) || {};
  const en = uiLang === 'en';
  const button = (action, label) => `<button type="button" class="website-fixed-btn website-fixed-btn--${action}" data-website-fixed="${action}">${label}</button>`;
  if (metadata.builtIn) { // v3.14.279: a ready ministry post
    return `<a class="website-fixed-btn website-fixed-btn--download" href="${file.url}" download="${file.name}">⬇️ ${en ? 'Download image' : 'تنزيل الصورة'}</a>`;
  }
  if (onFixedPage) {
    const name = String(metadata.fixedName || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const title = name ? `<div class="website-fixed-name" dir="auto">${name}</div>` : '';
    if (!metadata.canRemoveFixed) return title;
    const rename = name ? (en ? 'Edit name' : 'تعديل الاسم') : (en ? 'Add a name' : 'إضافة اسم');
    return title + button('rename', `✏️ ${rename}`) + button('remove', en ? 'Remove from Fixed website posts' : 'إزالة من ثوابت الموقع');
  }
  if (!file || file.imagePurged || !file.url) return '';
  const section = window.QNA.getWebsiteFixedSections().find(s => s.id === metadata.fixedSection);
  if (section) return `<div class="website-fixed-note">✓ ${en ? `In Fixed website posts · ${section.en}` : `في ثوابت الموقع · ${section.ar}`}</div>`;
  return button('add', en ? '📌 Add to Fixed website posts' : '📌 إضافة إلى ثوابت الموقع');
};

if (typeof module !== 'undefined' && module.exports) module.exports = window.QNA.renderWebsiteFixedCardAction;
