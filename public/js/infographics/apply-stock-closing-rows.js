// v3.09.71 — «ختام البورصة»: paint the sorted gainers and losers rows into the template DOM.
// One function per file (QNA rule).

export default function applyStockClosingRows(gainers = [], losers = []) {
  for (let slot = 1; slot <= 5; slot++) {
    // Gainers row
    const gainer = gainers[slot - 1] || {};
    const gName = document.querySelector('[data-gainer-name-row="' + slot + '"]');
    const gPct = document.querySelector('[data-gainer-pct-row="' + slot + '"]');
    if (gName) {
      gName.textContent = gainer.name || '';
      let size = Number(gName.dataset.size || 24);
      gName.style.fontSize = size + 'px';
      while ((gName.scrollHeight > gName.clientHeight + 1 || gName.scrollWidth > gName.clientWidth + 1) && size > 14) {
        gName.style.fontSize = (--size) + 'px';
      }
    }
    if (gPct) {
      gPct.textContent = gainer.text || '';
      let size = Number(gPct.dataset.size || 27);
      gPct.style.fontSize = size + 'px';
      while ((gPct.scrollHeight > gPct.clientHeight + 1 || gPct.scrollWidth > gPct.clientWidth + 1) && size > 14) {
        gPct.style.fontSize = (--size) + 'px';
      }
    }

    // Losers row
    const loser = losers[slot - 1] || {};
    const lName = document.querySelector('[data-loser-name-row="' + slot + '"]');
    const lPct = document.querySelector('[data-loser-pct-row="' + slot + '"]');
    if (lName) {
      lName.textContent = loser.name || '';
      let size = Number(lName.dataset.size || 24);
      lName.style.fontSize = size + 'px';
      while ((lName.scrollHeight > lName.clientHeight + 1 || lName.scrollWidth > lName.clientWidth + 1) && size > 14) {
        lName.style.fontSize = (--size) + 'px';
      }
    }
    if (lPct) {
      lPct.textContent = loser.text || '';
      let size = Number(lPct.dataset.size || 27);
      lPct.style.fontSize = size + 'px';
      while ((lPct.scrollHeight > lPct.clientHeight + 1 || lPct.scrollWidth > lPct.clientWidth + 1) && size > 14) {
        lPct.style.fontSize = (--size) + 'px';
      }
    }
  }
}
