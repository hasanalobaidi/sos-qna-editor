if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
}

// Decides whether an activity event raised during startup (`!activityEnabled`) or
// while restoring an archived post (`state.isLoadingFromArchive`) should be allowed.
// Non-`*_changed` events (`archived_post_opened`) are always preserved, whereas
// programmatic boot-default and archive-restore `*_changed` calls
// (`photo_height_changed`, `pic_scale_changed`, `text_gap_changed`,
// `text_size_changed`, `headline_y_offset_changed`, `t2_changed`,
// `headline_changed`, `template_changed`, etc.) are suppressed unless triggered by
// direct user input (`opts.user === true`) outside archive restoration.
((typeof window !== 'undefined' && window.QNA) || (typeof module !== 'undefined' ? module : {})).shouldQueueBootActivity = function shouldQueueBootActivity(action, opts, state, activityEnabled) {
  const name = typeof action === 'string' ? action.trim() : '';
  if (!name) {
    console.warn('[QNA] shouldQueueBootActivity: action missing');
    return false;
  }
  if (!name.endsWith('_changed')) return true;
  if (state && state.isLoadingFromArchive) return false;
  if (activityEnabled) return true;
  return Boolean(opts && opts.user === true);
};

if (typeof module !== 'undefined' && module.exports && module.shouldQueueBootActivity) {
  module.exports = module.shouldQueueBootActivity;
}
