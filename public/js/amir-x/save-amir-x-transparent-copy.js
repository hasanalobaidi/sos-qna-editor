// v3.14.19 — Saves the Amir X «النسخة الشفافة للفيديو» PNG to the posts archive through its OWN route, which writes
// the file and its card details only: no activity log, no Telegram / VIP message, no toast, no duplicate check.
// (The normal archive upload would replace the main post's photo in the admin Telegram message.) Resolves the
// saved URL; throws on failure so the caller can say so. One function per file (QNA rule).
window.QNA = window.QNA || {};
window.QNA.saveAmirXTransparentCopy = async function saveAmirXTransparentCopy(blob, filename, metadata) {
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error('Could not read the transparent copy.'));
    reader.readAsDataURL(blob);
  });
  const res = await fetch('/api/amir-x/transparent-copy', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename, dataUrl, metadata })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.error || `HTTP ${res.status}`);
  return data.savedUrl || '';
};
