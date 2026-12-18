export function setImage(url) {
  const wrap = document.getElementById('speakerAvatarWrap');
  const img = document.getElementById('speakerImage');
  if (!wrap || !img) return;
  if (url) {
    img.src = url;
    wrap.style.display = 'block';
  } else {
    img.removeAttribute('src');
    wrap.style.display = 'none';
  }
}
