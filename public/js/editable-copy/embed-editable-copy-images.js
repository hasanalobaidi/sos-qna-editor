window.QNA = window.QNA || {};

// Downloads each listed image and returns { assets: { url: dataUrl }, missing: [url] }.
// A purged or unreachable image is reported, never allowed to fail the whole save.
// One function per file (QNA rule).
window.QNA.embedEditableCopyImages = async function embedEditableCopyImages(urls) {
  const assets = {};
  const missing = [];
  for (const url of urls || []) {
    try {
      const res = await fetch(url, { cache: 'force-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      assets[url] = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(reader.error || new Error('read failed'));
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.warn('[QNA] Editable copy: image not embedded', url, error);
      missing.push(url);
    }
  }
  return { assets, missing };
};
