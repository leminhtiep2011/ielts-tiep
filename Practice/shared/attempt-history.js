/* Tiep: personal build — attempt history and result syncing are switched off.
 * Same API as before so lesson pages keep working; nothing is stored or sent. */
(()=>{'use strict';
if(window.SmartcomHistory)return;
const id=()=>'tiep-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9);
const record=(payload,status)=>({...(payload||{}),attemptId:payload?.attemptId||id(),status,savedAt:new Date().toISOString()});
window.SmartcomHistory={version:99,
 save:p=>record(p,p?.status||'completed'),
 submit:p=>record(p,'completed'),
 draft:p=>record(p,'draft'),
 report:p=>record(p,'completed'),
 list:()=>[],all:()=>[],outbox:()=>[],
 profile:()=>window.TIEP_PROFILE||null,
 flush:()=>Promise.resolve(),
 receiptStatus:()=>Promise.resolve({ok:true}),
 syncFromServer:()=>Promise.resolve([])};
try{localStorage.removeItem('SC_ATTEMPT_HISTORY_V1');localStorage.removeItem('SC_RESULT_OUTBOX_V2');}catch(e){}
})();
