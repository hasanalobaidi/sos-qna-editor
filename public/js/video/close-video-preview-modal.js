window.QNA=window.QNA||{};
window.QNA.closeVideoPreviewModal=function closeVideoPreviewModal(){
 const modal=document.getElementById('videoPreviewModal'),player=document.getElementById('modalVideo');
 if(!modal){console.warn('[QNA video] preview modal missing');return;}
 if(player){player.pause();player.removeAttribute('src');player.load();}
 modal.style.display='none';
};
