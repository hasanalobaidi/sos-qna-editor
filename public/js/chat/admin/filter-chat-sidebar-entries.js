window.QNA = window.QNA || {};

// Case-insensitive filter of sidebar entries by editor name or email.
// Empty/blank query returns the list unchanged.
window.QNA.filterChatSidebarEntries = function filterChatSidebarEntries(entries, query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return entries || [];
  return (entries || []).filter(entry => {
    const name = String(entry.name || '').toLowerCase();
    const email = String(entry.email || '').toLowerCase();
    return name.includes(q) || email.includes(q);
  });
};
