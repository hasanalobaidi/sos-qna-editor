function applyT2InputAvailability(meta) {
  const isUnT2 = Boolean(meta && (meta.name === 'un-ameer-post' || (window.QNA && typeof window.QNA.isUnNewsBlueBased === 'function' ? window.QNA.isUnNewsBlueBased(meta.name) : meta.name === 'un-news-blue'))); // v3.13.45 + New Post Template
  let available = isUnT2 || Boolean(meta && meta.fields && meta.fields.fixedElements && meta.fields.fixedElements.t2Background && meta.fields.fixedElements.t2Background.enabled);
  if (meta && meta.noT2) available = false; // v3.14.103 template without T2
  if (window.QNA && typeof window.QNA.applyT2HideToggleAvailability === 'function') window.QNA.applyT2HideToggleAvailability(meta); // v3.14.103
  for (const element of document.querySelectorAll('[data-template-control="t2-input"]')) {
    element.hidden = !available;
  }
}
