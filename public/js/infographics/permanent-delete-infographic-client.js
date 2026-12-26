window.QNA = window.QNA || {};

window.QNA.permanentDeleteInfographicClient = async function permanentDeleteInfographicClient(id) {
  if (!id) throw new Error('Infographic filename is required for permanent deletion');
  const res = await fetch('/api/infographics-archive/permanent-delete', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename: id })
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.error || `Infographics permanent delete HTTP ${res.status}`);
  }
  const data = await res.json();
  document.dispatchEvent(new CustomEvent('qna:infographics-archive-updated', {
    detail: { action: 'permanent-delete', filename: id }
  }));
  return data;
};
