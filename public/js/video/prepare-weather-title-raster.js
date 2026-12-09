// Rasterize the shaped Arabic line once, before applying subpixel animation transforms.
// This prevents Chromium from re-hinting glyphs and moving their baselines as scale changes.
function prepareWeatherTitleRaster(node) {
 if(!node){console.warn('[QNA video] title node missing');return null;}
 if(node.__qnaTitleRaster) return node.__qnaTitleRaster;
 const style=getComputedStyle(node),text=node.textContent,width=parseFloat(style.width),size=parseFloat(style.fontSize),lineHeight=parseFloat(style.lineHeight);
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx||!text||!Number.isFinite(width)||!Number.isFinite(size))return null;
 const font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
 if(document.fonts&&!document.fonts.check(style.fontWeight+' '+style.fontSize+' din'))return null;
 ctx.font=font;ctx.direction='rtl';ctx.textAlign='center';
 const measure=ctx.measureText(text);
 const baseline=(lineHeight-measure.fontBoundingBoxAscent-measure.fontBoundingBoxDescent)/2+measure.fontBoundingBoxAscent;
 const top=baseline-measure.actualBoundingBoxAscent,bottom=baseline+measure.actualBoundingBoxDescent;
 const height=Math.ceil(Math.max(lineHeight,bottom)+4);
 canvas.width=Math.ceil(width*2);canvas.height=height*2;
 ctx.scale(2,2);ctx.font=font;ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle=style.color;ctx.fillText(text,width/2,baseline);
 canvas.style.cssText='position:absolute;left:0;top:0;width:'+width+'px;height:'+height+'px;pointer-events:none;';
 node.style.height=height+'px';node.style.paddingBottom='0';node.replaceChildren(canvas);node.setAttribute('aria-label',text);
 node.__qnaTitleRaster={width:measure.actualBoundingBoxLeft+measure.actualBoundingBoxRight,height:bottom-top,centerY:(top+bottom)/2,centerX:width/2+(measure.actualBoundingBoxRight-measure.actualBoundingBoxLeft)/2};
 return node.__qnaTitleRaster;
}
if(typeof module!=='undefined')module.exports=prepareWeatherTitleRaster;
if(typeof window!=='undefined'){window.QNA=window.QNA||{};window.QNA.prepareWeatherTitleRaster=prepareWeatherTitleRaster;}
