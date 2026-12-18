window.QNA = window.QNA || {};

// Lifts a copy saved by an OLDER editor to the current copy format, one step at a time, so
// every copy ever saved keeps opening. Add a new `if (v === N)` step whenever
// get-editable-copy-format-version.js is bumped — never edit the existing steps.
// Returns { copy, upgraded, fromVersion }. One function per file (QNA rule).
window.QNA.upgradeEditableCopy = function upgradeEditableCopy(input) {
  const current = window.QNA.getEditableCopyFormatVersion();
  const copy = JSON.parse(JSON.stringify(input || {}));
  const fromVersion = Number(copy.formatVersion) || 0;
  let v = fromVersion;

  // 0 → 1: a bare archive-metadata JSON, or a hand-made file without the wrapper fields.
  if (v === 0) {
    const m = copy.metadata || {};
    if (m.template === 'new-templates-51' && m.section) m.template = `new-templates-51-${m.section}`;
    if (m.template === 'new-templates-51-statements-post') m.template = 'statements-post';
    if (m.t2Text === undefined && typeof m.t2 === 'string') m.t2Text = m.t2;
    if (!m.imageUrl && m.originalImageUrl) m.imageUrl = m.originalImageUrl;
    copy.metadata = m;
    copy.kind = copy.kind || (String(m.template || '').startsWith('infographic-') ? 'infographic' : 'post');
    copy.assets = copy.assets && typeof copy.assets === 'object' ? copy.assets : {};
    copy.editorVersion = copy.editorVersion || '';
    v = 1;
  }

  copy.formatVersion = Math.max(v, Number(copy.formatVersion) || 0);
  return { copy, upgraded: fromVersion < current, fromVersion };
};
