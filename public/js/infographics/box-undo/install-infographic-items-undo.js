// v3.14.80 — Undo / redo (Ctrl/⌘+Z, Ctrl/⌘+Shift+Z, Ctrl+Y) for an infographic whose boxes live in
// window.infographicValues (itemsJson …): «موجز الأخبار» and «افتتاحيات الصحف».
//   - Records a step each time the template's own sync function saves one of cfg.keys (drag drop, auto-arrange,
//     align buttons, add/remove box, typing — fast changes within 700 ms are one step). Max 60 steps.
//   - Undo/redo puts the saved values back, re-draws the side panel and the preview.
//   - Only while that template is open (state.template === cfg.templateId); a new / archive-opened design starts a
//     new history. Inside a text box the browser's own text undo is left alone.
//   - Listens on the editor page and inside the preview frame (after dragging, the keyboard focus is in the frame).
// Wraps the sync function (add, don't edit). One function per file (Rule A1).

function installInfographicItemsUndo(cfg) {
  if (typeof window === 'undefined' || !cfg || !cfg.templateId || !cfg.syncName) return false;
  var QNA = window.QNA = window.QNA || {};
  var orig = QNA[cfg.syncName];
  if (typeof orig !== 'function' || orig.__itemsUndoWrapped) return false;

  var keys = Array.isArray(cfg.keys) && cfg.keys.length ? cfg.keys : ['itemsJson'];
  var MAX_STEPS = 60;
  var GROUP_MS = 700;
  var undoStack = [];
  var redoStack = [];
  var replaying = false;
  var lastValuesRef = null;
  var lastChangeAt = 0;
  var hasOwn = function (obj, k) { return Object.prototype.hasOwnProperty.call(obj, k); };
  var isActive = function () { return Boolean(window.state && window.state.template === cfg.templateId); };
  var takeSnapshot = function () {
    var v = window.infographicValues || {};
    var snap = {};
    keys.forEach(function (k) { snap[k] = v[k]; });
    return snap;
  };

  var wrapped = function (patch) {
    if (!replaying && isActive() && patch && typeof patch === 'object' && keys.some(function (k) { return hasOwn(patch, k); })) {
      if (window.infographicValues !== lastValuesRef) {
        undoStack = [];
        redoStack = [];
        lastChangeAt = 0;
      }
      var before = takeSnapshot();
      var after = Object.assign({}, before);
      keys.forEach(function (k) { if (hasOwn(patch, k)) after[k] = patch[k]; });
      if (JSON.stringify(before) !== JSON.stringify(after)) {
        var now = Date.now();
        if (!(undoStack.length && now - lastChangeAt < GROUP_MS)) {
          undoStack.push(before);
          if (undoStack.length > MAX_STEPS) undoStack.shift();
        }
        lastChangeAt = now;
        redoStack = [];
      }
    }
    var result = orig.apply(this, arguments);
    lastValuesRef = window.infographicValues;
    return result;
  };
  wrapped.__itemsUndoWrapped = true;
  QNA[cfg.syncName] = wrapped;

  var replay = function (fromStack, toStack) {
    if (!isActive() || !fromStack.length || !window.infographicValues) return false;
    var target = fromStack.pop();
    toStack.push(takeSnapshot());
    replaying = true;
    try {
      Object.assign(window.infographicValues, target);
      var renderPanel = QNA[cfg.renderPanelName];
      var container = document.getElementById('weeklyBriefingInputsSection');
      if (typeof renderPanel === 'function' && container) renderPanel(container, null);
      orig.call(null, {});
    } finally {
      replaying = false;
    }
    lastChangeAt = 0;
    lastValuesRef = window.infographicValues;
    return true;
  };

  var onKey = function (ev) {
    if (!isActive()) return;
    var getAction = QNA.getUndoRedoKeyAction;
    var action = typeof getAction === 'function' ? getAction(ev) : null;
    if (!action) return;
    var t = ev.target;
    var tag = t && t.tagName ? String(t.tagName).toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (t && t.isContentEditable)) return;
    var done = action === 'undo' ? replay(undoStack, redoStack) : replay(redoStack, undoStack);
    if (done) {
      ev.preventDefault();
      ev.stopPropagation();
    }
  };

  var frameFlag = '__qnaItemsUndo_' + cfg.templateId;
  var attachToFrame = function () {
    var frame = document.getElementById('previewFrame');
    try {
      var w = frame && frame.contentWindow;
      if (w && !w[frameFlag]) {
        w[frameFlag] = true;
        w.addEventListener('keydown', onKey, true);
      }
    } catch (_) { /* cross-origin frame: page-level shortcut still works */ }
  };
  document.addEventListener('keydown', onKey, true);
  // Iframe load events do not bubble, but a capturing listener on the document sees them.
  document.addEventListener('load', function (ev) {
    if (ev.target && ev.target.id === 'previewFrame') attachToFrame();
  }, true);
  attachToFrame();

  QNA.__itemsUndoState = QNA.__itemsUndoState || {};
  QNA.__itemsUndoState[cfg.templateId] = function () { return { undo: undoStack.length, redo: redoStack.length }; };
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicItemsUndo = installInfographicItemsUndo;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicItemsUndo;
