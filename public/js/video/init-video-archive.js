window.QNA=window.QNA||{};
window.QNA.initVideoArchive=function initVideoArchive(){
 const $=id=>document.getElementById(id);
 if(!$('archiveGrid')||!$('status')){console.warn('[QNA video] archive DOM missing');return;}
 const latn=s=>String(s??'').replace(/[\u0660-\u0669]/g,d=>d.charCodeAt(0)-1632).replace(/[\u06F0-\u06F9]/g,d=>d.charCodeAt(0)-1776);
 let isAdminViewer=false;
 const adminCheckPromise=(async()=>{
  try{
   let stored=null;try{stored=JSON.parse(localStorage.getItem('qnaEditorProfile')||'null');}catch(_){}
   const [edRes,admRes]=await Promise.all([fetch('/api/editor',{cache:'no-store'}),fetch('/api/admin/video/status',{cache:'no-store'})]);
   const ed=edRes.ok?await edRes.json():null;
   const active=(stored&&(stored.name||stored.email))?stored:ed;
   const name=String(active?.name||'').replace(/\s+/g,' ').trim();
   const email=String(active?.email||'').replace(/\s+/g,'').trim().toLowerCase();
   const isTest=/^admin\s*test$/i.test(name);
   const isHasanAdmin=!isTest&&(email==='h.hussein@qna.org.qa'||['admin','ADMIN حسن العبيدي','حسن العبيدي','حسن قاسم العبيدي'].includes(name));
   if(admRes.ok&&(isHasanAdmin||(!isTest&&!name&&!email))){
    isAdminViewer=true;
   }
   if(admRes.ok&&isHasanAdmin){
    if($('videoEditorNavBtn')){$('videoEditorNavBtn').hidden=false;$('videoEditorNavBtn').style.display='';}
    if(typeof window.QNA.probeLocalAeBridge==='function')window.QNA.probeLocalAeBridge().catch(()=>{});
   }
  }catch(_){}
 })();
 let mode='active';
 let section=window.QNA.syncVideoArchiveSectionUi?window.QNA.syncVideoArchiveSectionUi({action:'readUrlSection'}):'main';
 const setSection=(next,pushUrl=true)=>{
  section=next==='languages'?'languages':'main';
  if(window.QNA.syncVideoArchiveSectionUi)window.QNA.syncVideoArchiveSectionUi({section,$,latn,pushUrl});
  load();
 };
 const setTab=next=>{
  mode=next;
  if($('tabActive'))$('tabActive').classList.toggle('active',mode==='active');
  if($('tabTrash'))$('tabTrash').classList.toggle('active',mode==='trash');
  if($('trashNoticeBanner'))$('trashNoticeBanner').style.display=mode==='trash'?'flex':'none';
  load();
 };
 const load=async()=>{
  try{
   const url=mode==='trash'?'/api/video-archive/trash':'/api/video-archive';
   const [response]=await Promise.all([fetch(url,{cache:'no-store'}),adminCheckPromise]);if(!response.ok)throw new Error('تعذر تحميل الأرشيف');const result=await response.json();
   const rawItems=result.items||[];
   const partitioned=window.QNA.filterVideoArchiveBySection?window.QNA.filterVideoArchiveBySection(rawItems,section):{mainItems:rawItems,languagesItems:[],currentItems:rawItems};
   const allItems=partitioned.currentItems;
   if(window.QNA.syncVideoArchiveSectionUi)window.QNA.syncVideoArchiveSectionUi({section,$,latn,mainCount:mode==='active'?partitioned.mainItems.length:(typeof result.activeMainCount==='number'?result.activeMainCount:partitioned.mainItems.length),languagesCount:mode==='active'?partitioned.languagesItems.length:(typeof result.activeLanguagesCount==='number'?result.activeLanguagesCount:partitioned.languagesItems.length)});
   const secTrashCount=section==='languages'?(typeof result.trashLanguagesCount==='number'?result.trashLanguagesCount:(result.trashCount||0)):(typeof result.trashMainCount==='number'?result.trashMainCount:(result.trashCount||0));
   const secActiveCount=section==='languages'?(typeof result.activeLanguagesCount==='number'?result.activeLanguagesCount:result.activeCount):(typeof result.activeMainCount==='number'?result.activeMainCount:result.activeCount);
   if(mode==='active'){
    if($('tabActiveBadge'))$('tabActiveBadge').textContent=latn(allItems.length);
    if($('tabTrashBadge'))$('tabTrashBadge').textContent=latn(secTrashCount);
   }else{
    if($('tabTrashBadge'))$('tabTrashBadge').textContent=latn(allItems.length);
    if($('tabActiveBadge')&&typeof secActiveCount==='number')$('tabActiveBadge').textContent=latn(secActiveCount);
   }
   const describeSource=window.QNA.describeArchiveVideoSource||(it=>({sourceEngine:it.sourceEngine||'qna-editor',clipVariant:it.clipVariant||'insta-ar',clipFormatLabel:it.clipFormatLabel||'Arabic Insta and X Size',clipFormatBadgeText:'📐 مقاس إنستا و X عربي \u2066(1080×1350)\u2069',sourceNoteText:'🖥️  تم الإنتاج بواسطة محرر فيديو QNA — Done with QNA Video Editor',maxMbLabel:'25 MB'}));
   const variantSel=$('clipVariantFilter')?$('clipVariantFilter').value:'';
   const sourceSel=$('sourceEngineFilter')?$('sourceEngineFilter').value:'';
   const items=allItems.filter(i=>{
    const m=describeSource(i);
    return (!$('period').value||i.period===$('period').value)&&(!$('date').value||i.date===$('date').value)&&(!variantSel||m.clipVariant===variantSel)&&(!sourceSel||m.sourceEngine===sourceSel);
   });
   $('archiveGrid').replaceChildren();
   const pageLabel=section==='languages'?'«ارشيف فيديوهات اللغات»':'أرشيف الفيديو Desk';
   $('status').textContent=mode==='trash'?(items.length?latn(items.length)+' فيديو في سلة المحذوفات (يحذف تلقائياً بعد 24 ساعة)':'سلة المحذوفات فارغة'):(items.length?latn(items.length)+' فيديو جاهز في '+pageLabel:(section==='languages'?'لا توجد فيديوهات محفوظة في «ارشيف فيديوهات اللغات» لهذه الفترة':'لا توجد فيديوهات محفوظة لهذه الفترة'));
   const daySepState={lastDayKey:''};
   for(const item of items){
    const srcMeta=describeSource(item);
    const baseName=item.period==='evening'?'حالة الطقس مسائي':item.period==='morning'?'حالة الطقس صباحي':(item.headline||'حالة الطقس');
    const videoName=baseName+' — '+srcMeta.clipFormatLabel;
    const dateLabel=latn(item.dateLabel||new Intl.DateTimeFormat('ar-QA-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric',numberingSystem:'latn',timeZone:'Asia/Qatar'}).format(new Date(item.date+'T12:00:00+03:00'))).replace(/،/g,'');
    const clipLang=window.QNA.resolveArchiveItemLang?window.QNA.resolveArchiveItemLang({id:item.id,lang:item.lang,clipVariant:srcMeta.clipVariant}):'ar';
    const rawTrashStamp=item.deletedAt||item.savedAt||'';
    const trashMs=typeof rawTrashStamp==='number'?rawTrashStamp:Date.parse(String(rawTrashStamp));
    const trashDayLabel=Number.isFinite(trashMs)&&trashMs>0?latn(new Intl.DateTimeFormat('ar-QA-u-nu-latn',{day:'numeric',month:'long',year:'numeric',numberingSystem:'latn',timeZone:'Asia/Qatar'}).format(new Date(trashMs))):'';
    const trashClock=window.QNA.formatArchiveTimeWithPeriod?window.QNA.formatArchiveTimeWithPeriod(rawTrashStamp,'ar',{includeSeconds:true,padHour:true,itemLang:clipLang}):(Number.isFinite(trashMs)&&trashMs>0?latn(new Date(trashMs).toLocaleTimeString('ar-QA-u-nu-latn',{hour:'2-digit',minute:'2-digit',second:'2-digit',numberingSystem:'latn',timeZone:'Asia/Qatar'})):'');
    const savedTime=[trashDayLabel,trashClock].filter(Boolean).join(' · ');
    const savedMs=typeof item.savedAt==='number'?item.savedAt:Date.parse(String(item.savedAt||''));
    const exportClock=window.QNA.formatArchiveTimeWithPeriod?window.QNA.formatArchiveTimeWithPeriod(item.savedAt,'ar',{includeSeconds:true,padHour:true,itemLang:clipLang}):(Number.isFinite(savedMs)&&savedMs>0?latn(new Date(savedMs).toLocaleTimeString('ar-QA-u-nu-latn',{hour:'2-digit',minute:'2-digit',second:'2-digit',numberingSystem:'latn',timeZone:'Asia/Qatar'})):'');
    const approved=item.approval==='approved';
    const card=document.createElement('article');card.className='video-card';card.dataset.id=item.id;card.dataset.sourceEngine=srcMeta.sourceEngine;card.dataset.clipVariant=srcMeta.clipVariant;
    const title=document.createElement('h2');title.textContent=videoName;const day=document.createElement('bdi');day.style.display='block';day.textContent=dateLabel+' — ⏰ '+exportClock;title.appendChild(day);card.appendChild(title);
    const formatBadge=document.createElement('p');formatBadge.className='badge video-format-badge';formatBadge.textContent=srcMeta.clipFormatBadgeText;card.appendChild(formatBadge);
    const reviewBadge=document.createElement('p');reviewBadge.className='badge video-review-note-badge';reviewBadge.style.cssText=approved?'background:rgba(14,112,60,0.28);border-color:rgba(16,185,129,0.55);color:#d1fae5;font-weight:700':'background:rgba(180,83,9,0.28);border-color:rgba(245,158,11,0.55);color:#fef08a;font-weight:700';reviewBadge.textContent='يرجى المراجعة قبل النشر';card.appendChild(reviewBadge);
    if(item.testBackground){const badge=document.createElement('p');badge.className='badge';badge.textContent='خلفية تجريبية — النص الأصلي ظاهر';card.appendChild(badge);}
    const wrap=document.createElement('div');wrap.className='video-media-wrap';
    const pill=document.createElement('div');pill.className='info-approval-pill info-approval-'+(approved?'approved':'training');
    pill.title=approved?'معتمد — يرجى المراجعة قبل النشر':'محفوظ لأغراض التدريب والاختبار — غير معتمد للنشر';
    pill.textContent=approved?'✅ معتمد':'⚠️ غير معتمد / للتدريب';
    const previewBtn=document.createElement('button');previewBtn.type='button';previewBtn.className='video-preview-badge';previewBtn.title='معاينة الفيديو بحجم كبير';previewBtn.textContent='👁️ معاينة';
    previewBtn.onclick=()=>{if(window.QNA.openVideoPreviewModal)window.QNA.openVideoPreviewModal(item,videoName,dateLabel);};
    const video=document.createElement('video');video.controls=true;video.preload=item.poster?'none':'metadata';video.src=item.savedUrl;if(item.poster)video.poster=item.poster;
    wrap.append(video,pill,previewBtn);
    if(mode==='active'&&isAdminViewer){
     const notifyBtn=document.createElement('button');notifyBtn.type='button';notifyBtn.className='video-preview-badge video-admin-notify-btn circle-btn-admin-notify';
     notifyBtn.dataset.adminNotifyId=item.id;notifyBtn.dataset.adminNotifyFile=item.filename||'';notifyBtn.dataset.adminNotifyUrl=item.savedUrl||'';
     notifyBtn.title='إرسال تنبيه مخصّص لهذا الفيديو (الأدمن فقط)';notifyBtn.textContent='📣';
     notifyBtn.style.cssText='top:46px;inset-inline-start:8px;background:#8A1538;border-color:#c98da0;padding:6px 12px;font-size:15px;';
     notifyBtn.onclick=e=>{e.stopPropagation();if(window.QNA.openAdminVideoNotificationDialog)window.QNA.openAdminVideoNotificationDialog({id:item.id,file:item.filename,videoUrl:item.savedUrl,posterUrl:item.poster,title:videoName+' — '+dateLabel,formatBadge:srcMeta.clipFormatBadgeText});};
     wrap.appendChild(notifyBtn);
    }
    if(mode==='trash'){
     const rem=document.createElement('div');rem.className='trash-countdown-pill';
     rem.textContent='⏱️ '+latn(window.QNA.formatVideoTrashRemaining?window.QNA.formatVideoTrashRemaining(item.remainingMs):'24 ساعة');
     wrap.appendChild(rem);
    }
    card.appendChild(wrap);
    const sourceBadge=document.createElement('p');sourceBadge.className='badge video-source-note-badge';sourceBadge.style.cssText='display:flex;flex-direction:column;gap:2px;line-height:1.4';
    const sourceAr=document.createElement('span');sourceAr.dir='rtl';sourceAr.textContent=srcMeta.sourceNoteArLine||(srcMeta.sourceNoteText?String(srcMeta.sourceNoteText).split('\n')[0]:'🖥️  تم الإنتاج بواسطة محرر فيديو QNA');
    const sourceEn=document.createElement('span');sourceEn.dir='ltr';sourceEn.style.cssText='text-align:right;opacity:0.92;font-size:13px';sourceEn.textContent=srcMeta.sourceNoteEnLine||srcMeta.sourceNoteEn||'Done with QNA Video Editor';
    sourceBadge.append(sourceAr,'\n',sourceEn);card.appendChild(sourceBadge);
    if(mode==='trash'){const info=document.createElement('p');info.textContent='في سلة المحذوفات منذ '+savedTime;card.appendChild(info);}
    if(item.bytes){const size=document.createElement('p');size.dir='rtl';size.style.textAlign='right';const sizeVal=document.createElement('bdi');sizeVal.dir='ltr';sizeVal.textContent=latn((item.bytes/1000000).toFixed(2))+' MB / '+srcMeta.maxMbLabel;size.append('الحجم: ',sizeVal);card.appendChild(size);}
    const actions=document.createElement('div');actions.className='video-actions-row';
    if(mode==='active'){
     const dlUrl=item.savedUrl?(item.savedUrl+(String(item.savedUrl).includes('?')?'&':'?')+'download=1'):'#';
     const a=document.createElement('a');a.className='download';a.href=dlUrl;a.dataset.videoFile=item.filename||String(item.savedUrl||'').split('?')[0].split('/').pop()||'';a.download=videoName+' - '+dateLabel+'.mp4';a.textContent='⬇ تنزيل MP4';actions.appendChild(a);
     if(isAdminViewer&&window.QNA.switchVideoArchiveApproval){
      const approvalBtn=window.QNA.switchVideoArchiveApproval({item,statusEl:$('status'),onSwitched:()=>load()});
      if(approvalBtn)actions.appendChild(approvalBtn);
     }
     const del=document.createElement('button');del.type='button';del.className='video-action-btn video-action-delete';del.textContent='🗑️ حذف';
     del.onclick=async()=>{
      const res=await fetch('/api/video-archive/delete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:item.id})});
      const out=await res.json();if(!res.ok||!out.ok){$('status').textContent=out.error||'فشل نقل الفيديو إلى سلة المحذوفات';return;}
      $('status').textContent='تم نقل الفيديو إلى سلة المحذوفات (يبقى لمدة 24 ساعة قبل الحذف النهائي)';load();
     };
     actions.appendChild(del);
    }else{
     const restore=document.createElement('button');restore.type='button';restore.className='video-action-btn video-action-restore';restore.textContent='↩️ استعادة';
     restore.onclick=async()=>{
      const res=await fetch('/api/video-archive/restore',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:item.id})});
      const out=await res.json();if(!res.ok||!out.ok){$('status').textContent=out.error||'فشل استعادة الفيديو';return;}
      $('status').textContent='✓ تمت استعادة الفيديو إلى الأرشيف النشط';load();
     };
     const perm=document.createElement('button');perm.type='button';perm.className='video-action-btn video-action-delete';perm.textContent='🗑️ حذف نهائي';
     perm.onclick=async()=>{
      const res=await fetch('/api/video-archive/permanent-delete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:item.id})});
      const out=await res.json();if(!res.ok||!out.ok){$('status').textContent=out.error||'فشل الحذف النهائي';return;}
      $('status').textContent='✓ تم حذف الفيديو نهائياً';load();
     };
     actions.append(restore);if(result.canDeleteForever===true)actions.append(perm); // v3.14.260: admin only
    }
    card.appendChild(actions);
    const details=document.createElement('details'),summary=document.createElement('summary'),pre=document.createElement('pre');summary.textContent='مصدر البيانات والأرقام وحالة التنبيه';pre.textContent=JSON.stringify({source:item.source,values:item.values,notification:item.notification},null,2);details.append(summary,pre);card.appendChild(details);if(window.QNA.appendArchiveDaySeparatorIfNeeded)window.QNA.appendArchiveDaySeparatorIfNeeded($('archiveGrid'),item,daySepState,{uiLang:'ar',preferDeletedAt:mode==='trash'});$('archiveGrid').appendChild(card);
   }
  }catch(e){$('status').textContent=e.message;}
 };
 if($('archivePageMainBtn'))$('archivePageMainBtn').onclick=e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();setSection('main',true);}};
 if($('archivePageLanguagesBtn'))$('archivePageLanguagesBtn').onclick=e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();setSection('languages',true);}};
 window.addEventListener('popstate',()=>{setSection(window.QNA.syncVideoArchiveSectionUi?window.QNA.syncVideoArchiveSectionUi({action:'readUrlSection'}):'main',false);});
 if(window.QNA.syncVideoArchiveSectionUi)window.QNA.syncVideoArchiveSectionUi({section,$,latn,pushUrl:false});
 if($('tabActive'))$('tabActive').onclick=()=>setTab('active');
 if($('tabTrash'))$('tabTrash').onclick=()=>setTab('trash');
 if($('modalVideoClose'))$('modalVideoClose').onclick=()=>{if(window.QNA.closeVideoPreviewModal)window.QNA.closeVideoPreviewModal();};
 if($('videoPreviewModal'))$('videoPreviewModal').onclick=e=>{if(e.target===$('videoPreviewModal')&&window.QNA.closeVideoPreviewModal)window.QNA.closeVideoPreviewModal();};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&window.QNA.closeVideoPreviewModal)window.QNA.closeVideoPreviewModal();});
 $('refresh').onclick=load;$('period').onchange=load;$('date').onchange=load;if($('clipVariantFilter'))$('clipVariantFilter').onchange=load;if($('sourceEngineFilter'))$('sourceEngineFilter').onchange=load;load();
 if(typeof io==='function'){const sock=window.QNA.videoArchiveSocket=io();sock.on('video:archive-new',load);sock.on('video:archive-approval-changed',load);}
 // v3.13.39 — active tab: rebuild only when the list changed (reload-video-archive-if-changed.js; saves re-downloading every MP4).
 setInterval(()=>{if(window.QNA.bandwidthSaver)return;/* v3.13.40 bandwidth saver: auto-refresh paused (socket 'video:archive-new' + «تحديث» still work) */if(!document.hidden&&![...document.querySelectorAll('video')].some(v=>!v.paused)){if(mode!=='trash'&&typeof window.QNA.reloadVideoArchiveIfChanged==='function')window.QNA.reloadVideoArchiveIfChanged('/api/video-archive',load);else load();}},60000);
};
window.QNA.initVideoArchive();
