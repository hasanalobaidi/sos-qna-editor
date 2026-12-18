// v3.14.161 — «ارشيف الموقع / Website Archive» (Hasan, 2026-12-11): when the posts archive page is opened as
// /archive?kind=website, give it its own title (header + tab) and the body class website-archive-page.
// Does nothing on the normal posts archive.
window.QNA = window.QNA || {};

window.QNA.applyWebsiteArchivePage = function applyWebsiteArchivePage(uiLang) {
  if (typeof window.QNA.getArchivePageKind !== 'function' || window.QNA.getArchivePageKind() !== 'website') return false;
  const title = uiLang === 'en' ? 'Website Archive' : 'ارشيف الموقع';
  const heading = document.getElementById('pageTitle');
  if (heading) heading.textContent = title; else console.warn('[QNA] website archive: #pageTitle missing');
  document.title = `${title} — QNA`;
  if (document.body) document.body.classList.add('website-archive-page');
  return true;
};
