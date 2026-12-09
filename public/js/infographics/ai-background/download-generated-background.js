// v3.11.23 — Downloads one generated / saved background to the user's computer with a readable name
// («qna-background-2026-10-19-0012-1.png»). Fetches the file first so the browser saves it instead of
// opening it. Returns true when the download started.
async function downloadGeneratedBackground(item, index) {
  if (!item || !item.url) return false;
  try {
    const res = await fetch(item.url, { credentials: 'same-origin' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const blob = await res.blob();
    const ext = (blob.type.split('/')[1] || 'png').replace('jpeg', 'jpg');
    const d = new Date(item.at || Date.now());
    const pad = (n) => String(n).padStart(2, '0');
    const name = `qna-background-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}-${(index || 0) + 1}.${ext}`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    return true;
  } catch (error) {
    console.warn('[QNA] background download failed', item.url, error);
    alert('تعذر تنزيل الصورة — ربما انتهت صلاحية الصور المولّدة (تُحفظ 24 ساعة).');
    return false;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.downloadGeneratedBackground = downloadGeneratedBackground;
}
if (typeof module !== 'undefined' && module.exports) module.exports = downloadGeneratedBackground;
