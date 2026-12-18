window.QNA.setAll = function(data) {
  if ('headline' in data) {
    this.setHeadline(data.headline);
  }
  if ('date' in data) {
    this.setDate(data.date);
  }
  if ('image' in data) {
    this.setImage(data.image);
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
  if ('textSize' in data) {
    this.setHeadlineSize(data.textSize);
  }
  if ('renderMode' in data) {
    this.setRenderMode(data.renderMode);
  }
};
