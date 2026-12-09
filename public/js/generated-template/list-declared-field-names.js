// Every field name a generated template actually declares, across all of its languages.
//
// A template's fields can be declared at the top level (`meta.fields`) or per language
// (`meta.languages.<lang>.fields`) - the UN statement templates use the first, while
// un-ameer-post and un-news-blue declare nothing at the top level and only `date` and
// `headline` per language. Anything NOT in this union is not a field of this template,
// and a value stored under such a name is an orphan: no panel row renders it, so no
// editor can see or clear it.
//
// Returns a Set of names. An empty/malformed meta yields an empty Set, which callers
// must treat as "declares nothing", never as "declares everything".
export function listDeclaredFieldNames(meta) {
  const names = new Set();
  if (!meta || typeof meta !== 'object') return names;

  if (meta.fields && typeof meta.fields === 'object') {
    for (const name of Object.keys(meta.fields)) names.add(name);
  }

  if (meta.languages && typeof meta.languages === 'object') {
    for (const entry of Object.values(meta.languages)) {
      if (entry && entry.fields && typeof entry.fields === 'object') {
        for (const name of Object.keys(entry.fields)) names.add(name);
      }
    }
  }

  return names;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listDeclaredFieldNames = listDeclaredFieldNames;
}
