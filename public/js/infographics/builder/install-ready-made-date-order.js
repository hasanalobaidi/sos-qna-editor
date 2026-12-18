// The legacy layout may move the whole infographic section; retain the requested date-adjacent position.
function installReadyMadeDateOrder() {
  const QNA=window.QNA ||= {};
  const parent=document.getElementById('mainDateSection')?.parentElement;
  if(!parent||QNA.readyMadeDateObserver)return;
  QNA.readyMadeDateObserver=new MutationObserver(()=>QNA.positionReadyMadeAboveDate?.());
  QNA.readyMadeDateObserver.observe(parent,{childList:true});
  QNA.positionReadyMadeAboveDate?.();
}
if(typeof window!=='undefined'){window.QNA ||= {};window.QNA.installReadyMadeDateOrder=installReadyMadeDateOrder;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installReadyMadeDateOrder);else installReadyMadeDateOrder();}
