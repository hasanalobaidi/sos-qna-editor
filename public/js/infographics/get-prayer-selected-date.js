function getPrayerSelectedDate(values = {}, now = new Date()) {
  const selected = values.prayerDate;
  if (typeof selected==='string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(selected) && Number.isFinite(Date.parse(selected)) && new Date(selected).toISOString().slice(0,10)===selected) return selected;
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Qatar',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const p={};for(const item of parts)p[item.type]=item.value;
  return new Date(Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day)+1)).toISOString().slice(0,10);
}
if(typeof window!=='undefined')window.getPrayerSelectedDate=getPrayerSelectedDate;
if(typeof module!=='undefined')module.exports=getPrayerSelectedDate;
