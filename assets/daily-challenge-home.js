(()=>{
'use strict';
const $=id=>document.getElementById(id);
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function shift(date,delta){const [y,m,d]=date.split('-').map(Number),x=new Date(y,m-1,d);x.setDate(x.getDate()+delta);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')}
function refresh(){
 const summary=$('dailyChallengeSummary'),action=$('dailyChallengeAction');if(!summary||!action)return;
 let profile=null,state={completedDays:[]};
 try{profile=JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null')}catch{}
 const owner=[profile?.name||'guest',profile?.className||'guest'].join('|').toLowerCase();
 try{const raw=JSON.parse(localStorage.getItem('SC_DAILY_CHALLENGE_V1_'+owner)||'{}');if(Array.isArray(raw.completedDays))state.completedDays=raw.completedDays}catch{}
 const done=new Set(state.completedDays),date=today(),anchor=done.has(date)?date:shift(date,-1);let streak=0,cur=anchor;
 while(done.has(cur)&&streak<365){streak++;cur=shift(cur,-1)}
 summary.textContent=done.has(date)?'Đã hoàn thành hôm nay · Chuỗi '+streak+' ngày':'Chuỗi hiện tại: '+streak+'/5 ngày';
 action.textContent=done.has(date)?'Ôn lại thử thách →':'Làm thử thách →';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh,{once:true});else refresh();
window.addEventListener('storage',refresh);
window.addEventListener('pageshow',refresh);
window.addEventListener('focus',refresh);
window.addEventListener('sc:attempt-saved',refresh);
})();