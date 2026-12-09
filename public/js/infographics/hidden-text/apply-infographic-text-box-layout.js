// v3.10.99 — «⚙️ خيارات» per «عام» text box (template side): position and size.
//   <key>BoxX / <key>BoxY  moves the box (px on the 1080×1350 canvas; + = right / down)
//   <key>BoxSize           box size in % (100 = as designed), grows from the text's own edge
// Uses the CSS `translate` / `scale` properties, not `transform`, so it adds to a template's own
// transform (the builder's baseline fit) and never changes the layout the fit loops measure.
// Boxes without any of the three values are left exactly as the template drew them.
function applyInfographicTextBoxLayout(data, root) {
  const scope = root || (typeof document !== 'undefined' ? document : null);
  if (!scope || !data || typeof data !== 'object') return;
  const num = (v, d) => { const n = Number(v); return v === '' || v === null || v === undefined || !Number.isFinite(n) ? d : n; };
  for (const el of scope.querySelectorAll('[data-field], .builder-text[data-key], .builder-unit[data-key], [data-field-unit]')) {
    const key = el.dataset.field || el.dataset.key || (el.dataset.fieldUnit && !/\s/.test(el.dataset.fieldUnit.trim()) ? el.dataset.fieldUnit.trim() : '');
    if (!key || !['BoxSize', 'BoxX', 'BoxY'].some((s) => data[key + s] !== undefined)) continue;
    // v3.11.01: a text that owns its background element alone (data-field-unit="<key>", e.g. a ribbon)
    // moves / sizes that element — the text inside goes with it — instead of the text by itself.
    const owner = el.closest('[data-field-unit]');
    if (owner && owner !== el && owner.dataset.fieldUnit.trim() === key) continue;
    const size = Math.min(200, Math.max(50, num(data[key + 'BoxSize'], 100))) / 100;
    const x = num(data[key + 'BoxX'], 0);
    const y = num(data[key + 'BoxY'], 0);
    el.style.translate = x || y ? `${x}px ${y}px` : '';
    el.style.scale = size !== 1 ? String(size) : '';
    const align = getComputedStyle(el).textAlign;
    const ltr = getComputedStyle(el).direction === 'ltr';
    const edge = align === 'center' ? 'center' : (align === 'left' || (align === 'start' && ltr) || (align === 'justify' && ltr)) ? 'left' : 'right';
    el.style.transformOrigin = size !== 1 ? `${edge} top` : '';
  }
}

if (typeof window !== 'undefined') window.applyInfographicTextBoxLayout = applyInfographicTextBoxLayout;
if (typeof module !== 'undefined' && module.exports) module.exports = applyInfographicTextBoxLayout;
