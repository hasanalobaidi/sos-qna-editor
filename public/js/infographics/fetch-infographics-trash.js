window.QNA = window.QNA || {};

window.QNA.fetchInfographicsTrash = async function fetchInfographicsTrash() {
  const res = await fetch(`/api/infographics-archive/trash?t=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.error || `Infographics trash HTTP ${res.status}`);
  }
  const data = await res.json();
  return (data.files || []).map(file => ({
    id: file.name,
    name: file.name,
    url: file.url,
    size: file.size || 0,
    mtime: file.mtime || 0,
    deletedAt: file.deletedAt || '',
    deletedBy: file.deletedBy || { name: 'User', email: '' },
    remainingMs: typeof file.remainingMs === 'number' ? file.remainingMs : 0,
    expireAt: file.expireAt || '',
    metadata: file.metadata || null,
    isTrash: true,
    isInfographic: true
  }));
};
