window.QNA = window.QNA || {};

// v3.14.56 — export / server-render URL param for «عرض الإطار الافتراضي» (amir-post only).
window.QNA.writeAmirFrameDefaultWidthParam = function writeAmirFrameDefaultWidthParam(params, item, state) {
  const template = item && item.template ? item.template : (state && state.template);
  if (!params || !window.QNA.isAmirFrameTemplate || !window.QNA.isAmirFrameTemplate(template)) return false;
  const on = (item && item.amirFrameDefaultWidth !== undefined) ? item.amirFrameDefaultWidth : (state && state.amirFrameDefaultWidth);
  params.set('frameDefaultWidth', on ? '1' : '0');
  return true;
};
