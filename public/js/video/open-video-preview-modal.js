window.QNA=window.QNA||{};
window.QNA.openVideoPreviewModal=function openVideoPreviewModal(item,videoName,dateLabel){
 const modal=document.getElementById('videoPreviewModal'),title=document.getElementById('modalVideoTitle'),player=document.getElementById('modalVideo'),dl=document.getElementById('modalVideoDownload');
 if(!modal||!player){console.warn('[QNA video] preview modal missing');return;}
 if(title)title.textContent='🎬 '+videoName+' — '+dateLabel;
 player.src=item.savedUrl||'';
 if(item.poster)player.poster=item.poster;else player.removeAttribute('poster');
 if(dl){const rawUrl=item.savedUrl||'';dl.href=rawUrl?(rawUrl+(String(rawUrl).includes('?')?'&':'?')+'download=1'):'#';dl.dataset.videoFile=item.filename||String(rawUrl).split('?')[0].split('/').pop()||'';dl.download=videoName+' - '+dateLabel+'.mp4';}
 modal.style.display='flex';
 player.play().catch(()=>{});
};
