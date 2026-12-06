(function(){
'use strict';
var style=document.createElement('style');
style.textContent=".progress-overview{margin:12px 0 16px;padding:18px 20px;border:1px solid #2b382f;border-radius:18px;background:linear-gradient(135deg,#18221b,#101713)}.progress-overview .eyebrow{font-size:10px;font-weight:850;letter-spacing:.15em;color:#c6f36b;text-transform:uppercase}.progress-overview h2{margin:5px 0 3px;font-size:22px;letter-spacing:-.04em}.progress-overview p{margin:0;color:#a8b5aa;font-size:12px}.progress-day-nav{display:flex;gap:7px;overflow-x:auto;padding:3px 1px 10px;scrollbar-width:none}.progress-day-nav::-webkit-scrollbar{display:none}.progress-day-nav button{flex:0 0 auto;padding:9px 13px;border-radius:999px;background:#121a15;border:1px solid #2b382f;color:#aeb9b0;font-size:12px}.progress-day-nav button[aria-pressed=true]{background:#c6f36b;border-color:#c6f36b;color:#10170d}.progress-day-panel{border:1px solid #2b382f;border-radius:18px;background:#101713;overflow:hidden}.progress-day-head{padding:17px 18px;border-bottom:1px solid #29362f}.progress-day-head h3{margin:0 0 3px;font-size:18px;letter-spacing:-.03em}.progress-day-head p{margin:0;color:#9ba99f;font-size:12px}.progress-exercises{display:grid;grid-template-columns:1fr}.progress-exercise{padding:15px 18px;border-bottom:1px solid #263229}.progress-exercise:last-child{border-bottom:0}.progress-exercise-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}.progress-exercise h4{margin:0;font-size:14px;font-weight:800;letter-spacing:-.02em}.progress-prescription{margin-top:3px;color:#89988d;font-size:11px}.progress-status{font-size:10px;font-weight:750;color:#aeb9b0;white-space:nowrap}.progress-status.up{color:#c6f36b}.progress-status.down{color:#f0b37d}.progress-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:11px}.progress-metric{padding:9px 10px;border-radius:11px;background:#151f18;border:1px solid #29362f;min-width:0}.progress-metric span{display:block;color:#93a095;font-size:9px;text-transform:uppercase;letter-spacing:.08em;font-weight:750}.progress-metric b{display:block;margin-top:3px;font-size:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.progress-detail{margin-top:9px}.progress-detail summary{cursor:pointer;list-style:none;color:#b9c7bc;font-size:11px;font-weight:700;padding:5px 0}.progress-detail summary::-webkit-details-marker{display:none}.progress-detail summary:after{content:'+';float:right;color:#c6f36b}.progress-detail[open] summary:after{content:'−'}.progress-spark{display:block;width:100%;height:76px;margin:5px 0 3px;background:#0c120e;border:1px solid #263229;border-radius:10px}.progress-spark .axis{stroke:#2a382e;stroke-width:1;stroke-dasharray:3 4}.progress-spark .line{fill:none;stroke:#c6f36b;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.progress-spark .dot{fill:#c6f36b}.progress-history{display:grid;gap:10px}.progress-history-session{padding:9px 0;border-top:1px solid #253128}.progress-history-row{display:flex;justify-content:space-between;gap:10px;padding:7px 2px;border-top:1px solid #253128;color:#9eaaa0;font-size:11px}.progress-history-row b{color:#e7eee7;font-variant-numeric:tabular-nums}.progress-empty{padding:19px;color:#8f9b91;text-align:center;font-size:12px}.media-fallback{display:flex;justify-content:flex-start;align-items:center;gap:7px;margin:8px 0 0;padding:8px 10px;border:1px solid #334235;border-radius:9px;background:#111a14;color:#c6f36b;font-size:11px;font-weight:750;text-decoration:none}.media-fallback:after{content:'↗';margin-left:auto}.media-fallback:hover{border-color:#c6f36b;background:#18251a}.media-error-note{margin:7px 0 0;padding:8px 10px;border-radius:8px;background:#241c12;border:1px solid #59462b;color:#e7c28a;font-size:11px}@media(min-width:760px){.progress-exercises{grid-template-columns:repeat(2,minmax(0,1fr))}.progress-exercise{border-right:1px solid #263229}.progress-exercise:nth-child(2n){border-right:0}}@media(max-width:520px){.progress-overview{padding:16px}.progress-exercise{padding:14px}.progress-day-head{padding:15px}.progress-metric b{font-size:13px}}";
style.textContent+="\n.progress-actual-session{margin-top:11px;padding:10px;border:1px solid #29362f;border-radius:11px;background:#0d140f}.progress-session-title{margin-bottom:6px;color:#c6f36b;font-size:10px;font-weight:850;letter-spacing:.08em;text-transform:uppercase}.progress-set-row{display:grid;grid-template-columns:42px minmax(0,1fr) auto;align-items:center;gap:7px;padding:6px 0;border-top:1px solid #253128;font-size:11px;color:#9eaaa0}.progress-set-row b{color:#edf3ed;font-variant-numeric:tabular-nums}.progress-set-rir{color:#9ba99f;font-size:10px}\n";
style.textContent+="\n.progress-chart-wrap{margin-top:10px}.progress-chart-label{font-size:11px;color:#a8b5aa;font-weight:800}.progress-chart-change{font-size:11px;color:#c6f36b;margin-top:4px;font-weight:750}.progress-chart-range{font-size:9px;color:#89988d;text-align:right}.progress-chart-note{font-size:10px;color:#89988d;margin-top:8px}.progress-trend{margin-top:10px}.progress-spark{display:block;width:100%;height:auto;overflow:visible;margin-top:5px}.progress-gridline{stroke:#2a382e;stroke-width:1;stroke-dasharray:3 4}.progress-axis-label{fill:#89988d;font-size:9px}.progress-point-label{fill:#e7eee7;font-size:10px;font-weight:800}.progress-session-comparison{margin-top:8px;color:#9eaaa0;font-size:10px}.progress-session-comparison b{color:#c6f36b}.progress-load-line{fill:none;stroke:#64b5ff;stroke-width:2.25;stroke-dasharray:5 3;stroke-linecap:round;stroke-linejoin:round}.progress-load-dot{fill:#64b5ff}.progress-chart-legend{display:flex;flex-wrap:wrap;gap:12px;margin-top:6px;color:#a8b5aa;font-size:9px}.progress-chart-legend span{display:inline-flex;align-items:center;gap:5px}.progress-chart-legend i{display:inline-block;width:16px;height:3px;border-radius:3px}.progress-legend-e1rm{background:#c6f36b}.progress-legend-load{background:#64b5ff}\n";
document.head.appendChild(style);
var dayCodes=['A','B','L','C','T'],dayLabels={A:'Upper A',B:'Upper B',L:'Lower',C:'Upper C',T:'Tune-up'};
var selected='A';
function escHtml(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function sameExerciseLog(log,name){return log.name===name||(name==='Chest-supported machine row'&&log.name==='Chest-supported row')||(name==='Chest-supported row'&&log.name==='Chest-supported machine row')}
function dayLogs(name,code){return (state.logs||[]).filter(function(x){if(x.warmup||!sameExerciseLog(x,name))return false;if(x.day)return x.day===code;return days[code].items.some(function(e){return sameExerciseLog(x,e[0])})})}
function metricFor(log,unit){
 var load=Number(log.load)||0,reps=Number(log.reps)||0;
 if(unit==='lb')return {value:reps>0&&reps<=12?load*(1+reps/30):load,label:'Estimated 1RM',display:load+' lb × '+reps};
 if(unit==='in')return {value:load,label:'Box height',display:load+' in · '+reps+' reps'};
 if(unit==='reps')return {value:reps,label:'Reps',display:reps+' reps'};
 if(unit==='seconds')return {value:reps,label:'Duration',display:reps+' sec'};
 return {value:load||reps,label:'Recorded value',display:load+' '+unit+' × '+reps};
}
function setScore(x,unit){
 var load=Number(x.load)||0,reps=Number(x.reps)||0;
 if(unit==='lb')return reps>0&&reps<=12?load*(1+reps/30):load;
 if(unit==='in')return load;
 if(unit==='reps'||unit==='seconds')return reps;
 return load||reps;
}
function isBetterSet(candidate,current,unit){
 if(!current)return true;
 var a=setScore(candidate,unit),b=setScore(current,unit);
 if(a!==b)return a>b;
 var al=Number(candidate.load)||0,bl=Number(current.load)||0;
 if(al!==bl)return al>bl;
 return (Number(candidate.reps)||0)>(Number(current.reps)||0);
}
function sessionsFor(logs,unit){
 var grouped={};
 logs.forEach(function(x,index){
  var k=(x.date||'')+'|'+(x.day||''),m=metricFor(x,unit);
  if(!grouped[k])grouped[k]={date:x.date||'',day:x.day||'',value:m.value,label:m.label,sets:[]};
  var copy=Object.assign({_logOrder:index},x);
  grouped[k].sets.push(copy);
  if(m.value>grouped[k].value){grouped[k].value=m.value;grouped[k].label=m.label}
 });
 return Object.keys(grouped).map(function(k){
  var session=grouped[k];
  session.sets.sort(function(a,b){return (Number(a.set)||a._logOrder+1)-(Number(b.set)||b._logOrder+1)});
  session.bestSet=session.sets.reduce(function(best,x){return isBetterSet(x,best,unit)?x:best},null);
  session.actualLoad=session.sets.reduce(function(best,x){var load=Number(x.load)||0;return load>best?load:best},0);
  return session;
 }).sort(function(a,b){return a.date.localeCompare(b.date)});
}
function actualSetText(x,unit,name){
 var load=Number(x.load)||0,reps=Number(x.reps)||0;
 if(unit==='lb')return load+' lb × '+reps;
 if(unit==='in')return load+' in × '+reps+' reps';
 if(unit==='reps')return (load?(name&&name.toLowerCase().indexOf('pull-up')>=0?load+' lb assistance · ':load+' lb load · '):'')+reps+' reps';
 if(unit==='seconds')return reps+' sec';
 return (load?load+' '+unit+' · ':'')+reps+' reps';
}
function setRow(x,unit,index,name){
 return '<div class="progress-set-row"><span>Set '+(Number(x.set)||index+1)+'</span><b>'+escHtml(actualSetText(x,unit,name))+'</b><span class="progress-set-rir">'+(x.rir!=null?(name==='Box jump'?'Quality ':'RIR ')+escHtml(x.rir):'')+'</span></div>';
}
function dateTick(date){return date&&date.length>=10?date.slice(5,7)+'/'+date.slice(8,10):date||'—'}
function sparkline(sessions){
 var pts=sessions.filter(function(x){return Number.isFinite(Number(x.value))}).slice(-8);
 if(pts.length<2)return '<div class="progress-chart-note">Log one more session to establish a strength trend.</div>';
 var vals=pts.map(function(x){return Number(x.value)}),loads=pts.map(function(x){return Number(x.actualLoad)||0});
 var all=vals.concat(loads),low=Math.min.apply(null,all),high=Math.max.apply(null,all);
 var step=Math.max(5,Math.ceil((high-low)/4/5)*5),min=Math.max(0,Math.floor(low/5)*5-step),max=Math.ceil(high/5)*5+step;
 if(max-min<10){min=Math.max(0,min-5);max+=5}
 var w=360,h=158,left=42,right=12,top=20,bottom=34,plotW=w-left-right,plotH=h-top-bottom;
 var y=function(v){return top+(max-v)/(max-min)*plotH};
 var coords=vals.map(function(v,i){return {x:left+i*plotW/(pts.length-1),y:y(v)}});
 var loadCoords=loads.map(function(v,i){return {x:left+i*plotW/(pts.length-1),y:y(v)}});
 var path=coords.map(function(p,i){return (i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)}).join(' ');
 var loadPath=loadCoords.map(function(p,i){return (i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)}).join(' ');
 var grid='',ticks=4;
 for(var t=0;t<=ticks;t++){var value=min+(max-min)*t/ticks,yy=y(value);grid+='<line class="progress-gridline" x1="'+left+'" y1="'+yy.toFixed(1)+'" x2="'+(w-right)+'" y2="'+yy.toFixed(1)+'"/><text class="progress-axis-label" x="'+(left-7)+'" y="'+(yy+3).toFixed(1)+'" text-anchor="end">'+Math.round(value)+'</text>'}
 var dots=coords.map(function(p,i){return '<circle class="dot" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="4"><title>'+escHtml(pts[i].date+' · '+vals[i].toFixed(1)+' lb estimated 1RM')+'</title></circle><text class="progress-point-label" x="'+p.x.toFixed(1)+'" y="'+Math.max(12,p.y-10).toFixed(1)+'" text-anchor="middle">'+Math.round(vals[i])+'</text><text class="progress-axis-label" x="'+p.x.toFixed(1)+'" y="'+(h-10)+'" text-anchor="middle">'+dateTick(pts[i].date)+'</text>'}).join('');
 var loadDots=loadCoords.map(function(p,i){return '<circle class="progress-load-dot" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="3.5"><title>'+escHtml(pts[i].date+' · '+loads[i]+' lb actual load')+'</title></circle>'}).join('');
 var first=vals[0],last=vals[vals.length-1],delta=last-first,pct=first?delta/first*100:0,sign=delta>0?'+':'';
 var change=sign+delta.toFixed(1)+' lb ('+sign+pct.toFixed(1)+'%) since first shown session';
 return '<div class="progress-chart-wrap"><div class="progress-chart-label">Estimated 1RM by session · most recent '+pts.length+'</div><div class="progress-chart-change">'+escHtml(change)+'</div><svg class="progress-spark" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Estimated one rep max and actual load lifted by session, with dates and pound values">'+grid+'<path class="line" d="'+path+'"/><path class="progress-load-line" d="'+loadPath+'"/>'+loadDots+dots+'</svg><div class="progress-chart-legend"><span><i class="progress-legend-e1rm"></i>Estimated 1RM</span><span><i class="progress-legend-load"></i>Actual load (heaviest working set)</span></div><div class="progress-chart-range">Each point is the best estimated 1RM and heaviest actual working-set load from that session · lb</div></div>';
}
function exerciseCard(ex,code){
 var name=ex[0],unit=ex[4],logs=dayLogs(name,code),sessions=sessionsFor(logs,unit),latest=sessions[sessions.length-1];
 var allSets=sessions.reduce(function(all,session){return all.concat(session.sets)},[]);
 var bestSet=allSets.reduce(function(best,x){return isBetterSet(x,best,unit)?x:best},null);
 var prValue=unit==='lb'&&sessions.length?Math.max.apply(null,sessions.map(function(x){return x.value})):null;
 var bestDisplay=bestSet?actualSetText(bestSet,unit,name):'—';
 var prDisplay=unit==='lb'&&prValue!=null?Math.round(prValue)+' lb':bestDisplay;
 var latestSets=latest?latest.sets.map(function(x,i){return setRow(x,unit,i,name)}).join(''):'<div class="progress-empty">No working sets logged for this workout day yet.</div>';
 var trend=unit==='lb'?sparkline(sessions):'';
 var comparison='';
 if(unit==='lb'&&sessions.length>1){
  var previous=sessions[sessions.length-2],change=latest.value-previous.value,sign=change>0?'+':'';
  comparison='<div class="progress-session-comparison">vs previous session: <b>'+sign+change.toFixed(1)+' lb estimated 1RM</b> · '+escHtml(previous.date)+' → '+escHtml(latest.date)+'</div>';
 }
 return '<article class="progress-exercise"><div class="progress-exercise-head"><div><h4>'+escHtml(name)+'</h4><div class="progress-prescription">'+ex[1]+' sets prescribed · '+ex[2]+'–'+ex[3]+' reps target</div></div><span class="progress-status">'+sessions.length+' session'+(sessions.length===1?'':'s')+'</span></div><div class="progress-metrics"><div class="progress-metric"><span>Estimated 1-rep max PR</span><b>'+escHtml(prDisplay)+'</b></div><div class="progress-metric"><span>Best actual set</span><b>'+escHtml(bestDisplay)+'</b></div></div><div class="progress-actual-session"><div class="progress-session-title">Last session · '+(latest?escHtml(latest.date):'not logged')+'</div>'+(latest?'<div class="progress-prescription">'+latest.sets.length+' working set'+(latest.sets.length===1?'':'s')+' actually recorded</div>':'')+latestSets+'</div>'+comparison+(trend?'<div class="progress-trend">'+trend+'</div>':'')+'</article>';
}
function renderProgressByDay(){var host=document.getElementById('progressList');if(!host)return;if(dayCodes.indexOf(selected)<0)selected='A';var all=state.logs||[],working=all.filter(function(x){return !x.warmup}),count=working.length,daysLogged=dayCodes.filter(function(c){return working.some(function(x){return x.day?x.day===c:days[c].items.some(function(e){return e[0]===x.name})})}).length,sub=count+' working sets recorded · '+daysLogged+' of 5 workout days have logged history',buttons=dayCodes.map(function(c){return '<button type="button" data-progress-day="'+c+'" aria-pressed="'+(selected===c?'true':'false')+'">'+dayLabels[c]+'</button>'}).join(''),day=days[selected],items=day.items.map(function(ex){return exerciseCard(ex,selected)}).join(''),loggedThisWeek=day.items.reduce(function(total,ex){return total+dayLogs(ex[0],selected).filter(function(x){return x.date>=week()}).length},0);host.innerHTML='<div class="progress-overview"><span class="eyebrow">Training history</span><h2>Your training history</h2><p>'+sub+'</p></div><div class="progress-day-nav" role="group" aria-label="Choose workout day">'+buttons+'</div><section class="progress-day-panel" aria-live="polite"><div class="progress-day-head"><h3>'+escHtml(day.title)+'</h3><p>'+day.items.length+' programmed exercises · '+day.items.reduce(function(n,x){return n+x[1]},0)+' prescribed working sets · '+loggedThisWeek+' logged this week</p></div><div class="progress-exercises">'+items+'</div></section>';host.querySelectorAll('[data-progress-day]').forEach(function(b){b.addEventListener('click',function(){selected=b.getAttribute('data-progress-day');renderProgressByDay()})});['trainingAnalytics','personalRecords','weeklyVolume'].forEach(function(id){var el=document.getElementById(id);if(el)el.remove()})}
function externalVideoUrl(src){try{var u=new URL(src,location.href);if(u.hostname.indexOf('youtube-nocookie.com')>=0){var id=u.pathname.split('/').filter(Boolean).pop();return 'https://www.youtube.com/watch?v='+encodeURIComponent(id)}if(u.hostname.indexOf('player.vimeo.com')>=0){var vid=u.pathname.split('/').filter(Boolean).pop();return 'https://vimeo.com/'+encodeURIComponent(vid)}if(u.hostname.indexOf('instagram.com')>=0)return 'https://www.instagram.com/reel/DBbcURhOOGS/';return u.href}catch(e){return src}}
function addMediaFallbacks(){document.querySelectorAll('.exercise-demo iframe').forEach(function(frame){if(frame.dataset.fallbackReady)return;frame.dataset.fallbackReady='1';var a=document.createElement('a');a.className='media-fallback';a.href=externalVideoUrl(frame.src);a.target='_blank';a.rel='noopener noreferrer';a.textContent='Open this demonstration outside the app';frame.parentNode.insertAdjacentElement('afterend',a)});document.querySelectorAll('.exercise-demo video').forEach(function(video){if(video.dataset.fallbackReady)return;video.dataset.fallbackReady='1';var source=video.querySelector('source'),url=source?source.src:'';var a=document.createElement('a');a.className='media-fallback';a.href=url||video.currentSrc||'#';a.target='_blank';a.rel='noopener noreferrer';a.textContent='Open original video file';video.insertAdjacentElement('afterend',a);video.addEventListener('error',function(){if(video.dataset.mediaError)return;video.dataset.mediaError='1';var note=document.createElement('p');note.className='media-error-note';note.textContent='This video host did not load the clip. Use the direct link above; the written setup and technique guidance remain available below.';a.insertAdjacentElement('afterend',note)});video.addEventListener('loadeddata',function(){var note=video.parentNode.querySelector('.media-error-note');if(note)note.remove()})})}

function init(){if(typeof drawProgress==='function'){drawProgress=renderProgressByDay;renderProgressByDay()}addMediaFallbacks();var observer=new MutationObserver(function(){addMediaFallbacks()});observer.observe(document.getElementById('exercises')||document.body,{childList:true,subtree:true});window.addEventListener('traininghq:local-save',renderProgressByDay)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();