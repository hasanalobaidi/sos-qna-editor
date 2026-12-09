// Publishes one generated template to every editor, or pulls it back out of the list.
//
// This is the step that replaces "commit, push, wait for the deploy". The template is already
// on the persistent disk the service reads from, so publishing is one field in its meta.json
// and the next editor to open the picker sees it. Pulling it back is the same call with
// status 'draft', which matters more than publishing does: a template that turns out wrong can
// be removed in a second, during the shift it went wrong in, instead of through a rollback.
export async function publishGeneratedTemplate(id, status = 'published') {
  const response = await fetch('/api/template-converter/publish', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ id, status })
  });

  // requireLocalAdmin answers 403 as PLAIN TEXT, so the body is read as text and only then
  // parsed — response.json() on a refusal throws a parse error and hides the real reason.
  const raw = await response.text();
  let payload = {};
  try { payload = JSON.parse(raw); } catch { payload = { error: raw }; }

  if (!response.ok) throw new Error(payload.error || `Publish failed (${response.status})`);
  return payload;
}
