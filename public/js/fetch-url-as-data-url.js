// Fetches a same-origin asset (image or font) and returns it as a base64 data
// URL, so it can be embedded inline inside a serialized SVG/foreignObject where
// external resource loading is blocked. Used by the native foreign-object method.
async function fetchUrlAsDataUrl(url) {
  if (!url || url.startsWith('data:')) return url;
  const res = await fetch(url, { cache: 'force-cache' });
  if (!res.ok) throw new Error(`Could not fetch ${url} (HTTP ${res.status})`);
  const blob = await res.blob();
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error(`Could not read ${url}`));
    reader.readAsDataURL(blob);
  });
}
