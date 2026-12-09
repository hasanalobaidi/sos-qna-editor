// v3.10.54 (Claude, bug fix) — May the editor push its CURRENT values (window.infographicValues / a date) into the
// preview frame right now?
// NO while an export is running: the frame then holds each export file in turn (Arabic, Arabic story, English…)
// with that file's own values in its URL. A sync that fired mid-export (data fill, date refresh, 30-second timers)
// wrote the Arabic values into the English file → English «ختام البورصة» exported with Arabic company names,
// English «افتتاحية البورصة» with «0.07- %» instead of «-0.07%» (Hasan, 2026-10-02, beta archive 00:36 / 00:46).
// NO when the frame shows another infographic template than the one being edited (e.g. still loading).
// Returns true otherwise (and for any frame it cannot read, as before). One function per file (Rule A1).

function canPushValuesToPreviewFrame(frame) {
  var state = (typeof window !== 'undefined' && window.state) || {};
  if (state.isExporting) return false;
  var path = '';
  try { path = (frame && frame.contentWindow && frame.contentWindow.location.pathname) || ''; } catch (_) { return true; }
  var m = /\/preview\/([^/?#]+)/.exec(path);
  var frameTemplate = m ? decodeURIComponent(m[1]) : '';
  if (frameTemplate.indexOf('infographic-') === 0 && state.template && frameTemplate !== state.template) return false;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.canPushValuesToPreviewFrame = canPushValuesToPreviewFrame;
}
if (typeof module !== 'undefined' && module.exports) module.exports = canPushValuesToPreviewFrame;
