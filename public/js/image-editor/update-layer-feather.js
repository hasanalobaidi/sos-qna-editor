import { state } from './state.js';
import { applyLayerMaskStyles } from './apply-layer-mask-styles.js';

export function updateLayerFeather(layerId, featherProps) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  if (featherProps.featherTop !== undefined) {
    layer.featherTop = Math.max(0, Math.min(100, featherProps.featherTop));
  }
  if (featherProps.featherBottom !== undefined) {
    layer.featherBottom = Math.max(0, Math.min(100, featherProps.featherBottom));
  }
  if (featherProps.featherLeft !== undefined) {
    layer.featherLeft = Math.max(0, Math.min(100, featherProps.featherLeft));
  }
  if (featherProps.featherRight !== undefined) {
    layer.featherRight = Math.max(0, Math.min(100, featherProps.featherRight));
  }
  if (featherProps.featherRadial !== undefined) {
    layer.featherRadial = Math.max(0, Math.min(100, featherProps.featherRadial));
  }

  applyLayerMaskStyles(layer);

  if (state.selectedLayerId === layerId) {
    const fields = [
      { slider: 'sliderFeatherTop', input: 'inputFeatherTop', val: 'valFeatherTop', prop: layer.featherTop },
      { slider: 'sliderFeatherBottom', input: 'inputFeatherBottom', val: 'valFeatherBottom', prop: layer.featherBottom },
      { slider: 'sliderFeatherLeft', input: 'inputFeatherLeft', val: 'valFeatherLeft', prop: layer.featherLeft },
      { slider: 'sliderFeatherRight', input: 'inputFeatherRight', val: 'valFeatherRight', prop: layer.featherRight },
      { slider: 'sliderFeatherRadial', input: 'inputFeatherRadial', val: 'valFeatherRadial', prop: layer.featherRadial }
    ];

    fields.forEach(f => {
      const s = document.getElementById(f.slider);
      const inp = document.getElementById(f.input);
      const v = document.getElementById(f.val);
      if (s && f.prop !== undefined) s.value = f.prop;
      if (inp && f.prop !== undefined) inp.value = f.prop;
      if (v && f.prop !== undefined) v.textContent = `${f.prop} %`;
    });
  }
}
