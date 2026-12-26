window.QNA = window.QNA || {};

// Runs MODNet on one image URL. Returns { canvas (original pixels), width, height, mask (Uint8ClampedArray 0–255 per pixel) }.
// Nothing is generated or redrawn: the mask only decides which original pixels stay visible.
window.QNA.computePortraitAlphaMask = async function computePortraitAlphaMask(imageUrl) {
  const { T, model, processor } = await window.QNA.loadPortraitMattingModel();
  const image = await T.RawImage.fromURL(imageUrl);
  const { pixel_values } = await processor(image);
  const output = await model({ input: pixel_values });
  const tensor = output[Object.keys(output)[0]][0];
  const maskImage = await T.RawImage.fromTensor(tensor.mul(255).to('uint8')).resize(image.width, image.height);
  const canvas = image.toCanvas();
  return { canvas, width: image.width, height: image.height, mask: new Uint8ClampedArray(maskImage.data) };
};
