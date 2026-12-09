import { state } from './state.js';
import { applyLayerMaskStyles } from './apply-layer-mask-styles.js';

export function updateLayerCrop(layerId, cropProps) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  if (cropProps.cropTop !== undefined) {
    layer.cropTop = Math.max(0, Math.min(99, cropProps.cropTop));
  }
  if (cropProps.cropBottom !== undefined) {
    layer.cropBottom = Math.max(0, Math.min(99, cropProps.cropBottom));
  }
  if (cropProps.cropLeft !== undefined) {
    layer.cropLeft = Math.max(0, Math.min(99, cropProps.cropLeft));
  }
  if (cropProps.cropRight !== undefined) {
    layer.cropRight = Math.max(0, Math.min(99, cropProps.cropRight));
  }

  applyLayerMaskStyles(layer);

  if (state.selectedLayerId === layerId) {
    const fields = [
      { slider: 'sliderCropTop', input: 'inputCropTop', val: 'valCropTop', prop: layer.cropTop },
      { slider: 'sliderCropBottom', input: 'inputCropBottom', val: 'valCropBottom', prop: layer.cropBottom },
      { slider: 'sliderCropLeft', input: 'inputCropLeft', val: 'valCropLeft', prop: layer.cropLeft },
      { slider: 'sliderCropRight', input: 'inputCropRight', val: 'valCropRight', prop: layer.cropRight }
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
