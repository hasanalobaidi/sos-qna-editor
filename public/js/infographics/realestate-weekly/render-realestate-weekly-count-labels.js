// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly, v3.14.16): write the Arabic count words of the new design
// («صفقة عقارية», «صفقة», and the 4 property rows) from the current counts, via QNA.pickRealestateWeeklyCountLabel
// (singular / dual / plural / accusative — Hasan, 11 Nov 2026). Row labels ([data-count-gap]) sit to the left of their
// number with the designer's gap, so a 3-digit count pushes its word left instead of overlapping it. A label that is too
// wide shrinks (never below 14px). One function per file (Rule A1).

export default function renderRealestateWeeklyCountLabels(values = {}) {
  const pick = window.QNA && window.QNA.pickRealestateWeeklyCountLabel;
  if (typeof pick !== 'function') {
    console.warn('[QNA] «التداولات العقارية الأسبوعية»: pickRealestateWeeklyCountLabel missing — count labels not updated');
    return;
  }
  const nodes = [...document.querySelectorAll('[data-count-label]')];
  for (const node of nodes) {
    const key = node.dataset.countLabel;
    // v3.14.192: the «عمارات» row follows the chosen building type (make-realestate-weekly-building-forms.js).
    const buildingForms = key === 'mixed_building' && window.QNA && typeof window.QNA.makeRealestateWeeklyBuildingForms === 'function'
      ? window.QNA.makeRealestateWeeklyBuildingForms(values.mixed_building_type) : null;
    const text = buildingForms && buildingForms.manual ? buildingForms.manual : pick(key, values[key], buildingForms && buildingForms.forms);
    if (node.textContent !== text) node.textContent = text;
    const baseSize = Number(node.dataset.size || 22);
    node.style.fontSize = baseSize + 'px';
    const gap = node.dataset.countGap;
    if (gap !== undefined) {
      // Measure the number's drawn text (a Range works before and after the baseline span is added) in canvas pixels,
      // so a scaled editor preview gives the same position as the 1080-wide export.
      const numberNode = document.querySelector('[data-field="' + key + '"]');
      const canvas = document.getElementById('infographicCanvas');
      let right = Number(node.dataset.countRight);
      if (numberNode && canvas && numberNode.textContent.trim()) {
        const range = document.createRange();
        range.selectNodeContents(numberNode);
        const textBox = range.getBoundingClientRect();
        const canvasBox = canvas.getBoundingClientRect();
        const scale = canvasBox.width / (canvas.offsetWidth || 1080) || 1;
        if (textBox.width > 0) right = (textBox.left - canvasBox.left) / scale - Number(gap);
      }
      const width = Number(node.dataset.countWidth || 160);
      node.style.width = width + 'px';
      node.style.left = (right - width).toFixed(2) + 'px';
    }
    let current = baseSize;
    while (text && node.scrollWidth > node.clientWidth + 1 && current > 14) {
      current = Math.max(14, Number((current - 0.5).toFixed(2)));
      node.style.fontSize = current + 'px';
    }
  }
}
