// Two layer-local halves share one canvas box/key, preserving the template's existing stacking.
export function linkBuilderPortraitCaptions(values = {}) {
  const canvas = document.getElementById('canvas');
  if (!canvas) { console.warn('[QNA] linked portrait canvas missing'); return; }
  const portraits = Array.from(document.querySelectorAll('#builderPortraits .builder-portrait-group'));
  const links = [];
  for (const portrait of portraits) {
    const spec = portrait.querySelector('.builder-portrait')?.__spec;
    const lead = spec?.unit?.[0];
    if (!lead) continue;
    const caption = document.querySelector('#builderTexts .builder-unit[data-key="'+CSS.escape(lead)+'"], #builderTexts > .builder-text[data-key="'+CSS.escape(lead)+'"]');
    if (!caption) { console.warn('[QNA] portrait captions missing', spec.key); continue; }
    delete portrait.dataset.fieldUnit;
    portrait.style.translate = '';
    portrait.style.scale = '';
    links.push({portrait,caption,key:spec.key,lead});
  }
  // Caption-specific adjustments remain independent inputs; the image key controls the linked object.
  window.applyInfographicTextBoxLayout?.(values);
  const canvasRect = canvas.getBoundingClientRect();
  const scale = canvasRect.width / (canvas.offsetWidth || 1080) || 1;
  for (const {portrait,caption,key,lead} of links) {
    const boxes = [portrait,caption].map(element => {
      const rect = element.getBoundingClientRect();
      return rect.width && rect.height
        ? {x:(rect.left-canvasRect.left)/scale,y:(rect.top-canvasRect.top)/scale,w:rect.width/scale,h:rect.height/scale}
        : {x:parseFloat(element.style.left)||0,y:parseFloat(element.style.top)||0,w:parseFloat(element.style.width)||0,h:parseFloat(element.style.height)||0};
    });
    const x = Math.min(...boxes.map(b=>b.x)), y = Math.min(...boxes.map(b=>b.y));
    const w = Math.max(...boxes.map(b=>b.x+b.w))-x, h = Math.max(...boxes.map(b=>b.y+b.h))-y;
    for (const element of [portrait,caption]) {
      const wrapper = document.createElement('div');
      wrapper.className = 'builder-linked-portrait-half';
      wrapper.dataset.fieldUnit = key;
      wrapper.dataset.linkedPortrait = key;
      wrapper.dataset.linkedCaption = lead;
      wrapper.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;text-align:center;pointer-events:none;`;
      const hidden = values[key+'Hidden'];
      wrapper.classList.toggle('is-hidden',hidden===true||hidden==='1');
      element.__linkedPortraitPosition = {left:element.style.left,top:element.style.top};
      element.style.left = (parseFloat(element.style.left)-x)+'px';
      element.style.top = (parseFloat(element.style.top)-y)+'px';
      element.before(wrapper);
      wrapper.append(element);
    }
  }
}
