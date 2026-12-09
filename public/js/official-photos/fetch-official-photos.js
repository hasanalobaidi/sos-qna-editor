// Fetches the list of official high-resolution photos from /api/official-photos
// and stores the result in window.QNA.officialPhotosData.
async function fetchOfficialPhotos(options) {
  const force = Boolean(options && options.force);
  const qna = typeof window !== 'undefined' ? (window.QNA = window.QNA || {}) : null;
  const loadPhotos = async () => {
    const res = await fetch('/api/official-photos');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    return Array.isArray(data.photos) ? data.photos : [];
  };
  try {
    const photos = qna && typeof qna.runCoalescedBootFetch === 'function'
      ? await qna.runCoalescedBootFetch('official-photos', loadPhotos, { force })
      : await loadPhotos();
    if (qna) qna.officialPhotosData = photos;
    return photos;
  } catch (err) {
    console.error('Failed to fetch official photos:', err);
    return [];
  }
}

if (typeof window !== 'undefined') {
  if (!window.QNA) window.QNA = {};
  window.QNA.fetchOfficialPhotos = fetchOfficialPhotos;
}
