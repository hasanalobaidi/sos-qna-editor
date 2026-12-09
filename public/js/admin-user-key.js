// Identify a user in the activity log by IP + name (the same name can register
// on another PC, so both are needed). Used by the admin monitor's user filter.
function userKey(entry) {
  return `${entry.ip || ''}|${String(entry.editorName || '').trim()}`;
}
