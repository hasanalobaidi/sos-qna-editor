window.QNA=window.QNA||{};
window.QNA.initVideoEditor=async function initVideoEditor(){
 const $=id=>document.getElementById(id);let config,records=[],clipRecords=[],sourcesCfgCache=null,lastSourcesUpdatedAt=null,data=null,playing=false,last=0,dirty=false,manualWatch=false;
 if(!$('videoEditorMain')||!$('overlay')||!$('status')){console.warn('[QNA video] editor DOM missing');return;}
 const latn=s=>String(s??'').replace(/[\u0660-\u0669]/g,d=>d.charCodeAt(0)-1632).replace(/[\u06F0-\u06F9]/g,d=>d.charCodeAt(0)-1776);
 const formatEnDate=(dateIso,slot)=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateIso||'').trim());if(!m)return '';const dt=new Date(Date.UTC(Number(m[1]),Number(m[2])-1,Number(m[3]),12,0,0));const wd=new Intl.DateTimeFormat('en-US',{weekday:'long',timeZone:'Asia/Qatar'}).format(dt);const mo=new Intl.DateTimeFormat('en-US',{month:'long',timeZone:'Asia/Qatar'}).format(dt);return wd+' '+(slot==='evening'?'evening':'morning')+', '+mo+' '+m[3]+', '+m[1];};
 const formatArDate=(dateIso,slot)=>{const dt=new Date(dateIso+'T12:00:00+03:00');const formatted=latn(new Intl.DateTimeFormat('ar-QA-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric',numberingSystem:'latn',timeZone:'Asia/Qatar'}).format(dt)).replace(/،/g,'');return (slot==='evening'?'مساء ':'صباح ')+formatted;};
 const api=async(url,body)=>{const response=await fetch(url,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{});const text=await response.text();let result;try{result=JSON.parse(text);}catch(_){throw new Error(text.slice(0,160));}if(!response.ok||result.ok===false)throw new Error(result.error||'Request failed');return result;};
 const report=message=>{$('status').textContent=message;};
 const layer=()=>config.layers[Number($('layer').value)||0];
 const changed=()=>{dirty=true;report('تغييرات غير محفوظة — احفظ قبل التنفيذ');};
 const getSpec=()=>{const all=window.QNA.getWeatherVideoClipSpecs?window.QNA.getWeatherVideoClipSpecs().byId:{};const cid=config?.clipId||((config?.period||'morning')+'-'+($('clipVariant')?.value||'insta-ar'));return all[cid]||all[(config?.period==='evening'?'evening':'morning')+'-insta-ar']||null;};
 const resize=()=>{if(!$('previewWrap')||!$('videoStage'))return;const sw=Number(config?.width)||1080;$('videoStage').style.transform='scale('+($('previewWrap').clientWidth/sw)+')';};
 const renderClipsGrid=()=>{
  const grid=$('qnaEditorClipsGrid');if(!grid||!window.QNA.getWeatherVideoClipSpecs)return;
  const list=window.QNA.getWeatherVideoClipSpecs().list;
  const qnaMasterOn=Boolean(sourcesCfgCache?.qnaEditorEnabled);
  grid.replaceChildren(...list.map(spec=>{
   const rec=clipRecords.find(r=>r.clipId===spec.id);
   const isEnabled=rec?rec.enabled===true:Boolean(spec.defaultEnabled);
   const active=config&&config.clipId===spec.id;
   const btn=document.createElement('button');
   btn.type='button';
   btn.className='qna-video-clip-btn'+(active?' active':'');
   const title=document.createElement('strong');
   title.textContent=spec.shortLabel||spec.label||spec.id;
   const badge=document.createElement('span');
   badge.className='qna-video-clip-badge';
   const qnaStateLabel=qnaMasterOn?(isEnabled?'مفعّل تلقائياً':'متوقف حالياً'):(isEnabled?'متوقف تلقائياً (جاهز يدوياً)':'متوقف حالياً');
   badge.textContent=window.QNA.syncPostAeLanguagesUi?window.QNA.syncPostAeLanguagesUi({action:'formatClipBadge',spec,isEnabled,sourcesCfg:sourcesCfgCache}):(spec.width+'×'+spec.height+' · '+qnaStateLabel);
   btn.append(title,badge);
   btn.onclick=()=>{
    $('edition').value=spec.slot;
    if($('clipVariant'))$('clipVariant').value=spec.format+'-'+spec.lang;
    data=null;playing=false;$('backgroundVideo').pause();$('previewAudio').pause();
    load().catch(e=>report(e.message));
   };
   return btn;
  }));
 };
 const draw=()=>{
  const overlay=$('overlay');overlay.replaceChildren();
  const spec=getSpec();
  const isAeV3=(Number(config.aeLayoutVersion)||0)>=3&&Boolean(spec);
  const stageW=spec?spec.width:(Number(config.width)||1080);
  const stageH=spec?spec.height:(Number(config.height)||1350);
  if($('previewWrap'))$('previewWrap').style.aspectRatio=stageW+'/'+stageH;
  if($('videoStage')){$('videoStage').style.width=stageW+'px';$('videoStage').style.height=stageH+'px';}
  if($('backgroundVideo')){
   if(spec&&spec.bg){
    $('backgroundVideo').style.cssText='position:absolute;left:'+(-spec.bg.cropX)+'px;top:'+(-spec.bg.cropY)+'px;width:'+spec.bg.scaledW+'px;height:'+spec.bg.scaledH+'px;object-fit:fill;max-width:none;max-height:none';
   }else{
    $('backgroundVideo').style.cssText='position:absolute;left:0;top:0;width:'+stageW+'px;height:'+stageH+'px;object-fit:cover';
   }
  }
  resize();
  const cityByKey=spec?Object.fromEntries(spec.cities.map(c=>[c.key,c])):{};
  if(!config.testBackground){
   if(!isAeV3&&config.period==='evening'){
    const scrim=document.createElement('div');
    scrim.style.cssText='position:absolute;left:0;top:0;width:1080px;height:490px;background:linear-gradient(180deg,rgba(1,9,24,0.82) 0%,rgba(6,19,38,0.45) 55%,rgba(12,30,53,0) 100%);pointer-events:none';
    overlay.appendChild(scrim);
   }
   const logo=document.createElement('img');
   logo.src=isAeV3?spec.logo.src:(config.period==='evening'?'/sos-qna-editor/public/assets/video-weather/qna-logo-white.png':'/sos-qna-editor/public/assets/video-weather/qna-logo-maroon.png');
   const lSize=isAeV3?spec.logo.size:(config.period==='evening'?302:305);
   const lx=isAeV3?(spec.logo.x-lSize/2).toFixed(2):(config.period==='evening'?392:391);
   const ly=isAeV3?(spec.logo.y-lSize/2).toFixed(2):(config.period==='evening'?-8:-17);
   logo.style.cssText='position:absolute;left:'+lx+'px;top:'+ly+'px;width:'+lSize+'px;height:'+lSize+'px;object-fit:contain;pointer-events:none';
   overlay.appendChild(logo);
  }
  const curLang=spec?spec.lang:(config?.lang||'ar');
  const isEn=window.QNA.isLatinWeatherVideoLang?window.QNA.isLatinWeatherVideoLang(curLang):curLang==='en';
  for(let i=0;i<config.layers.length;i++){
   const l=config.layers[i],div=document.createElement('div');div.id='layer'+i;
   const isHigh=l.field.endsWith('_high');
   const isLow=l.field.endsWith('_low');
   const isTemp=isHigh||isLow;
   const isName=l.field.endsWith('_name');
   const cityKey=(isTemp||isName)?l.field.replace(/_(name|high|low)$/,''):'';
   const cSpec=cityKey?cityByKey[cityKey]:null;
   if(isAeV3&&isName&&cSpec){
    const padBot=(isEn?Math.round(6*cSpec.scale):Math.round(10*cSpec.scale))+8;
    div.dir=isEn?'ltr':'rtl';
    div.style.cssText='left:'+l.x+'px;top:'+l.y+'px;width:'+l.width+'px;height:'+cSpec.pillH+'px;border-radius:'+cSpec.radius+'px;background:#7A2E3E;display:flex;align-items:center;justify-content:center;font-size:'+l.size+'px;font-weight:700;color:'+l.color+';line-height:1;padding:0 0 '+padBot+'px 0';
    div.textContent=l.text;
   }else if(isAeV3&&isTemp&&cSpec){
    const alpha=isHigh?(spec.boxOpacity?.high??0.5):(spec.boxOpacity?.low??0.5);
    div.dir='ltr';
    div.style.cssText='left:'+l.x+'px;top:'+l.y+'px;width:'+l.width+'px;height:'+cSpec.boxH+'px;border-radius:'+cSpec.radius+'px;background:rgba(255,255,255,'+alpha+');display:flex;align-items:center;justify-content:center;font-size:'+l.size+'px;font-weight:500;color:'+l.color+';line-height:1;padding:0';
    if(data&&data.values[l.field]!==undefined&&String(data.values[l.field]).trim()!==''){
     const v=latn(data.values[l.field]);
     const yNudge=Math.round(5*cSpec.scale);
     const wrap=document.createElement('span');
     wrap.dir='ltr';
     wrap.style.cssText='display:inline-flex;align-items:baseline;transform:translateY(-'+yNudge+'px)';
     const deg=document.createElement('span');
     deg.style.cssText='font-size:'+cSpec.degSize+'px;display:inline-block;transform:translateY(-'+cSpec.degShift+'px);'+(isEn?'margin-left:1px':'margin-right:1px');
     deg.textContent='\u06D5';
     const num=document.createElement('span');
     num.textContent=v;
     if(isEn)wrap.append(num,deg);else wrap.append(deg,num);
     div.appendChild(wrap);
    }else{
     div.textContent='—';
    }
   }else{
    const weight=l.field==='date'?500:(l.field==='heading'&&spec?spec.title.fontWeight:700);
    div.dir=(isTemp||isEn)?'ltr':'rtl';
    div.style.cssText='left:'+l.x+'px;top:'+l.y+'px;width:'+l.width+'px;font-size:'+l.size+'px;font-weight:'+weight+';color:'+l.color+';line-height:1.1;padding-bottom:10px';
    if(l.field==='heading')div.textContent=l.text;
    else if(l.field==='date')div.textContent=data?(window.QNA.formatWeatherVideoDateForLang?window.QNA.formatWeatherVideoDateForLang(data.date,config.period,curLang):(isEn?formatEnDate(data.date,config.period):formatArDate(data.date,config.period))):'—';
    else if(isName)div.textContent=l.text;
    else if(data&&data.values[l.field]!==undefined&&String(data.values[l.field]).trim()!==''){const v=latn(data.values[l.field]);div.textContent=isEn?(v+'°'):('°'+v);}
    else div.textContent='—';
   }
   overlay.appendChild(div);
  }
  window.QNA.paintVideoFrame(config,Number($('scrub').value));
 };
 const syncSoundUi=()=>{
  const on=config.soundEnabled===true&&config.volume>0;
  $('soundEnabled').value=config.soundEnabled?'on':'off';
  $('volume').value=config.volume;
  $('soundInfo').textContent=on?(config.soundFile?'الصوت مفعّل — ملف الصوت: '+config.soundFile+' (مستوى '+config.volume+')':'الصوت مفعّل — صوت الخلفية (مستوى '+config.volume+')'):'الحالة الحالية: بدون صوت / كتم (افتراضي)';
  const vid=$('backgroundVideo'),aud=$('previewAudio');
  if(config.soundFile){
   const want='/api/admin/video-sound/'+config.period+'?v='+encodeURIComponent(config.soundFile);
   if(aud.getAttribute('src')!==want){aud.pause();aud.src=want;aud.load();}
   aud.muted=!on;aud.volume=Math.max(0,Math.min(1,Number(config.volume)||0));
   vid.muted=true;
  }else{
   aud.pause();aud.removeAttribute('src');
   vid.muted=!on;vid.volume=Math.max(0,Math.min(1,Number(config.volume)||0));
  }
 };
 const showLayer=()=>{const l=layer();for(const key of ['x','y','width','size','start','end','enter','exit','effect','color'])$(key).value=l[key];};
 const load=async()=>{
  const result=await api('/api/admin/video/status');records=result.templates;clipRecords=result.clipTemplates||result.templates;
  sourcesCfgCache=result.sourcesConfig||null;lastSourcesUpdatedAt=sourcesCfgCache?.updatedAt||null;
  const variant=$('clipVariant')?$('clipVariant').value:'insta-ar';
  const wantedId=$('edition').value+'-'+variant;
  config=structuredClone(clipRecords.find(t=>t.clipId===wantedId)||records.find(t=>t.period===$('edition').value));
  config.soundEnabled=config.soundEnabled===true;config.soundFile=config.soundFile||'';config.volume=typeof config.volume==='number'?config.volume:0;
  const settings=await api('/api/admin/auto-infographics/templates');const own=settings.templates.find(t=>t.template==='video-weather-'+config.period);
  const effectiveApprovalMode=result.sourcesConfig?.approvalMode==='training'?'training':(own?.mode||'schedule');
  $('approval').value=effectiveApprovalMode;$('enabled').checked=Boolean(config.enabled);
  if(window.QNA.syncVideoExportApprovalUi)window.QNA.syncVideoExportApprovalUi({action:'sync',$,config,templateMode:effectiveApprovalMode}); // v3.14.11 wiring
  if($('afterEffectsEnabled'))$('afterEffectsEnabled').checked=result.sourcesConfig?.afterEffectsEnabled===true;
  if($('qnaEditorEnabled'))$('qnaEditorEnabled').checked=result.sourcesConfig?.qnaEditorEnabled!==false;
  if($('fallbackToQnaEditorIfMacOffline'))$('fallbackToQnaEditorIfMacOffline').checked=result.sourcesConfig?.fallbackToQnaEditorIfMacOffline===true;
  if($('warnInfoBotIfMacOffline'))$('warnInfoBotIfMacOffline').checked=result.sourcesConfig?.warnInfoBotIfMacOffline!==false;
  if(window.QNA.syncPostAeLanguagesUi)window.QNA.syncPostAeLanguagesUi({$,sourcesConfig:result.sourcesConfig});
  for(const key of ['duration','trim','volume'])$(key).value=config[key];
  $('testBackground').checked=config.testBackground;$('scrub').max=config.duration;
  $('backgroundVideo').src=config.background?'/api/admin/video-background/'+config.period+'?v='+encodeURIComponent(config.background):'';
  syncSoundUi();
  renderClipsGrid();
  $('layer').replaceChildren(...config.layers.map((l,i)=>{const o=document.createElement('option');o.value=i;o.textContent=l.field;return o;}));
  $('heading').value=config.layers.find(l=>l.field==='heading').text;showLayer();draw();dirty=false;
  const aeActive=result.sourcesConfig?.afterEffectsEnabled===true;
  const qnaActive=result.sourcesConfig?.qnaEditorEnabled!==false;
  if(window.QNA.syncVideoWorkflowPills)window.QNA.syncVideoWorkflowPills(aeActive,qnaActive); // v3.13.89 wiring
  report(window.QNA.describeVideoWorkflowStatus?window.QNA.describeVideoWorkflowStatus(result.enabled,aeActive,qnaActive):((result.enabled?'الفحص الآلي يعمل':'الفحص الآلي غير مفعّل على هذا الخادم')+' — '+(qnaActive?'محرر الفيديو تلقائي: مفعّل (الافتراضي)':'محرر الفيديو تلقائي: متوقف')+' — '+(aeActive?'جسر After Effects مفعّل (خيار ثانوي)':'جسر After Effects متوقف (الافتراضي)')));
  $('jobs').textContent=JSON.stringify(result.state,null,2);
 };
 for(const key of ['x','y','width','size','start','end','enter','exit']){
  const label=document.createElement('label');label.textContent=({x:'أفقي',y:'رأسي',width:'العرض',size:'حجم الخط',start:'دخول عند',end:'نهاية عند',enter:'مدة الدخول',exit:'مدة الخروج'})[key];
  const input=document.createElement('input');input.id=key;input.type='number';input.step=['start','end','enter','exit'].includes(key)?'0.04':'1';label.appendChild(input);$('layerControls').appendChild(label);
  input.addEventListener('input',()=>{layer()[key]=Number(input.value);changed();draw();});
 }
 for(const key of ['effect','color'])$(key).addEventListener('change',()=>{layer()[key]=$(key).value;changed();draw();});
 $('heading').addEventListener('input',()=>{config.layers.find(l=>l.field==='heading').text=$('heading').value;changed();draw();});
 $('layer').addEventListener('change',showLayer);
 $('edition').addEventListener('change',()=>{data=null;playing=false;$('backgroundVideo').pause();$('previewAudio').pause();load().catch(e=>report(e.message));});
 if($('clipVariant'))$('clipVariant').addEventListener('change',()=>{playing=false;$('backgroundVideo').pause();$('previewAudio').pause();load().catch(e=>report(e.message));});
 $('enabled').addEventListener('change',changed);$('approval').addEventListener('change',changed);
 if(window.QNA.syncVideoExportApprovalUi)window.QNA.syncVideoExportApprovalUi({action:'bind',$,getConfig:()=>config}); // v3.14.11 wiring
 // v3.13.89 wiring — the shared source switches save at once (save-video-shared-source-toggles.js)
 const onSourceToggle=window.QNA.saveVideoSharedSourceToggles?(ev)=>window.QNA.saveVideoSharedSourceToggles({$,api,report,renderClipsGrid,changedId:ev&&ev.target?ev.target.id:'',onSaved:cfg=>{sourcesCfgCache=cfg;lastSourcesUpdatedAt=cfg.updatedAt||null;}}):changed;
 for(const srcId of ['afterEffectsEnabled','qnaEditorEnabled','languagesAfterAeEnabled','languagesAfterAeDelaySec','fallbackToQnaEditorIfMacOffline','warnInfoBotIfMacOffline','approval'])if($(srcId))$(srcId).addEventListener('change',onSourceToggle);
 $('testBackground').addEventListener('change',()=>{config.testBackground=$('testBackground').checked;changed();draw();});
 $('soundEnabled').addEventListener('change',()=>{
  config.soundEnabled=$('soundEnabled').value==='on';
  if(config.soundEnabled&&!(config.volume>0))config.volume=1;
  if(!config.soundEnabled)config.volume=0;
  syncSoundUi();changed();
 });
 for(const key of ['duration','trim','volume'])$(key).addEventListener('change',()=>{
  config[key]=Number($(key).value);
  if(key==='volume'){config.soundEnabled=config.volume>0;syncSoundUi();}
  $('scrub').max=config.duration;changed();
 });
 $('save').onclick=async()=>{try{
  config.enabled=$('enabled').checked;config.testBackground=$('testBackground').checked;config.soundEnabled=$('soundEnabled').value==='on'&&config.volume>0;
  if(window.QNA.syncVideoExportApprovalUi)config.exportApproval=window.QNA.syncVideoExportApprovalUi({action:'read',$,config}); // v3.14.11 wiring
  const aeOn=$('afterEffectsEnabled')?$('afterEffectsEnabled').checked:false;
  const qnaOn=$('qnaEditorEnabled')?$('qnaEditorEnabled').checked:true;
  const fbOn=$('fallbackToQnaEditorIfMacOffline')?$('fallbackToQnaEditorIfMacOffline').checked:false;
  const warnOn=$('warnInfoBotIfMacOffline')?$('warnInfoBotIfMacOffline').checked:true;
  await api('/api/admin/video/settings',{period:config.period,clipId:config.clipId,config});
  await api('/api/admin/auto-infographics/templates',{template:'video-weather-'+config.period,enabled:window.QNA.resolveVideoAutoTemplateEnabled?window.QNA.resolveVideoAutoTemplateEnabled():Boolean(aeOn||qnaOn||config.enabled),mode:$('approval').value}); // v3.13.89 wiring
  if($('afterEffectsEnabled')||$('qnaEditorEnabled')||$('languagesAfterAeEnabled')||$('fallbackToQnaEditorIfMacOffline')||$('warnInfoBotIfMacOffline')){
   const apVal=$('approval')?$('approval').value:'approved';
   const apMode=apVal==='training'?'training':'approved';
   await api('/api/admin/video/sources-config',{
    afterEffectsEnabled:aeOn,
    qnaEditorEnabled:qnaOn,
    fallbackToQnaEditorIfMacOffline:fbOn,
    warnInfoBotIfMacOffline:warnOn,
    approvalMode:apMode,
    autoApprovalNotifyMode:apMode==='training'?'training-silent':'approved-notify',
    ...(window.QNA.syncPostAeLanguagesUi?window.QNA.syncPostAeLanguagesUi({action:'read',$}):{})
   });
   fetch('http://127.0.0.1:5175/api/status?sync=1&from='+encodeURIComponent(window.location.origin),{cache:'no-store'}).catch(()=>{});
  }
  dirty=false;syncSoundUi();await load();report(window.QNA.describeVideoTemplateSaveResult?window.QNA.describeVideoTemplateSaveResult(aeOn,qnaOn):'تم حفظ القالب وإعداداته ومزامنتها'); // v3.13.89 wiring
 }catch(e){report(e.message);}};
 $('upload').onclick=async()=>{try{
  const file=$('background').files[0];if(!file)throw new Error('اختر MP4');
  const form=new FormData();form.append('period',config.period);form.append('testBackground',String($('testBackground').checked));form.append('background',file);
  report('جارٍ رفع الخلفية وفحصها…');const response=await fetch('/api/admin/video-background',{method:'POST',body:form});const result=await response.json();if(!result.ok)throw new Error(result.error);await load();
 }catch(e){report(e.message);}};
 $('uploadSound').onclick=async()=>{try{
  const file=$('soundFile').files[0];if(!file)throw new Error('اختر ملف صوت أولاً');
  const form=new FormData();form.append('period',config.period);form.append('soundEnabled','true');form.append('sound',file);
  report('جارٍ رفع ملف الصوت وفحصه…');const response=await fetch('/api/admin/video-sound',{method:'POST',body:form});const result=await response.json();if(!result.ok)throw new Error(result.error);await load();report('تم رفع ملف الصوت وتفعيل الصوت');
 }catch(e){report(e.message);}};
 $('clearSound').onclick=async()=>{try{
  const form=new FormData();form.append('period',config.period);form.append('clear','true');
  const response=await fetch('/api/admin/video-sound',{method:'POST',body:form});const result=await response.json();if(!result.ok)throw new Error(result.error);$('soundFile').value='';await load();report('تم إيقاف الصوت والعودة للوضع الافتراضي (بدون صوت)');
 }catch(e){report(e.message);}};
 $('fetch').onclick=async()=>{try{
  report('جارٍ جلب تقرير الأرصاد…');
  const result=await api('/api/admin/video/weather?date='+encodeURIComponent($('reportDate').value)+'&period='+config.period);
  if(!result.met?.ok||result.met.issued!==$('reportDate').value||result.period!==config.period||result.missing?.length)throw new Error((result.problems||[]).join(' • ')||'تقرير غير مكتمل');
  const fetchLang=getSpec()?.lang||config?.lang||'ar';
  data={...result,dateText:window.QNA.formatWeatherVideoDateForLang?window.QNA.formatWeatherVideoDateForLang(result.date,config.period,fetchLang):formatArDate(result.date,config.period)};
  $('source').textContent=JSON.stringify({source:result.met,values:result.values},null,2);draw();report('تم جلب بيانات التقرير — يمكنك تشغيل المعاينة');
 }catch(e){data=null;draw();report(e.message);}};
 $('run').onclick=async()=>{try{
  if(dirty)throw new Error('احفظ التغييرات أولاً');
  if(!config.enabled)throw new Error('فعّل قالب الفيديو واحفظ الإعدادات أولاً');
  const exportApproval=window.QNA.syncVideoExportApprovalUi?window.QNA.syncVideoExportApprovalUi({action:'read',$,config}):config.exportApproval;
  manualWatch=true;
  await api('/api/admin/video/run',{period:config.period,clipId:config.clipId,date:$('reportDate').value,exportApproval});report('جارٍ جلب البيانات وتنفيذ MP4 ('+(exportApproval==='approved'?'✅ معتمد — شارة خضراء':'⚠️ غير معتمد — شارة صفراء')+')… تابع حالة المهمة أو أرشيف الفيديو');
 }catch(e){manualWatch=false;report(e.message);}};
 $('scrub').oninput=()=>{playing=false;$('backgroundVideo').pause();$('previewAudio').pause();$('backgroundVideo').currentTime=config.trim+Number($('scrub').value);if(config.soundFile)$('previewAudio').currentTime=Number($('scrub').value);window.QNA.paintVideoFrame(config,Number($('scrub').value));$('time').textContent=Number($('scrub').value).toFixed(2);};
 $('play').onclick=()=>{playing=!playing;last=performance.now();syncSoundUi();if(playing){$('backgroundVideo').currentTime=config.trim+Number($('scrub').value);$('backgroundVideo').play().catch(()=>{});if(config.soundEnabled&&config.volume>0&&config.soundFile){$('previewAudio').currentTime=Number($('scrub').value);$('previewAudio').play().catch(()=>{});}}else{$('backgroundVideo').pause();$('previewAudio').pause();}};
 const frame=now=>{if(playing&&config){let t=Number($('scrub').value)+(now-last)/1000;if(t>=config.duration){t=0;$('backgroundVideo').currentTime=config.trim;if(config.soundFile)$('previewAudio').currentTime=0;}$('scrub').value=t;$('time').textContent=t.toFixed(2);window.QNA.paintVideoFrame(config,t);}last=now;requestAnimationFrame(frame);};
 requestAnimationFrame(frame);
 new ResizeObserver(resize).observe($('previewWrap'));
 $('reportDate').value=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Qatar',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 let stored=null;try{stored=JSON.parse(localStorage.getItem('qnaEditorProfile')||'null');}catch(_){}
 const edRes=await fetch('/api/editor',{cache:'no-store'}).catch(()=>null);
 const ed=edRes&&edRes.ok?await edRes.json():null;
 const active=(stored&&(stored.name||stored.email))?stored:ed;
 const name=String(active?.name||'').replace(/\s+/g,' ').trim();
 const email=String(active?.email||'').replace(/\s+/g,'').trim().toLowerCase();
 const isTest=name.toLowerCase()==='admin test';
 const isHasanAdmin=!isTest&&(email==='h.hussein@qna.org.qa'||['admin','ADMIN حسن العبيدي','حسن العبيدي','حسن قاسم العبيدي'].includes(name));
 if(!isHasanAdmin){if($('adminGateStatus'))$('adminGateStatus').textContent='⛔ محرر الفيديو متاح للمشرف (Admin) فقط — أرشيف الفيديو Desk متاح لجميع المستخدمين.';return;}
 const adminName=(name&&name!=='admin')?name:'ADMIN حسن العبيدي';
 const reauthAdmin=async(pwd)=>{
  const r=await fetch('/api/editor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:adminName,email:'h.hussein@qna.org.qa',password:String(pwd||'')})}).catch(()=>null);
  const d=r?await r.json().catch(()=>null):null;
  if(!r||!r.ok||!d?.known)throw new Error(d?.error||'تعذّر التحقق من كلمة مرور المشرف');
  try{localStorage.setItem('qnaEditorProfile',JSON.stringify({...(stored||{}),name:d.name||adminName,email:'h.hussein@qna.org.qa',password:String(pwd||''),savedAt:new Date().toISOString()}));}catch(_){}
  return d;
 };
 const revealEditor=()=>{
  if($('adminGateStatus')){$('adminGateStatus').hidden=true;$('adminGateStatus').style.display='none';}
  if($('videoEditorNotice')){$('videoEditorNotice').hidden=false;$('videoEditorNotice').style.display='';}
  if($('videoEditorMain')){$('videoEditorMain').hidden=false;$('videoEditorMain').style.display='';}
  resize();
 };
 const serverHasAdmin=Boolean(ed?.known&&String(ed?.email||'').trim().toLowerCase()==='h.hussein@qna.org.qa'&&String(ed?.name||'').trim().toLowerCase()!=='admin test');
 if(!serverHasAdmin&&stored?.password){try{await reauthAdmin(stored.password);}catch(_){}}
 let loaded=false;
 try{await load();loaded=true;}catch(_){
  if(stored?.password){try{await reauthAdmin(stored.password);await load();loaded=true;}catch(_2){}}
 }
 if(!loaded){
  const gate=$('adminGateStatus');
  if(gate){
   gate.innerHTML='<div>🔑 انتهت جلسة المشرف على الخادم — أدخل كلمة مرور المشرف (<strong>'+adminName+'</strong>) لفتح محرر الفيديو:</div>'
    +'<div class="row" style="margin-top:10px;align-items:center;gap:8px;flex-wrap:wrap">'
    +'<input id="adminReauthPassword" type="password" placeholder="كلمة مرور المشرف (6 أحرف أو أكثر)" style="max-width:280px">'
    +'<button id="adminReauthSubmit" type="button">تأكيد الدخول وفتح محرر الفيديو</button>'
    +'<a class="btn-video-archive-light" href="/sos-qna-editor/" style="padding:8px 14px;border-radius:8px;text-decoration:none">العودة إلى المحرر</a>'
    +'</div><div id="adminReauthMsg" style="margin-top:8px;color:#fca5a5"></div>';
   const submitReauth=async()=>{
    const pwd=String($('adminReauthPassword')?.value||'');
    const msg=$('adminReauthMsg');
    if(pwd.length<6){if(msg)msg.textContent='يرجى إدخال كلمة مرور المشرف (6 أحرف على الأقل)';return;}
    try{
     if(msg)msg.textContent='جارٍ التحقق من صلاحية المشرف…';
     await reauthAdmin(pwd);
     await load();
     revealEditor();
    }catch(err){if(msg)msg.textContent='⛔ '+(err.message||'تعذّر تسجيل الدخول');}
   };
   if($('adminReauthSubmit'))$('adminReauthSubmit').onclick=submitReauth;
   if($('adminReauthPassword'))$('adminReauthPassword').addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();submitReauth();}});
  }
 }else{
  revealEditor();
 }
 // v3.13.42 bandwidth: while a video renders → every 10 s as before; otherwise every 30 s, and not at all while the tab is hidden (each answer ≈23 KB).
 let statusTick=0;setInterval(async()=>{if($('videoEditorMain')?.hidden)return;statusTick+=1;if(!manualWatch&&(document.hidden||statusTick%3!==0))return;try{const result=await api('/api/admin/video/status');if(!dirty&&result.sourcesConfig?.updatedAt&&result.sourcesConfig.updatedAt!==lastSourcesUpdatedAt){sourcesCfgCache=result.sourcesConfig;lastSourcesUpdatedAt=result.sourcesConfig.updatedAt;if($('afterEffectsEnabled'))$('afterEffectsEnabled').checked=result.sourcesConfig.afterEffectsEnabled===true;if($('qnaEditorEnabled'))$('qnaEditorEnabled').checked=result.sourcesConfig.qnaEditorEnabled!==false;if($('fallbackToQnaEditorIfMacOffline'))$('fallbackToQnaEditorIfMacOffline').checked=result.sourcesConfig.fallbackToQnaEditorIfMacOffline===true;if($('warnInfoBotIfMacOffline'))$('warnInfoBotIfMacOffline').checked=result.sourcesConfig.warnInfoBotIfMacOffline!==false;if($('approval')&&(result.sourcesConfig.approvalMode==='training'||result.sourcesConfig.approvalMode==='approved'))$('approval').value=result.sourcesConfig.approvalMode;if(window.QNA.syncPostAeLanguagesUi)window.QNA.syncPostAeLanguagesUi({$,sourcesConfig:result.sourcesConfig});if(window.QNA.syncVideoWorkflowPills)window.QNA.syncVideoWorkflowPills(result.sourcesConfig.afterEffectsEnabled===true,result.sourcesConfig.qnaEditorEnabled!==false);renderClipsGrid();}$('jobs').textContent=JSON.stringify({state:result.state,manual:result.manual,resources:result.resources},null,2);if(result.manual?.status==='running')manualWatch=true;else if(manualWatch&&result.manual?.status==='done'){manualWatch=false;const isLangItem=['insta-fr','insta-de','insta-es'].includes(result.manual.item?.clipVariant);report('تم حفظ MP4 في '+(isLangItem?'«ارشيف فيديوهات اللغات»':'أرشيف الفيديو Desk')+' — '+result.manual.item.savedUrl+' — التنبيه: '+result.manual.item.notification.status);}else if(manualWatch&&(result.manual?.status==='failed'||result.manual?.status==='waiting'||result.manual?.status==='paused'||result.manual?.status==='busy')){manualWatch=false;report(result.manual.reason||(result.manual.status==='paused'?'قالب الفيديو متوقف — فعّل القالب من الإعدادات لإعادة التنفيذ':'يوجد فيديو قيد التنفيذ — حاول بعد انتهائه'));}}catch(e){console.warn('[QNA video]',e.message);}},10000);
};
window.QNA.initVideoEditor().catch(e=>{const s=document.getElementById('adminGateStatus')||document.getElementById('status');if(s)s.textContent=e.message;});
