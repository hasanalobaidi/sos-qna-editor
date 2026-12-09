// Fetches current fuel prices monitoring status and schedule metadata from server
async function fetchFuelPricesStatus() {
  try {
    const res = await fetch('/api/fuel-prices/status', {
      headers: { 'Accept': 'application/json' },
      cache: 'no-store'
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[fuel-prices] Failed to fetch status:', err.message);
    return null;
  }
}

window.fetchFuelPricesStatus = fetchFuelPricesStatus;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = fetchFuelPricesStatus;
}
