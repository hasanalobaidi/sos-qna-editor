window.QNA = window.QNA || {};

// Loads the MODNet portrait-matting model once (transformers.js + ONNX Runtime Web) and caches it.
// WebGPU when the browser has it, otherwise WebAssembly. Model files come from Hugging Face (~25 MB, cached by the browser).
window.QNA.loadPortraitMattingModel = function loadPortraitMattingModel() {
  if (window.QNA.portraitMattingModelPromise) return window.QNA.portraitMattingModelPromise;
  window.QNA.portraitMattingModelPromise = (async () => {
    const T = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.5');
    let device = 'wasm';
    try { if (navigator.gpu && await navigator.gpu.requestAdapter()) device = 'webgpu'; } catch (_) {}
    const model = await T.AutoModel.from_pretrained('Xenova/modnet', { device, dtype: 'fp32' });
    const processor = await T.AutoProcessor.from_pretrained('Xenova/modnet');
    return { T, model, processor, device };
  })();
  window.QNA.portraitMattingModelPromise.catch(() => { window.QNA.portraitMattingModelPromise = null; });
  return window.QNA.portraitMattingModelPromise;
};
