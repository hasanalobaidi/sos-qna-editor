window.QNA.setAll = function(data) {
  if ('headline' in data) {
    this.setHeadline(data.headline);
  }
  if ('callT1' in data) {
    this.setT1(data.callT1);
  }
  if ('callT2' in data) {
    this.setT2(data.callT2);
  }
  if ('callT3' in data) {
    this.setT3(data.callT3);
  }
  if ('date' in data) {
    this.setDate(data.date);
  }
  if ('image' in data) {
    this.setImage(data.image);
  }
  if ('imageFit' in data) {
    this.setImageFit(data.imageFit);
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
  if ('callLineHeight' in data) {
    this.setLineHeight(data.callLineHeight);
  }
  if ('callerXOffset' in data) {
    this.setCallerXOffset(data.callerXOffset);
  }
  if ('textSize' in data) {
    this.setHeadlineSize(data.textSize);
  }
  if ('renderMode' in data) {
    this.setRenderMode(data.renderMode);
  }
};
