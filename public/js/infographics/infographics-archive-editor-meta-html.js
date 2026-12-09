window.QNA = window.QNA || {};

window.QNA.infographicsArchiveEditorMetaHtml = function infographicsArchiveEditorMetaHtml(metadata) {
  const details = metadata || {};
  const name = details.editorName || '';
  const email = details.editorEmail || '';
  if (!name && !email) return '';
  const esc = window.QNA.escapeHtml;
  if (typeof esc !== 'function') {
    console.warn('[QNA] Infographics archive HTML escaper missing');
    return '';
  }
  return `
    <div class="card-editor" title="${esc([name, email].filter(Boolean).join(' · '))}">
      ${name ? `<span class="card-editor-name">${esc(name)}</span>` : ''}
      ${email ? `<span class="card-editor-email">${esc(email)}</span>` : ''}
    </div>
  `;
};
