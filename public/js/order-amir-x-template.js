window.QNA = window.QNA || {};
window.QNA.orderAmirXTemplate = function orderAmirXTemplate(templates) {
  const result=[];
  let xTemplate;
  for(const template of templates) {
    if(template.id==='amir-x-post') xTemplate=template;
    else result.push(template);
  }
  if(xTemplate) {
    let index=result.length;
    for(let i=0;i<result.length;i++) if(result[i].id==='amir-post') index=i+1;
    result.splice(index,0,xTemplate);
  }
  return result;
};
