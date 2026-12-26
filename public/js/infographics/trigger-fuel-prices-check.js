// Triggers an on-demand live check against QatarEnergy on X
async function triggerFuelPricesCheck() {
  try {
    const res = await fetch('/api/fuel-prices/check-now', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('[fuel-prices] Live check trigger failed:', err.message);
    return null;
  }
}

window.triggerFuelPricesCheck = triggerFuelPricesCheck;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = triggerFuelPricesCheck;
}
