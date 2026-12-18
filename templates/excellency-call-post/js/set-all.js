// This template's own field names: exT1 / exT2 / exT3 and exImageFit, deliberately
// distinct from اتصال الأمير's callT1..3 / imageFit so the two never collide in state
// or in a preview URL.
window.QNA.setAll = function(data) {
  if ('headline' in data) {
    this.setHeadline(data.headline);
  }
  if ('exT1' in data) {
    this.setT1(data.exT1);
  }
  if ('exT2' in data) {
    this.setT2(data.exT2);
  }
  if ('exT3' in data) {
    this.setT3(data.exT3);
  }
  if ('date' in data) {
    this.setDate(data.date);
  }
  if ('image' in data) {
    this.setImage(data.image);
  }
  if ('exImageFit' in data) {
    this.setImageFit(data.exImageFit);
  }
  if ('photoHeight' in data || 'picScale' in data || 'textGap' in data) {
    this.setPhotoFrame(data.photoHeight, data.picScale || 100, data.textGap || 0);
  }
  if ('imageY' in data) {
    this.setImagePosition(data.imageY);
  }
  if ('imageX' in data) {
    this.setImageXPosition(data.imageX);
  }
  if ('exLineHeight' in data) {
    this.setLineHeight(data.exLineHeight);
  }
  if ('exCallerXOffset' in data) {
    this.setCallerXOffset(data.exCallerXOffset);
  }
  if ('textSize' in data) {
    this.setHeadlineSize(data.textSize);
  }
  if ('renderMode' in data) {
    this.setRenderMode(data.renderMode);
  }
};
