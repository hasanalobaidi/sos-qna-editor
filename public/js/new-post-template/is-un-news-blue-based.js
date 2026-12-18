// v3.13.45 — true for the blue UN template «UN — إخباري أزرق» AND every template made from it with the Admin
// tool «🆕 New Post Template» (ids «un-npt-…»). Everywhere the UN code used to test `=== 'un-news-blue'`
// (text size 12, T2 input, headline offset, logo mode, top-bar removal, main-post layout) it asks this instead,
// so a new template behaves exactly like the blue one. Accepts an id, or a meta / state object.
export function isUnNewsBlueBased(idOrMeta) {
  const id = idOrMeta && typeof idOrMeta === 'object'
    ? String(idOrMeta.name || idOrMeta.template || idOrMeta.id || '')
    : String(idOrMeta || '');
  return id === 'un-news-blue' || /^un-npt-[a-z0-9-]+$/.test(id);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isUnNewsBlueBased = isUnNewsBlueBased;
}
