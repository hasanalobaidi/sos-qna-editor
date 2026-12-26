// Helium chat — one line of the conversation. line: { role, text, links?: [{ title, url }], proposal?, applied? }.
// apply(line): puts the suggested texts in the post (v3.14.220).
function renderLogoRemoverChatLine(line, apply) {
  const text = window.QNA.getLogoRemoverText;
  const node = document.createElement('div');
  node.className = `logo-remover__line is-${line.role}`;
  node.dir = 'auto';
  node.textContent = line.text;
  if (line.proposal) {
    line.labels = line.labels || window.QNA.getPostTextLabels(); // the names when it was suggested: the template may change later
    ['t2', 'headline'].concat(Object.keys(line.proposal).filter((field) => !['t2', 'headline'].includes(field))).filter((field) => typeof line.proposal[field] === 'string').forEach((field) => {
      const part = document.createElement('div');
      part.className = 'logo-remover__proposal';
      part.dir = 'auto';
      part.textContent = `${line.labels[field] || text(field)}: ${line.proposal[field] || text('emptyText')}`;
      node.append(part);
    });
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'logo-remover__btn logo-remover__btn--main';
    button.dataset.action = 'apply-texts';
    button.textContent = text(line.applied ? 'applied' : 'applyTexts');
    button.disabled = Boolean(line.applied);
    button.addEventListener('click', () => apply(line));
    node.append(button);
  }
  (line.links || []).filter((link) => /^https:\/\//.test(link.url)).forEach((link) => {
    const anchor = document.createElement('a');
    anchor.href = link.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.textContent = `🔗 ${link.title || link.url}`;
    node.append(anchor);
  });
  return node;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderLogoRemoverChatLine = renderLogoRemoverChatLine;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderLogoRemoverChatLine;
