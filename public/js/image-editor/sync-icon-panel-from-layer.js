// Shows the icon colour control only for layers that ARE library icons.
//
// Icons are image layers, so the generic image panels already apply to them; this
// is the one extra control that only makes sense when the image was generated from
// the icon library and can therefore be regenerated in another colour.
export function syncIconPanelFromLayer(layer) {
  const panel = document.getElementById('sectionIconColor');
  if (!panel) return;
  const isIcon = Boolean(layer && layer.iconId);
  panel.style.display = isIcon ? 'block' : 'none';
  if (!isIcon) return;

  const picker = document.getElementById('iconLayerColor');
  if (picker) picker.value = layer.iconColor || '#8a1538';
}
