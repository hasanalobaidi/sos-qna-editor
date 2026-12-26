// «إزالة شعار قنا» — POST /api/logo-remover/<name>. Resolves to the answer or throws an Error with a readable message.
// Server busy (429: two edits at a time for everyone) → waits and asks again, for up to about two minutes.
async function requestLogoRemover(name, body) {
  const text = window.QNA.getLogoRemoverText;
  const lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
  const slow = name === 'generate' || name === 'post-check' || name === 'suggest-t2'; // may need a second try (v3.14.220)
  for (let attempt = 0; ; attempt += 1) {
    let response;
    try {
      response = await fetch(`/api/logo-remover/${name}`, {
        method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({ lang }, body)), signal: AbortSignal.timeout((slow ? 340 : 180) * 1000)
      });
    } catch (error) {
      console.warn('[QNA] logo-remover request failed', name, error);
      throw new Error(text('offline'));
    }
    let data = null;
    try { data = await response.json(); } catch (error) { data = null; }
    if (response.ok && data && data.success) return data;
    if (response.status === 429 && attempt < 24) { await new Promise((resolve) => setTimeout(resolve, 5000)); continue; }
    throw new Error((data && data.error) || `${text('offline')} (${response.status})`);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.requestLogoRemover = requestLogoRemover;
}
if (typeof module !== 'undefined' && module.exports) module.exports = requestLogoRemover;
