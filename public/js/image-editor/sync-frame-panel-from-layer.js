// Fills the Image frame panel from the selected layer. Re-read on every selection change,
// so one frame's zoom can never be shown against — or applied to — the next.
export function syncFramePanelFromLayer(layer) {
  const zoom = document.getElementById('frameZoom');
  if (!zoom) return;
  const isFrame = Boolean(layer && layer.type === 'frame');
  const g = (k, d) => (isFrame && layer[k] != null ? layer[k] : d);

  const set = (id, val, suffix) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
    const out = document.getElementById('val' + id.charAt(0).toUpperCase() + id.slice(1));
    if (out) out.textContent = suffix ? `${val} ${suffix}` : String(val);
  };
  set('frameZoom', g('imgZoom', 100), '%');
  set('frameOffsetX', g('imgOffsetX', 0), 'px');
  set('frameOffsetY', g('imgOffsetY', 0), 'px');
  set('frameRadius', g('frameRadius', 0), 'px');
  set('frameBorderWidth', g('borderWidth', 0), 'px');
  set('frameShadowBlur', g('shadowBlur', 0), 'px');
  set('frameGradStrength', g('gradStrength', 0), '%');
  set('frameGradAngle', g('gradAngle', 180), '\u00B0');
  set('frameGradStart', g('gradStart', 40), '%');
  const gc = document.getElementById('frameGradColor');
  if (gc) gc.value = g('gradColor', '#000000');

  const colour = document.getElementById('frameBorderColor');
  if (colour) colour.value = g('borderColor', '#8a1538');

  for (const btn of document.querySelectorAll('[data-fit-mode]')) {
    btn.classList.toggle('is-active', isFrame && btn.dataset.fitMode === g('fitMode', 'cover'));
  }
  for (const btn of document.querySelectorAll('[data-frame-shape]')) {
    btn.classList.toggle('is-active', isFrame && btn.dataset.frameShape === g('frameShape', 'rect'));
  }
  // "Replace" is only meaningful once there is something to replace.
  const btnReplace = document.getElementById('btnFrameReplace');
  if (btnReplace) btnReplace.textContent = (isFrame && layer.src)
    ? (document.documentElement.lang === 'en' ? '🔄 Replace image' : '🔄 استبدال الصورة')
    : (document.documentElement.lang === 'en' ? '➕ Add image' : '➕ إضافة صورة');
}
