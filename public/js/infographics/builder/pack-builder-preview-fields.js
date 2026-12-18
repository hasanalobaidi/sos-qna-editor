// Builder-only URL transport; archived/editor values remain ordinary JSON.
function packBuilderPreviewFields(fields, template) {
  if (template!=='infographic-builder' || !fields || typeof fields!=='object' || Array.isArray(fields)) return fields;
  if (Object.hasOwn(fields,'builderPacked')) return fields;
  const json=JSON.stringify(fields);
  if (encodeURIComponent(json).length<4000) return fields;
  const bytes=new TextEncoder().encode(json);
  const dictionary=new Map();for(let i=0;i<256;i++)dictionary.set(String.fromCharCode(i),i);
  let word='',next=256;const codes=[];
  for(const byte of bytes){const char=String.fromCharCode(byte),joined=word+char;if(dictionary.has(joined))word=joined;else{codes.push(dictionary.get(word));if(next<65535)dictionary.set(joined,next++);word=char;}}
  if(word)codes.push(dictionary.get(word));
  let raw='';for(const code of codes)raw+=String.fromCharCode(code&255,code>>>8);
  const packed='lzw1:'+btoa(raw).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  const result={builderPacked:packed};
  return encodeURIComponent(JSON.stringify(result)).length<encodeURIComponent(json).length?result:fields;
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.packBuilderPreviewFields=packBuilderPreviewFields;}
if(typeof module!=='undefined'&&module.exports)module.exports=packBuilderPreviewFields;
