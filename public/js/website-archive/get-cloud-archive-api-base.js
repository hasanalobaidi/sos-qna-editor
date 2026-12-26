// v3.14.168 (Hasan, 2026-12-12: website posts are «a daily heavy work» → «ارشيف الموقع» has its own archive on the server).
// Which archive API a cloud-archive call uses: '/api/website-archive' when asked for kind 'website' or when this page is
// «ارشيف الموقع» (/archive?kind=website); '/api/archive' everywhere else (posts, the editor). One function per file.
window.QNA = window.QNA || {};

window.QNA.getCloudArchiveApiBase = function getCloudArchiveApiBase(kind) {
  if (kind === 'website-fixed') return '/api/website-archive/fixed'; // v3.14.270 «ثوابت الموقع»
  const pageKind = typeof window.QNA.getArchivePageKind === 'function' ? window.QNA.getArchivePageKind() : '';
  return (kind || pageKind) === 'website' ? '/api/website-archive' : '/api/archive';
};
