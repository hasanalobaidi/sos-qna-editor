// Asks the server which templates the converter has made, drafts included.
//
// Separate from /api/templates, which is what EDITORS see and therefore hides drafts. The
// converter page is the one place that must see a template before anyone else can.
export async function fetchGeneratedTemplates() {
  const response = await fetch('/api/template-converter/list', { credentials: 'same-origin' });
  const raw = await response.text();
  let payload = {};
  try { payload = JSON.parse(raw); } catch { payload = { error: raw }; }
  if (!response.ok) throw new Error(payload.error || `Could not list templates (${response.status})`);
  return payload.templates || [];
}
