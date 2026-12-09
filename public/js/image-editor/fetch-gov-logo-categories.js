// Loads the official logo library from the SAME endpoint the post editor uses
// (/api/gov-logos), so Design Studio always offers exactly the logos the post editor
// offers. A second scan of the logos folder here would be one more thing to keep in
// step every time a ministry is added.
//
// The response is cached for the lifetime of the page: it is ~73 entries that only
// change when files are added to the logos folder on disk, and re-fetching it on every
// category click would put a request behind every tab.
let cached = null;

export async function fetchGovLogoCategories() {
  if (cached) return cached;

  try {
    const response = await fetch('/api/gov-logos');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    cached = data.categories || {};
  } catch (error) {
    console.error('Could not load the official logos library', error);
    // NOT cached on failure, so a logo folder that was briefly unreachable is retried
    // on the next click rather than leaving the panel permanently empty.
    return {};
  }

  return cached;
}
