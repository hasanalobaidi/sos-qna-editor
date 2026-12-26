// Helium chat — compares the post with official sources and returns the chat line (v3.14.220): { role, text, links, proposal, expected }.
async function checkPostOfficialSources(texts, preview) {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const labels = QNA.getPostTextLabels();
  const answer = await QNA.requestLogoRemover('post-check', { texts, labels, preview });
  const marks = { confirmed: '✅', different: '❌', notFound: '❓' };
  const known = answer.items.filter((item) => item.status !== 'notFound');
  const lines = answer.items.map((item) => `${marks[item.status]} ${item.claim}${item.official && item.status === 'different' ? ` ← ${item.official}` : ''} (${item.source ? `${text(['newspaper', 'world'].includes(item.kind) ? item.kind : 'official')} · ${item.source}${item.account ? `/${item.account}` : ''}` : text('noOfficialSource')})`);
  return {
    role: 'helium',
    text: [known.length ? answer.summary : text('noSources')].concat(lines).filter(Boolean).join('\n'),
    links: known.length ? answer.sources : [],
    proposal: answer.texts,
    expected: texts,
    labels
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.checkPostOfficialSources = checkPostOfficialSources;
}
if (typeof module !== 'undefined' && module.exports) module.exports = checkPostOfficialSources;
