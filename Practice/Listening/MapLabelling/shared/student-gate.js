/* Student identity gate for standalone Map Labelling lesson URLs.
   Reuses the exact portal profile key and approved class list. */
(function(){
'use strict';
const script=document.currentScript;
if(!script)return;
const classes=["XD25A02.1","XD25A02.2","XD26A03.1","SS26.1","SS25A01.1","SS25IE2","OP.AD.07","OP.ESS.11","TEST"];
const key='IELTS_PRACTICE_STUDENT';
const canonical=value=>classes.find(c=>c.toLowerCase()===String(value||'').trim().toLowerCase())||'';
const normalize=value=>{
 if(!value||typeof value!=='object')return null;
 const name=String(value.name||'').trim().replace(/\\s+/g,' ');
 const className=canonical(value.className);
 return name&&className?{name,className}:null;
};
function readProfile(){try{return normalize(JSON.parse(localStorage.getItem(key)||'null'))}catch(_){return null}}
function saveProfile(student){
 localStorage.setItem(key,JSON.stringify(student));
 for(const store of [localStorage,sessionStorage]){
  store.setItem('IELTS_STUDENT_NAME',student.name);
  store.setItem('IELTS_STUDENT_CLASS',student.className);
 }
}
function showStudent(student){
 const target=document.querySelector('.sc-unified-user');
 if(target)target.textContent=student.name+' · '+student.className;
}
function loadLessonEngine(){
 if(window.__SC_MAP_ENGINE_LOADED)return;
 window.__SC_MAP_ENGINE_LOADED=true;
 const engine=document.createElement('script');
 engine.src=new URL('engine.js?v=20261218-evidence01',script.src).href;
 engine.onerror=()=>{window.__SC_MAP_ENGINE_LOADED=false;const error=document.getElementById('ml-gate-error');if(error)error.textContent='Chưa tải được bài tập. Vui lòng tải lại trang.';};
 document.body.append(engine);
}
function mountGate(){
 const style=document.createElement('style');
 style.textContent=`
 #ml-student-gate{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;padding:20px;background:rgba(21,19,46,.68);backdrop-filter:blur(8px)}
 #ml-student-gate .ml-gate-card{width:min(460px,100%);padding:28px;border:1px solid #FDEADD;border-radius:22px;background:#fff;box-shadow:0 24px 80px #061a3b40;color:#1F1C46}
 #ml-student-gate .ml-gate-eyebrow{font-size:11px;font-weight:900;letter-spacing:.12em;color:#F15047}
 #ml-student-gate h2{margin:8px 0;font-size:25px;color:#282559}
 #ml-student-gate p{margin:0 0 18px;color:#6D6885;font-size:13px;line-height:1.6}
 #ml-student-gate label{display:block;margin:13px 0 6px;font-size:13px;font-weight:800;color:#2F2B69}
 #ml-student-gate input,#ml-student-gate select{display:block;width:100%;min-height:46px;padding:10px 12px;border:1px solid #FBC1B6;border-radius:10px;background:#fff;color:#242050;font:inherit;outline:none}
 #ml-student-gate input:focus,#ml-student-gate select:focus{border-color:#F2554C;box-shadow:0 0 0 3px #3183d51c}
 #ml-student-gate button{width:100%;margin-top:18px;padding:13px;border:0;border-radius:11px;background:linear-gradient(100deg,#F14A42,#F2564E);color:#fff;font:800 14px system-ui;cursor:pointer}
 #ml-student-gate .ml-gate-help{display:block;margin-top:8px;color:#7E7995;font-size:11px;line-height:1.5}
 #ml-gate-error{min-height:18px;margin-top:8px;color:#c03950;font-size:12px;font-weight:700}
 `;
 document.head.append(style);
 const overlay=document.createElement('div');
 overlay.id='ml-student-gate';
 overlay.innerHTML='<section class="ml-gate-card" role="dialog" aria-modal="true" aria-labelledby="ml-gate-title"><div class="ml-gate-eyebrow">IELTS PRACTICE · LISTENING</div><h2 id="ml-gate-title">Thông tin học sinh</h2><p>Vui lòng nhập họ tên và chọn lớp để bắt đầu bài nghe. Thông tin sẽ được lưu trên trình duyệt như trong hệ thống Tiep.</p><form id="ml-gate-form"><label for="ml-gate-name">Họ và tên</label><input id="ml-gate-name" name="name" autocomplete="name" placeholder="Nguyễn Văn A" required maxlength="100"><label for="ml-gate-class">Lớp</label><select id="ml-gate-class" name="className" required><option value="">-- Chọn lớp --</option>'+classes.map(c=>'<option value="'+c+'">'+c+'</option>').join('')+'</select><small class="ml-gate-help">Chỉ chọn một trong 9 lớp có sẵn trong hệ thống.</small><div id="ml-gate-error" role="alert"></div><button type="submit">Xác nhận và vào bài →</button></form></section>';
 document.body.append(overlay);
 const name=overlay.querySelector('#ml-gate-name');
 name.focus();
 overlay.querySelector('#ml-gate-form').addEventListener('submit',event=>{
  event.preventDefault();
  const student=normalize({name:name.value,className:overlay.querySelector('#ml-gate-class').value});
  if(!student){overlay.querySelector('#ml-gate-error').textContent='Vui lòng nhập họ tên và chọn một lớp trong danh sách.';return;}
  saveProfile(student);
  showStudent(student);
  overlay.remove();
  loadLessonEngine();
  window.dispatchEvent(new CustomEvent('sc:student-ready',{detail:student}));
 });
}
const saved=readProfile();
if(saved){showStudent(saved);loadLessonEngine();}
else mountGate();
})();