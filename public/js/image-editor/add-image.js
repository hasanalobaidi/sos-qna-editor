import { state } from './state.js';
import { selectLayer } from './select-layer.js';
import { renderLayersList } from './render-layers-list.js';
import { setupLayerDragging } from './setup-layer-dragging.js';

export function addImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Calculate initial fit inside 800x600 workspace
        let scale = 1.0;
        const maxW = 400;
        const maxH = 300;
        if (img.width > maxW || img.height > maxH) {
          scale = Math.min(maxW / img.width, maxH / img.height);
        }
        
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        
        // Center alignment position
        const x = Math.round((800 - width) / 2);
        const y = Math.round((600 - height) / 2);
        
        const container = document.getElementById('canvasContainer');
        const layerEl = document.createElement('div');
        const layerId = Date.now() + Math.random().toString(36).substr(2, 5);
        
        layerEl.className = 'layer-element';
        layerEl.id = `layer-el-${layerId}`;
        layerEl.style.width = `${width}px`;
        layerEl.style.height = `${height}px`;
        layerEl.style.left = `${x}px`;
        layerEl.style.top = `${y}px`;
        layerEl.style.zIndex = state.layers.length + 1;
        
        const imgEl = document.createElement('img');
        imgEl.src = e.target.result;
        imgEl.alt = file.name || 'Layer Image';
        layerEl.appendChild(imgEl);
        container.appendChild(layerEl);
        
        const newLayer = {
          id: layerId,
          name: file.name || `صورة ${state.layers.length + 1}`,
          src: e.target.result,
          originalWidth: img.width,
          originalHeight: img.height,
          x: x,
          y: y,
          width: width,
          height: height,
          scale: 100, // starting adjustment scale
          fitScale: scale, // initial layout scaling ratio
          rotate: 0,
          opacity: 100,
          cropTop: 0,
          cropBottom: 0,
          cropLeft: 0,
          cropRight: 0,
          featherTop: 0,
          featherBottom: 0,
          featherLeft: 0,
          featherRight: 0,
          featherRadial: 0,
          flipX: false,
          flipY: false,
          borderRadius: 0,
          strokeWidth: 0,
          strokeColor: '#8a1538',
          strokeRoundness: 0,
          shadowBlur: 0,
          shadowColor: '#000000',
          shadowOpacity: 50,
          shadowX: 0,
          shadowY: 4,
          invert: 0,
          brightness: 100,
          contrast: 100,
          grayscale: 0,
          zIndex: state.layers.length + 1,
          el: layerEl
        };
        
        state.layers.push(newLayer);
        
        // Wire movements
        setupLayerDragging(newLayer);
        
        // Update selection & lists
        selectLayer(layerId);
        renderLayersList();
        
        resolve(newLayer);
      };
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsDataURL(file);
  });
}
