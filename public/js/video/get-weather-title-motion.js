// Continuous reference trajectory, measured from matching sample frames in 1080x1350 coordinates.
function getWeatherTitleMotion(period,time) {
 const night=period==='evening',t=Math.max(0,Math.min(12.96,time));
 const points=night?[[0,719,298.5,70],[2,732,298,72],[4,744,297.5,73],[6,756,298,74],[8,767,298.5,75],[10,778,298,76],[12,788,298.5,77],[12.96,796,298,78]]:[[0,756,292,75],[2,770,292,76],[4,782,292,76],[6,794,291,78],[8,806,292,80],[10,818,292,80],[12,830,292,80],[12.8,835,292.5,83],[12.96,836,292.5,83]];
 let a=points[0],b=points[1];
 for(let i=1;i<points.length;i++){b=points[i];if(t<=b[0])break;a=b;}
 const u=b[0]===a[0]?1:(t-a[0])/(b[0]-a[0]);
 return {height:a[3]+(b[3]-a[3])*u,width:a[1]+(b[1]-a[1])*u,centerY:a[2]+(b[2]-a[2])*u,centerX:night?538:537};
}
if(typeof module!=='undefined')module.exports=getWeatherTitleMotion;
if(typeof window!=='undefined'){window.QNA=window.QNA||{};window.QNA.getWeatherTitleMotion=getWeatherTitleMotion;}
