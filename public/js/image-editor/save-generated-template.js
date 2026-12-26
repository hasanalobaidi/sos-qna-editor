import { buildTemplateThumbnail } from './build-template-thumbnail.js';

// Sends a converted design to the server to be written into generated_templates/<id>/ on the
// persistent disk.
//
// A generated template is an ORDINARY template — meta.json plus background.png in the same
// folder as the eight built-in ones, loaded by the same code path with no prefix and no new
// lookup. That is the whole reason this feature carries no risk for editors: there is nothing
// new on the template-loading path that every editor uses for every post.
//
// It works on LOCAL and on the CLOUD alike. It used to be local-only because the template was
// written into the repository and the Render service cannot commit to git — so publishing meant
// convert -> commit -> push -> deploy, and a new template took days. The template now goes to
// the persistent disk (OUTPUT_DIR/generated_templates/), which survives deploys, so the write
// finishes in milliseconds and the admin presses «نشر» when the template tests clean.
//
// The PNG travels as a base64 data URL in JSON, exactly as the design archive already saves,
// rather than multipart: one admin action on localhost, well inside the body limit, and it
// avoids the cross-device rename that made every cloud export upload twice (v2.57).
//
// `replace` is passed through deliberately: converting asks the admin to choose a NEW name or
// an explicit REPLACE, so a second conversion can never silently overwrite a template editors
// are already using.
export async function saveGeneratedTemplate(id, meta, backgroundBlob, options = {}) {
  const toDataUrl = blob => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Background PNG could not be read.'));
    reader.readAsDataURL(blob);
  });

  const dataUrl = await toDataUrl(backgroundBlob);

  // The tile, from the same pixels the admin just approved. A failure here must not lose a good
  // conversion — the template is still correct without its picture, and the picker falls back
  // to a plain card — so it is caught rather than thrown.
  let thumbnail = '';
  try {
    thumbnail = await toDataUrl(await buildTemplateThumbnail(backgroundBlob));
  } catch (err) {
    console.warn('[template-converter] thumbnail skipped:', err.message);
  }

  // Per-language artwork, when a language was laid out on its own page rather than mirrored.
  // Keyed by language code; the server writes each as background-<code>.png, which is the name
  // meta.json already refers to.
  const backgrounds = {};
  for (const [code, blob] of Object.entries(options.backgrounds || {})) {
    backgrounds[code] = await toDataUrl(blob);
  }

  const response = await fetch('/api/template-converter/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ id, meta, background: dataUrl, backgrounds, thumbnail,
                          replace: !!options.replace })
  });

  // The server answers 403 as plain text from requireLocalAdmin, so the body is read as text
  // and only then parsed — response.json() on a refusal would throw a parse error and hide
  // the actual reason from the admin.
  const raw = await response.text();
  let payload = {};
  try { payload = JSON.parse(raw); } catch { payload = { error: raw }; }

  if (!response.ok) throw new Error(payload.error || `Save failed (${response.status})`);
  return payload;
}
