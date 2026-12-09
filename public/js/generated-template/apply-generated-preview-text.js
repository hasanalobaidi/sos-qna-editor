// Fills EMPTY text fields with the template's sample wording, for the live preview only.
//
// An editor who opens «في حوار/تصريح لـ قنا 51» sees the finished layout straight away -
// «اللقب», «الاسم الاسم الاسم», a two-line «المنصب…» and a full statement between its quote
// marks - instead of a photo floating over blank space. The sample text comes from the
// template's own meta.json (`fields.<name>.previewText`), so a template with no such key is
// untouched and no wording lives in code.
//
// NEVER IN AN EXPORT. The exporter reloads the preview page with `renderMode=1` (editor
// buildPreviewUrlForItem, and the server's headless renders do the same), and that page must
// show only what the editor actually typed: a post published with «الاسم الاسم الاسم» in it
// would be worse than one with the box left empty. The check reads the page's own URL so the
// rule holds for every caller without any of them having to remember it.
//
// A field counts as empty when it is missing or whitespace only; anything typed wins at once.
import { resolveFieldPreviewText } from './resolve-field-preview-text.js';

export function applyGeneratedPreviewText(meta, values = {}, options = {}) {
  const fields = (meta && meta.fields) || {};
  const search = (typeof location !== 'undefined' && location.search) || '';
  if (new URLSearchParams(search).get('renderMode') === '1') return values;

  const lang = (typeof options === 'string' ? options : (options && (options.lang || options.contentLang)))
    || values.contentLang
    || values.lang
    || (search && (new URLSearchParams(search).get('contentLang') || new URLSearchParams(search).get('lang')))
    || (typeof window !== 'undefined' && window.QNA && (window.QNA.contentLang || (typeof window.QNA.getContentLanguage === 'function' && window.QNA.getContentLanguage())))
    || 'ar';

  let next = values;
  for (const [name, field] of Object.entries(fields)) {
    if (!field || field.type !== 'text') continue;
    const current = values[name];
    if (current != null && String(current).trim() !== '') continue;
    const sample = resolveFieldPreviewText(meta, name, field, lang);
    if (!sample) continue;
    if (next === values) next = { ...values };
    next[name] = sample;
  }
  return next;
}
