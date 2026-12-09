window.QNA = window.QNA || {};

window.QNA.restoreInfographicClient = async function restoreInfographicClient(id) {
  if (!id) throw new Error('Infographic filename is required to restore');
  const res = await fetch('/api/infographics-archive/restore', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename: id })
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.error || `Infographics restore HTTP ${res.status}`);
  }
  const data = await res.json();
  document.dispatchEvent(new CustomEvent('qna:infographics-archive-updated', {
    detail: { action: 'restore', filename: id }
  }));
  return data;
};
