window.QNA = window.QNA || {};

/**
 * getArchiveNavLinks
 * The shared archive navigation, right to left: editor, video editor (admin only),
 * then the three archives in the same order as the editor's lower-left archive panel.
 * group 'editor' goes in the header row (#qnaEditorNav), group 'archive' in the lower row
 * (#qnaArchiveNav) — the two are never mixed.
 *
 * @returns {Array<{id:string,href:string,icon:string,label:string,variant:string,adminOnly:boolean,group:string}>}
 */
function getArchiveNavLinks() {
  return [
    { id: 'editor', href: '/', icon: '', label: 'الرجوع لمحرر البوستات', variant: 'editor', adminOnly: false, group: 'editor' },
    { id: 'video-editor', href: '/video-editor', icon: '🎬', label: 'محرر الفيديو', variant: 'video-editor', adminOnly: true, group: 'editor' },
    { id: 'posts', href: '/archive', icon: '📁', label: 'ارشيف المنشورات "البوستات" Desk', variant: 'posts', adminOnly: false, group: 'archive' },
    { id: 'infographics', href: '/infographics-archive', icon: '📊', label: 'ارشيف الانفوجرافيك Desk', variant: 'infographics', adminOnly: false, group: 'archive' },
    { id: 'video', href: '/video-archive', icon: '🎬', label: 'أرشيف الفيديو Desk', variant: 'video', adminOnly: false, group: 'archive' },
    // v3.14.161 «ارشيف الموقع» (Hasan, 2026-12-11): below the video archive, white with Anabi text.
    { id: 'website', href: '/archive?kind=website', icon: '🌐', label: 'ارشيف الموقع', variant: 'website', adminOnly: false, group: 'archive' }
  ];
}

window.QNA.getArchiveNavLinks = getArchiveNavLinks;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getArchiveNavLinks;
}
