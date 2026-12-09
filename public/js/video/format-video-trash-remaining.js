window.QNA=window.QNA||{};
window.QNA.formatVideoTrashRemaining=function formatVideoTrashRemaining(remainingMs){
 if(!remainingMs||remainingMs<=0)return 'أوشك على الحذف نهائياً';
 const totalMinutes=Math.floor(remainingMs/60000);
 const hours=Math.floor(totalMinutes/60);
 const minutes=totalMinutes%60;
 if(hours>=2)return minutes>0?'متبقي '+hours+' ساعة و '+minutes+' دقيقة':'متبقي '+hours+' ساعة';
 if(hours===1)return minutes>0?'متبقي ساعة و '+minutes+' دقيقة':'متبقي ساعة واحدة';
 if(minutes>0)return 'متبقي '+minutes+' دقيقة';
 return 'متبقي أقل من دقيقة';
};
