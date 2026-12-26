// v3.10.70 — Asks the server once whether this user may generate (admin only for now) and which
// providers run here. Resolves to { allowed, providers, error } and caches it for the page.
async function checkAiBackgroundAccess(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  if (!opts.force && QNA.aiBackgroundAccess) return QNA.aiBackgroundAccess;
  const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/status');
  const access = {
    allowed: result.ok && result.data && result.data.success === true,
    providers: (result.data && result.data.providers) || [],
    maxImages: (result.data && result.data.maxImages) || 4,
    styles: (result.data && result.data.styles) || [],
    error: result.ok ? '' : (result.data && result.data.error) || ''
  };
  if (result.status !== 0) window.QNA.aiBackgroundAccess = access;
  return access;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.checkAiBackgroundAccess = checkAiBackgroundAccess;
}
if (typeof module !== 'undefined' && module.exports) module.exports = checkAiBackgroundAccess;
