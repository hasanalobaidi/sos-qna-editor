window.QNA=window.QNA||{};
window.QNA.installVideoLinks=function installVideoLinks(){
 if(!document.body){console.warn('[QNA video] document.body missing');return;}
 try{
  if(!localStorage.getItem('qnaVideoToastFixV31311')){
   localStorage.setItem('qnaVideoToastFixV31311','1');
   const seenRaw=localStorage.getItem('qnaSeenNotifications');
   if(seenRaw){
    const seenMap=JSON.parse(seenRaw)||{};
    let changed=false;
    for(const k of Object.keys(seenMap)){
     if(k.startsWith('video-weather-')||k.startsWith('clip_')||k.startsWith('admin_clip_')){delete seenMap[k];changed=true;}
    }
    if(changed)localStorage.setItem('qnaSeenNotifications',JSON.stringify(seenMap));
   }
  }
 }catch(_){}
 if(document.head&&!document.getElementById('qnaVideoNotifMetaScript')&&!window.QNA.describeVideoNotificationMeta){
  const ms=document.createElement('script');ms.id='qnaVideoNotifMetaScript';ms.src='/sos-qna-editor/public/js/video/describe-video-notification-meta.js?v=20261113_v31432';
  document.head.appendChild(ms);
 }
 if(document.head&&!document.getElementById('qnaVideoArchiveBtnStyle')){
  const st=document.createElement('style');st.id='qnaVideoArchiveBtnStyle';
  st.textContent='#videoEditorAdminLink,#videoEditorNavBtn,#btnInactivityVideoEditor,#btnOpenVideoArchivePage,#btnInactivityVideoArchive,#btnModalVideoArchive,.btn-video-archive-light{background:linear-gradient(135deg,#d9dce1 0%,#cfd3da 100%)!important;color:#8A1538!important;border:1px solid rgba(138,21,56,0.35)!important;box-shadow:0 4px 12px rgba(138,21,56,0.12)!important;font-weight:700!important}#videoEditorAdminLink *,#videoEditorNavBtn *,#btnInactivityVideoEditor *,#btnOpenVideoArchivePage *,#btnInactivityVideoArchive *,#btnModalVideoArchive *,.btn-video-archive-light *{color:#8A1538!important}#videoEditorAdminLink:hover,#videoEditorNavBtn:hover,#btnInactivityVideoEditor:hover,#btnOpenVideoArchivePage:hover,#btnInactivityVideoArchive:hover,#btnModalVideoArchive:hover,.btn-video-archive-light:hover{background:linear-gradient(135deg,#cfd3da 0%,#c3c8d0 100%)!important;color:#8A1538!important;border-color:rgba(138,21,56,0.55)!important;box-shadow:0 6px 16px rgba(138,21,56,0.2)!important}#videoEditorAdminLink[hidden],#videoEditorNavBtn[hidden],#btnInactivityVideoEditor[hidden]{display:none!important}';
  document.head.appendChild(st);
 }
 const add=()=>{
  const archive=document.getElementById('btnOpenInfographicsArchivePage'),video=document.getElementById('btnOpenVideoArchivePage');
  if(video){video.classList.remove('btn-open-archive-grey');video.classList.add('btn-video-archive-light');video.hidden=false;video.removeAttribute('data-admin-only');}
  if(archive&&video&&archive.nextElementSibling!==video)archive.after(video);
  const adminLink=document.getElementById('adminMonitorLink'),infoPicker=document.getElementById('infographicsPickerWrap')||document.querySelector('#topbarRowTemplates .template-picker');
  const prof=window.QNA&&window.QNA.editorProfile;
  const profName=String((prof&&prof.name)||'').trim();
  const profEmail=String((prof&&prof.email)||'').trim().toLowerCase();
  const isAdmin=Boolean(adminLink&&!adminLink.hidden&&profName&&!/^admin\s*test$/i.test(profName)&&(profEmail==='h.hussein@qna.org.qa'||['admin','ADMIN حسن العبيدي','حسن العبيدي','حسن قاسم العبيدي'].includes(profName)));
  if(infoPicker){
   let editorLink=document.getElementById('videoEditorAdminLink');
   if(!editorLink){
    editorLink=document.createElement('a');editorLink.id='videoEditorAdminLink';editorLink.className='template-picker video-editor-topbar-btn btn-video-archive-light';
    editorLink.href='/video-editor';editorLink.target='_blank';editorLink.rel='noopener';
    editorLink.setAttribute('data-admin-only','true');editorLink.textContent='🎬 محرر الفيديو';
    editorLink.style.cssText='display:none;height:36px;min-height:36px;padding:0 16px;text-decoration:none;font-weight:700;cursor:pointer;white-space:nowrap;box-sizing:border-box;';
    editorLink.hidden=true;
   }
   if(!editorLink.classList.contains('btn-video-archive-light'))editorLink.classList.add('btn-video-archive-light');
   if(infoPicker.nextElementSibling!==editorLink)infoPicker.after(editorLink);
   const isHidden=!isAdmin;
   if(editorLink.hidden!==isHidden)editorLink.hidden=isHidden;
   const wantDisplay=isHidden?'none':'inline-flex';
   if(editorLink.style.display!==wantDisplay)editorLink.style.display=wantDisplay;
  }
  const original=document.getElementById('btnInactivityInfographicsArchive');
  if(original){
   let inactEditor=document.getElementById('btnInactivityVideoEditor');
   if(!inactEditor){
    inactEditor=original.cloneNode(true);inactEditor.id='btnInactivityVideoEditor';inactEditor.className='btn btn-secondary btn-video-archive-light';
    inactEditor.href='/video-editor';inactEditor.setAttribute('data-admin-only','true');inactEditor.textContent='🎬 محرر الفيديو';
    inactEditor.style.cssText='display:none;box-sizing:border-box;text-decoration:none;text-align:center;padding:12px;font-size:15px;font-weight:bold;border-radius:8px;cursor:pointer;width:100%;';
    inactEditor.hidden=true;original.after(inactEditor);
    inactEditor.addEventListener('click',()=>{setTimeout(()=>{if(window.QNA.reloadEditorFromCloud)window.QNA.reloadEditorFromCloud('/');else location.reload();},300);});
   }
   const hideInactEditor=!isAdmin;
   if(inactEditor.hidden!==hideInactEditor)inactEditor.hidden=hideInactEditor;
   const wantInactDisplay=hideInactEditor?'none':'block';
   if(inactEditor.style.display!==wantInactDisplay)inactEditor.style.display=wantInactDisplay;
   let inactArchive=document.getElementById('btnInactivityVideoArchive');
   if(!inactArchive){
    inactArchive=original.cloneNode(true);inactArchive.id='btnInactivityVideoArchive';inactArchive.className='btn btn-secondary btn-video-archive-light';
    inactArchive.href='/video-archive';inactArchive.removeAttribute('data-admin-only');inactArchive.hidden=false;inactArchive.textContent='🎬 أرشيف الفيديو Desk';
    inactArchive.style.cssText='display:block;box-sizing:border-box;text-decoration:none;text-align:center;padding:12px;font-size:15px;font-weight:bold;border-radius:8px;cursor:pointer;width:100%;';
    inactEditor.after(inactArchive);
    inactArchive.addEventListener('click',()=>{setTimeout(()=>{if(window.QNA.reloadEditorFromCloud)window.QNA.reloadEditorFromCloud('/');else location.reload();},300);});
   }else{
    if(inactArchive.hidden)inactArchive.hidden=false;
    if(inactArchive.style.display!=='block')inactArchive.style.display='block';
    if(inactEditor.nextElementSibling!==inactArchive)inactEditor.after(inactArchive);
   }
  }
  const modalInfo=document.getElementById('btnModalInfographicsArchive');
  if(modalInfo){
   let mLink=document.getElementById('btnModalVideoArchive');
   if(!mLink){
    mLink=modalInfo.cloneNode(true);mLink.id='btnModalVideoArchive';mLink.className='qna-post-templates-action-link btn-video-archive-light';mLink.href='/video-archive';mLink.title='فتح أرشيف الفيديو Desk';
    mLink.removeAttribute('data-admin-only');mLink.hidden=false;
    const icon=mLink.querySelector('.qna-post-templates-action-icon'),lbl=mLink.querySelector('.qna-post-templates-action-label');
    if(icon)icon.textContent='🎬';if(lbl)lbl.textContent='أرشيف الفيديو';modalInfo.after(mLink);
   }else if(mLink.hidden){
    mLink.hidden=false;
   }
  }
 };
 new MutationObserver(add).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});add();
 let attempts=0;
 const timer=setInterval(()=>{
  let socket=window.QNA.chatSocket;
  if(!socket&&attempts>=6&&typeof window.QNA.createChatSocketConnection==='function')socket=window.QNA.createChatSocketConnection(null);
  if(!socket){if(++attempts>120)clearInterval(timer);return;}clearInterval(timer);
  if(socket.__qnaVideoNotifBound)return;
  socket.__qnaVideoNotifBound=true;
  socket.on('video:archive-new',item=>{
   const handleToast=()=>{
    const clipNotifId=item&&(item.id||('clip_'+(item.filename||'')));
    if(clipNotifId&&window.QNA&&typeof window.QNA.claimNotificationOnce==='function'&&!window.QNA.claimNotificationOnce(clipNotifId))return;
    const isBatchSummary=Boolean(item&&item.isBatchSummary);
    const meta=window.QNA.describeVideoNotificationMeta?window.QNA.describeVideoNotificationMeta(item):null;
    const archiveHref=(meta&&meta.archiveUrl)||(item&&item.archiveUrl)||(window.QNA.resolveVideoArchiveLinkForItem?window.QNA.resolveVideoArchiveLinkForItem(item):'/video-archive');
    const isLanguagesPage=archiveHref.indexOf('page=languages')!==-1;
    const archivePageLabel=(meta&&meta.archivePageName)||(item&&item.archivePageName)||(isLanguagesPage?'ارشيف فيديوهات اللغات':'أرشيف الفيديو (العربي والإنجليزي)');
    const baseVideoTitle=item.videoName||(meta&&meta.baseVideoName)||(item.period==='evening'?'حالة الطقس مسائي':'حالة الطقس صباحي');
    const name=isBatchSummary?baseVideoTitle:((meta&&meta.displayTitle)||item.headline||baseVideoTitle);
    const dateLabel=String(item.dateLabel||(item.date?new Intl.DateTimeFormat('ar-QA-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric',numberingSystem:'latn',timeZone:'Asia/Qatar'}).format(new Date(item.date+'T12:00:00+03:00')):'')).replace(/[\u0660-\u0669]/g,d=>d.charCodeAt(0)-1632).replace(/[\u06F0-\u06F9]/g,d=>d.charCodeAt(0)-1776).replace(/،/g,'');
    let container=document.getElementById('qnaInfographicToastContainer');
    if(!container){
     container=document.createElement('div');
     container.id='qnaInfographicToastContainer';
     container.className='qna-infographic-toast-container';
     container.setAttribute('aria-live','polite');
     container.setAttribute('dir','rtl');
     document.body.appendChild(container);
    }
    const toast=document.createElement('aside');toast.className='qna-infographic-toast';toast.setAttribute('role','alert');toast.dir='rtl';
    let dismissed=false;
    const dismiss=()=>{
     if(dismissed)return;
     dismissed=true;
     toast.classList.remove('is-visible');
     setTimeout(()=>{if(toast.parentNode)toast.parentNode.removeChild(toast);},280);
    };
    const header=document.createElement('div');header.className='qna-toast-header';
    const badge=document.createElement('span');badge.className='qna-toast-badge';
    badge.textContent=isBatchSummary?((item.hasMainArchive&&item.hasLanguagesArchive)?'🎬🌐 إشعار مقاطع الطقس — جميع اللغات':(item.hasLanguagesArchive?'🌐 إشعار ارشيف فيديوهات اللغات':'🎬 إشعار أرشيف الفيديو (العربي والإنجليزي)')):((meta&&meta.toastBadge)||(isLanguagesPage?'🌐 إشعار ارشيف فيديوهات اللغات':'🎬 إشعار أرشيف الفيديو (العربي والإنجليزي)'));
    const close=document.createElement('button');close.type='button';close.className='qna-toast-close';close.setAttribute('aria-label','إغلاق الإشعار');close.textContent='×';close.onclick=dismiss;
    header.append(badge,close);
    const body=document.createElement('div');body.className='qna-toast-body';
    const text=document.createElement('p');text.className='qna-toast-title';
    text.textContent=isBatchSummary?('🎬 '+name+(dateLabel?' ('+dateLabel+')':'')+' — اكتملت جميع المقاطع المعتمدة'):((isLanguagesPage?'🌐 ':'🎬 ')+name+' ('+dateLabel+') — الفيديو جاهز في '+archivePageLabel);
    const isAeSource=item.sourceEngine==='after-effects'||item.source==='after-effects';
    const subtitle=document.createElement('p');subtitle.className='qna-toast-subtitle';
    subtitle.textContent=isBatchSummary?(isAeSource?'🎬 تم الإنتاج بواسطة After Effects — جاهز للمعاينة والتنزيل':'🖥️ تم الإنتاج بواسطة محرر فيديو QNA — جاهز للمعاينة والتنزيل'):(isAeSource?'🎬 تم الإنتاج بواسطة After Effects — جاهز للمعاينة والتنزيل من '+archivePageLabel:'🖥️ تم الإنتاج بواسطة محرر فيديو QNA — جاهز للمعاينة والتنزيل من '+archivePageLabel);
    body.append(text);
    if(isBatchSummary&&(item.hasMainArchive||item.hasLanguagesArchive)){
     const batchBox=document.createElement('div');batchBox.className='qna-toast-batch-breakdown';
     batchBox.style.cssText='margin:6px 0;padding:7px 10px;background:rgba(255,255,255,.1);border:1px solid rgba(255,213,79,.35);border-radius:7px;font-size:12.5px;line-height:1.55;color:#fff';
     if(item.hasMainArchive&&item.mainClipsText){
      const mLine=document.createElement('div');
      const mStrong=document.createElement('strong');mStrong.style.color='#FFD54F';mStrong.textContent='🎬 '+(item.mainArchiveName||'أرشيف الفيديو (العربي والإنجليزي)')+': ';
      const mTxt=document.createElement('span');mTxt.textContent=String(item.mainClipsText);
      mLine.append(mStrong,mTxt);batchBox.appendChild(mLine);
     }
     if(item.hasLanguagesArchive&&item.languagesClipsText){
      const lLine=document.createElement('div');if(item.hasMainArchive&&item.mainClipsText)lLine.style.marginTop='4px';
      const lStrong=document.createElement('strong');lStrong.style.color='#90CAF9';lStrong.textContent='🌐 '+(item.languagesArchiveName||'ارشيف فيديوهات اللغات')+': ';
      const lTxt=document.createElement('span');lTxt.textContent=String(item.languagesClipsText);
      lLine.append(lStrong,lTxt);batchBox.appendChild(lLine);
     }
     body.appendChild(batchBox);
    }
    body.appendChild(subtitle);
    const customMsg=String((item&&item.customMessage)||'').trim();
    if(customMsg){
     const msgNode=document.createElement('div');msgNode.className='qna-toast-custom-message';
     msgNode.style.cssText='margin-top:6px;padding:7px 10px;background:rgba(138,21,56,.35);border:1px solid #8A1538;border-radius:7px;color:#fff;font-size:13px;font-weight:700;line-height:1.45;white-space:pre-wrap;word-break:break-word';
     msgNode.textContent='📣 '+customMsg;
     body.appendChild(msgNode);
    }
    const actions=document.createElement('div');actions.className='qna-toast-actions';actions.style.flexWrap='wrap';
    if(isBatchSummary&&(item.hasMainArchive||item.hasLanguagesArchive)){
     if(item.hasMainArchive){
      const mainBtn=document.createElement('a');mainBtn.className='qna-toast-btn-primary';mainBtn.style.color='#FFD54F';mainBtn.href=item.mainArchiveUrl||'/video-archive';mainBtn.target='_blank';mainBtn.rel='noopener';mainBtn.textContent='🎬 فتح «'+(item.mainArchiveName||'أرشيف الفيديو (العربي والإنجليزي)')+'»';mainBtn.onclick=()=>setTimeout(dismiss,200);
      actions.appendChild(mainBtn);
     }
     if(item.hasLanguagesArchive){
      const langBtn=document.createElement('a');langBtn.className='qna-toast-btn-primary';langBtn.style.color='#90CAF9';langBtn.href=item.languagesArchiveUrl||'/video-archive?page=languages';langBtn.target='_blank';langBtn.rel='noopener';langBtn.textContent='🌐 فتح «'+(item.languagesArchiveName||'ارشيف فيديوهات اللغات')+'»';langBtn.onclick=()=>setTimeout(dismiss,200);
      actions.appendChild(langBtn);
     }
    }else{
     const link=document.createElement('a');link.className='qna-toast-btn-primary';link.style.color='#FFD54F';link.href=archiveHref;link.target='_blank';link.rel='noopener';link.textContent=isLanguagesPage?'🌐 فتح «ارشيف فيديوهات اللغات» وتنزيل MP4':'🎬 فتح «أرشيف الفيديو (العربي والإنجليزي)» وتنزيل MP4';link.onclick=()=>setTimeout(dismiss,200);
     actions.appendChild(link);
    }
    const dismissBtn=document.createElement('button');dismissBtn.type='button';dismissBtn.className='qna-toast-btn-secondary';dismissBtn.textContent='إخفاء';dismissBtn.onclick=dismiss;
    actions.appendChild(dismissBtn);
    toast.append(header,body,actions);
    container.appendChild(toast);
    if(typeof window.requestAnimationFrame==='function'){
     window.requestAnimationFrame(()=>toast.classList.add('is-visible'));
    }else{
     toast.classList.add('is-visible');
    }
    setTimeout(dismiss,1800000);
    if(item.sound!==false&&window.QNA.playInfographicNotificationSound)window.QNA.playInfographicNotificationSound();
    if(item.desktop!==false&&'Notification'in window&&Notification.permission==='granted'){
     const bodyTxt=isBatchSummary?([item.hasMainArchive?(item.mainArchiveName||'أرشيف الفيديو (العربي والإنجليزي)')+': '+item.mainClipsText:'',item.hasLanguagesArchive?(item.languagesArchiveName||'ارشيف فيديوهات اللغات')+': '+item.languagesClipsText:''].filter(Boolean).join(' | ')):((isLanguagesPage?'الفيديو جاهز في «ارشيف فيديوهات اللغات» — ':'الفيديو جاهز في «أرشيف الفيديو (العربي والإنجليزي)» — ')+dateLabel+(customMsg?' — 📣 '+customMsg:''));
     const n=new Notification((isBatchSummary?'🎬🌐 ':(isLanguagesPage?'🌐 ':'🎬 '))+name,{body:bodyTxt,tag:item.id,silent:item.sound===false});n.onclick=()=>{window.open(archiveHref,'_blank','noopener');n.close();};
    }
   };
   const isHidden=typeof document!=='undefined'&&document.visibilityState==='hidden';
   if(isHidden)setTimeout(handleToast,600);else handleToast();
  });
 },500);
};
window.QNA.installVideoLinks();
