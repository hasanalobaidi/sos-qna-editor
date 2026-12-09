window.QNA.openAmirXAlertWindow = function openAmirXAlertWindow(alert) {
  if(!alert||!Number.isFinite(alert.count)||!alert.delta||String(alert.handle||'').toLowerCase()!=='tamimbinhamad')return;
  const key='qna-amir-x-opened-'+alert.count;
  if(sessionStorage.getItem(key))return;
  sessionStorage.setItem(key,'1');
  const url='/?amirX=1&amirCount='+encodeURIComponent(alert.count);
  const child=window.open(url,'_blank');
  if(child){child.opener=null;return;}
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener';
  link.className='btn btn-primary';link.textContent='فتح منشور الأمير الجديد في نافذة مستقلة';
  link.style.cssText='position:fixed;bottom:24px;left:24px;z-index:100000;padding:18px';
  link.id='amirXBlockedWindowLink';document.getElementById(link.id)?.remove();document.body.appendChild(link);
};
