function applyHeadlineYOffsetAvailability(meta) {
  const currentTemplate = (meta && meta.name) || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  const isUnMainPost = Boolean(currentTemplate === 'un-ameer-post' || (window.QNA && typeof window.QNA.isUnNewsBlueBased === 'function' ? window.QNA.isUnNewsBlueBased(currentTemplate) : currentTemplate === 'un-news-blue')); // v3.13.45 + New Post Template
  for (const element of document.querySelectorAll('[data-template-control="headline-y-offset"]')) {
    element.hidden = !isUnMainPost;
  }
}
