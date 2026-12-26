// Helium chat — «التمهيدي» suggestions as chat lines, each with its own «تطبيق» button (v3.14.222). The editor may switch between them:
// group.known = subtitles that a suggestion may replace (the one Helium saw and the suggestions themselves).
async function suggestPostT2(texts, message, history) {
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const { options } = await QNA.requestLogoRemover('suggest-t2', { texts, message, history });
  if (!options.length) return [{ role: 'helium', text: text('noT2Options') }];
  const group = { known: [texts.t2].concat(options.map((option) => option.text)) };
  return options.map((option) => ({
    role: 'helium',
    text: `${text('t2From')}: ${option.kind ? `${text(option.kind)} · ${option.source}` : text(option.source === 'editor' ? 'fromEditor' : 'fromHeadline')}`,
    links: option.url ? [{ title: option.source, url: option.url }] : [],
    proposal: { t2: option.text },
    expected: texts,
    group
  }));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.suggestPostT2 = suggestPostT2;
}
if (typeof module !== 'undefined' && module.exports) module.exports = suggestPostT2;
