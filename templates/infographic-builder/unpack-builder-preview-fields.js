export function unpackBuilderPreviewFields(fields) {
  if (!fields?.builderPacked) return fields;
  if (typeof fields.builderPacked!=='string'||!fields.builderPacked.startsWith('lzw1:')) throw new Error('Unrecognised builder preview data');
  const raw=atob(fields.builderPacked.slice(5).replaceAll('-','+').replaceAll('_','/'));
  if(raw.length%2||!raw.length)throw new Error('Invalid builder preview data');
  const dictionary=Array.from({length:256},(_,i)=>String.fromCharCode(i));
  let previous='',output='';
  for(let i=0;i<raw.length;i+=2){const code=raw.charCodeAt(i)+(raw.charCodeAt(i+1)<<8);const entry=dictionary[code]??(previous&&code===dictionary.length?previous+previous[0]:null);if(entry===null)throw new Error('Invalid builder preview code');output+=entry;if(previous&&dictionary.length<65535)dictionary.push(previous+entry[0]);previous=entry;}
  const value=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(output,char=>char.charCodeAt(0))));
  if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('Invalid builder preview fields');
  return value;
}
