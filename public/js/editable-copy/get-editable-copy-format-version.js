window.QNA = window.QNA || {};

// «حفظ نسخة على جهازك» — the version of the editable-copy FILE format (not the editor version).
// Bump it only when the file layout changes, and teach upgrade-editable-copy.js how to lift the
// previous layout to the new one, so copies already sitting on people's devices keep opening.
// One function per file (QNA rule).
window.QNA.getEditableCopyFormatVersion = function getEditableCopyFormatVersion() {
  return 1;
};
