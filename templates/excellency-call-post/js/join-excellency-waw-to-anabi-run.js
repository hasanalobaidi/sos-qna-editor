// v3.13.86/87 (Hasan) — اتصال معاليه: a conjunction «و» written straight before an anabi run belongs to that run.
// Input is the HTML already built by the formatter (runs are <span class="hl">…</span>).
// «و**وزير الخارجية**», or «ووزير الخارجية» after the default anabi terms, must render as one anabi «ووزير»,
// never a lone black «و». Only a standalone «و» moves (start of text, or after a space / punctuation /
// a closing tag) — the last letter of another word («نحو») stays where it is.
window.QNA = window.QNA || {};
window.QNA.joinExcellencyWawToAnabiRun = function(html) {
  if (typeof html !== 'string') {
    console.warn('[QNA] joinExcellencyWawToAnabiRun: expected HTML text, got', typeof html);
    return html == null ? '' : String(html);
  }
  return html.replace(/(^|[^\u0600-\u06FF])و<span class="hl">/g, '$1<span class="hl">و');
};
