window.QNA = window.QNA || {};

// v3.14.171 (Hasan, 2026-12-12: «fix the names of archives in english and other languages ui») — the archive navigation
// buttons in the interface language: English when the editor interface is English (localStorage qnaEditorLang 'en', as
// the archive pages read it; the languages unit works in it), Arabic otherwise (unchanged). Returns new link objects.
// One function per file (QNA rule).
function localizeArchiveNavLinks(links, lang) {
  let uiLang = lang;
  if (!uiLang) { try { uiLang = localStorage.getItem('qnaEditorLang') === 'en' ? 'en' : 'ar'; } catch (_) { uiLang = 'ar'; } }
  if (uiLang !== 'en' || !Array.isArray(links)) return links;
  const en = {
    editor: 'Back to the posts editor',
    'video-editor': 'Video editor',
    posts: 'Posts Archive Desk',
    infographics: 'Infographics Archive Desk',
    video: 'Video Archive Desk',
    design: 'Design Studio Archive',
    website: 'Website Archive'
  };
  return links.map((l) => (l && en[l.id] ? { ...l, label: en[l.id] } : l));
}

window.QNA.localizeArchiveNavLinks = localizeArchiveNavLinks;
if (typeof module !== 'undefined' && module.exports) module.exports = localizeArchiveNavLinks;
