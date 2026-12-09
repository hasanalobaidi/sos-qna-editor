import { renderLayersToCanvas } from './render-layers-to-canvas.js';
import { saveDesignToArchive } from './save-design-to-archive.js';

// Downloads the composed canvas as a PNG. The compositing itself lives in
// render-layers-to-canvas.js, shared with "Use in post", so the two can never
// again disagree about which layer types they draw.
export function exportCanvas() {
  return renderLayersToCanvas().then(canvas => {
    const filename = `design_${new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)}.png`;
    const dataUrl = canvas.toDataURL('image/png');

    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.click();

    // Archived as an EDITABLE copy: the flattened PNG plus the layer model, so the
    // design can be reopened from /design-archive rather than rebuilt by hand.
    return saveDesignToArchive(dataUrl, filename);
  });
}
