// v3.13.79 feature, own file since v3.13.89 — Video Editor «حفظ»: the automatic weather-clip job stays ON. Whether a
// session really runs is decided by the source switches (tick-weather-video.js + pause-weather-video-without-source.js),
// which also send the «both sources off» alerts — those need the job on. Moved out of initVideoEditor (wiring only).
window.QNA = window.QNA || {};
window.QNA.resolveVideoAutoTemplateEnabled = function resolveVideoAutoTemplateEnabled() {
  return true;
};
