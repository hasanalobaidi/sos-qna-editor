// «قوالب الموقع» and logos (Hasan, 2026-12-20: «any logo with white background will use the logo mode by default, but
// with 2/3 of the current full image size»). Returns:
//   'logo'  — general photo: a logo on white switches to logo mode by itself (fixed, 2/3 size); both buttons stay
//             («تنسيق الشعارات» / «التنسيق الافتراضي»), so the editor can switch by hand
//   'never' — Amir photo (Hasan: «no logo mode»), the two calls + flags: the white-background check is OFF there, or a portrait on a white wall or a flag
//             with white edges (Japan) would be cut out and rebuilt as a «logo»
//   ''      — every other template (nothing changes)
window.QNA = window.QNA || {};
window.QNA.getWebsiteLogoSupport = function getWebsiteLogoSupport(templateId) {
  const id = String(templateId || '');
  if (id === 'website-general') return 'logo';
  return ['website-amir', 'website-amir-call', 'website-pm-call', 'website-flags'].includes(id) ? 'never' : '';
};
