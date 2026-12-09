import { state } from './state.js';
import { updateLayerTransform } from './update-layer-transform.js';
import { updateLayerCrop } from './update-layer-crop.js';
import { updateLayerFeather } from './update-layer-feather.js';
import { selectLayer } from './select-layer.js';

export function resetLayerAdjustments(layerId) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  layer.scale = 100;
  layer.rotate = 0;
  layer.opacity = 100;
  layer.flipX = false;
  layer.flipY = false;
  layer.borderRadius = 0;

  layer.cropTop = 0;
  layer.cropBottom = 0;
  layer.cropLeft = 0;
  layer.cropRight = 0;

  layer.featherTop = 0;
  layer.featherBottom = 0;
  layer.featherLeft = 0;
  layer.featherRight = 0;
  layer.featherRadial = 0;

  layer.shadowBlur = 0;
  layer.shadowColor = '#000000';
  layer.shadowOpacity = 50;
  layer.shadowX = 0;
  layer.shadowY = 4;

  layer.invert = 0;
  layer.brightness = 100;
  layer.contrast = 100;
  layer.grayscale = 0;

  updateLayerTransform(layer.id, {});
  updateLayerCrop(layer.id, { cropTop: 0, cropBottom: 0, cropLeft: 0, cropRight: 0 });
  updateLayerFeather(layer.id, { featherTop: 0, featherBottom: 0, featherLeft: 0, featherRight: 0 });

  selectLayer(layer.id);
}
