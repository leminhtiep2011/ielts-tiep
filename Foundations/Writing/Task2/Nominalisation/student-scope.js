/* Share the same Tiep profile and keep nominalisation drafts per learner. */
(()=>{'use strict';
const BASE='SC_TASK2_NOMINALISATION_EDUCATION_V1';
const CLASSES=Object.freeze(["XD25A02.1","XD25A02.2","XD26A03.1","SS26.1","SS25A01.1","SS25IE2","OP.AD.07","OP.ESS.11","TEST"]);
let student=null;
try{
 const p=JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null');
 const name=String(p?.name||'').trim().replace(/\s+/g,' ');
 const className=CLASSES.find(x=>x.toUpperCase()===String(p?.className||'').trim().toUpperCase());
 if(name&&className)student={name,className};
}catch(e){}
const id=student?encodeURIComponent(student.name.toLocaleLowerCase('vi')+'|'+student.className):'unidentified';
const KEY=BASE+'__learner__'+id;
try{
 const marker=BASE+'__legacy_claim';
 if(student&&!localStorage.getItem(KEY)&&!localStorage.getItem(marker)){
  const previous=localStorage.getItem(BASE);
  if(previous){localStorage.setItem(KEY,previous);localStorage.setItem(marker,id);}
 }
}catch(e){}
window.SC_NOMINALISATION_STORAGE_KEY=KEY;
window.SC_NOMINALISATION_STUDENT=student;
})();