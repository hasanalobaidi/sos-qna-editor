// Rebuild the admin monitor "user" dropdown from the activity entries, keeping
// the current selection. Dependencies (the <select> element and an HTML-escape
// function) are passed in so this file has no hidden globals. Relies on the
// global userKey() from admin-user-key.js.
function buildAdminUserOptions(entries, selectEl, esc) {
  const prev = selectEl.value;
  const users = new Map();
  entries.forEach(e => {
    const key = userKey(e);
    if (key === '|') return; // neither ip nor name
    if (!users.has(key)) {
      users.set(key, { name: e.editorName || '(no name)', ip: e.ip || '', email: e.editorEmail || '', count: 0 });
    }
    users.get(key).count++;
  });
  const sorted = [...users.entries()].sort((a, b) => String(a[1].name).localeCompare(String(b[1].name), 'ar'));
  selectEl.innerHTML = '<option value="">All users</option>' +
    sorted.map(([key, u]) => `<option value="${esc(key)}">${esc(u.name)} · ${esc(u.ip)} (${u.count})</option>`).join('');
  if (prev && users.has(prev)) selectEl.value = prev;
}
