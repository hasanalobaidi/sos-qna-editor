// v3.14.270 — Puts a website post in «ثوابت الموقع» (section id) or takes it out (section '').
// change = { section, name } to add, { section: '' } to remove, { name } alone to rename (v3.14.271). The post itself always stays
// in «ارشيف الموقع». Throws with the server's message when refused. One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.saveWebsiteFixedPost = async function saveWebsiteFixedPost(filename, change) {
  const res = await fetch('/api/website-archive/fixed', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename, ...change })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
};
