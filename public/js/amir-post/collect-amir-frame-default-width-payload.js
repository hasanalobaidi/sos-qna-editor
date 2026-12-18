window.QNA = window.QNA || {};

// v3.14.56 — live preview field for «عرض الإطار الافتراضي» (amir-post only; {} for every other template).
window.QNA.collectAmirFrameDefaultWidthPayload = function collectAmirFrameDefaultWidthPayload(state) {
  if (!state || !window.QNA.isAmirFrameTemplate || !window.QNA.isAmirFrameTemplate(state.template)) return {};
  return { frameDefaultWidth: state.amirFrameDefaultWidth ? '1' : '0' };
};
