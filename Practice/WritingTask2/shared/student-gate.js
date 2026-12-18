/* Student identity gate for directly shared IELTS Writing Task 2 lessons.
   Uses the same profile and nine-class whitelist as the home portal. */
(()=>{'use strict';
if(window.SmartcomTask2StudentGateReady)return;
window.SmartcomTask2StudentGateReady=true;
const PROFILE_KEY='IELTS_PRACTICE_STUDENT';
const CLASSES=Object.freeze(["XD25A02.1","XD25A02.2","XD26A03.1","SS26.1","SS25A01.1","SS25IE2","OP.AD.07","OP.ESS.11","TEST"]);
const PROFILE_CONFIRM_KEY='SC_WT2_PROFILE_CONFIRMED:'+location.pathname;
const params=new URLSearchParams(location.search);
const force=params.has('changeStudent');
function normalizeProfile(v){
 if(!v||typeof v!=='object')return null;
 const name=String(v.name||'').trim().replace(/\s+/g,' ');
 const className=CLASSES.find(c=>c.toUpperCase()===String(v.className||'').trim().toUpperCase());
 return name&&className?{name,className}:null;
}
function currentProfile(){try{return normalizeProfile(JSON.parse(localStorage.getItem(PROFILE_KEY)||'null'))}catch{return null}}
function profileToken(v){return v?v.name.toLocaleLowerCase('vi')+'|'+v.className:''}
function internalNavigation(){
 try{return Boolean(document.referrer&&new URL(document.referrer).origin===location.origin)}catch{return false}
}
function confirmedInTab(p){
 try{return sessionStorage.getItem(PROFILE_CONFIRM_KEY)===profileToken(p)}catch{return false}
}
const initial=currentProfile();
// Direct links always confirm the intended learner once per tab/lesson,
// even if the browser previously belonged to a different learner.
const needForm=false; // Tiep: personal build, no learner form
const css=document.createElement('style');
css.textContent=`
body.sc-wt2-identifying{overflow:hidden!important}
#sc-wt2-identity-overlay{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;overflow-y:auto;padding:24px 12px;background:rgba(27,25,61,.78);backdrop-filter:blur(6px)}
#sc-wt2-identity-card{width:min(480px,100%);max-height:calc(100vh - 30px);overflow-y:auto;background:#fff;border:1px solid #FCD4CC;border-radius:22px;box-shadow:0 26px 80px #0b24495e;padding:28px;color:#262354;font:15px/1.55 Inter,system-ui,'Segoe UI',Arial,sans-serif}
#sc-wt2-identity-card h2{margin:0 0 8px;color:#2F2B68;font-size:26px;line-height:1.3}
#sc-wt2-identity-card p{margin:0 0 19px;color:#6E6985;font-size:14px}
#sc-wt2-identity-card label{display:block;margin:13px 0 6px;font-size:14px;font-weight:750;color:#2E2A67}
#sc-wt2-identity-card input,#sc-wt2-identity-card select{display:block;width:100%;min-height:48px;box-sizing:border-box;border:1px solid #FBBFB3;border-radius:11px;background:#fff;color:#262354;padding:10px 13px;font:inherit}
#sc-wt2-identity-card input:focus,#sc-wt2-identity-card select:focus{outline:2px solid #F2554D;outline-offset:1px}
#sc-wt2-identity-card button[type=submit]{width:100%;margin-top:19px;border:0;border-radius:11px;background:#312C6D;color:#fff;padding:13px 16px;font-family:inherit;font-size:15px;font-weight:800;line-height:1.4;cursor:pointer}
#sc-wt2-identity-card button[type=submit]:hover{background:#312C6D}
#sc-wt2-identity-error{font-size:13px;color:#b52c3b;margin-top:9px}
#sc-wt2-identity-badge{font-size:11px;letter-spacing:.09em;font-weight:850;color:#312C6D;margin:0 0 7px}
#sc-wt2-identity-card .sc-wt2-identity-note{font-size:12px;color:#716C89;margin:13px 0 0}
@media(max-width:480px){#sc-wt2-identity-card{padding:21px}#sc-wt2-identity-card h2{font-size:22px}}
`;
document.head.append(css);
function openForm(prefill,allowDismiss){
 if(document.getElementById('sc-wt2-identity-overlay'))return;
 const wrap=document.createElement('div');
 wrap.id='sc-wt2-identity-overlay';
 wrap.setAttribute('role','dialog');
 wrap.setAttribute('aria-modal','true');
 wrap.setAttribute('aria-labelledby','sc-wt2-identity-heading');
 const card=document.createElement('div');card.id='sc-wt2-identity-card';
 card.innerHTML='<div id="sc-wt2-identity-badge">IELTS WRITING TASK 2</div><h2 id="sc-wt2-identity-heading">Thông tin học viên</h2><p>Nhập họ tên và chọn lớp trước khi bắt đầu bài học.</p><form id="sc-wt2-identity-form"><label for="sc-wt2-student-name">Họ và tên học viên</label><input id="sc-wt2-student-name" name="studentName" autocomplete="name" maxlength="100" required placeholder="Nguyễn Văn A"><label for="sc-wt2-student-class">Lớp học</label><select id="sc-wt2-student-class" name="studentClass" required><option value="">-- Chọn lớp --</option></select><div id="sc-wt2-identity-error" role="alert" aria-live="polite" hidden></div><button type="submit">Bắt đầu học</button></form><p class="sc-wt2-identity-note">Thông tin được lưu trên trình duyệt này để nhận diện và lưu bài theo học viên.</p>';
 const select=card.querySelector('#sc-wt2-student-class');
 for(const value of CLASSES){const opt=document.createElement('option');opt.value=value;opt.textContent=value;select.append(opt)}
 const input=card.querySelector('#sc-wt2-student-name');
 input.value=prefill?.name||'';
 if(prefill?.className)select.value=prefill.className;
 wrap.append(card);
 document.body.append(wrap);
 document.body.classList.add('sc-wt2-identifying');
 const form=card.querySelector('form');
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const student=normalizeProfile({name:input.value,className:select.value});
  const error=card.querySelector('#sc-wt2-identity-error');
  if(!student){
   error.hidden=false;error.textContent='Vui lòng nhập họ tên và chọn đúng một lớp trong danh sách.';return;
  }
  try{
   localStorage.setItem(PROFILE_KEY,JSON.stringify(student));
   localStorage.setItem('IELTS_STUDENT_NAME',student.name);
   localStorage.setItem('IELTS_STUDENT_CLASS',student.className);
   sessionStorage.setItem('IELTS_STUDENT_NAME',student.name);
   sessionStorage.setItem('IELTS_STUDENT_CLASS',student.className);
   sessionStorage.setItem(PROFILE_CONFIRM_KEY,profileToken(student));
  }catch(e){
   error.hidden=false;error.textContent='Không thể lưu thông tin trên trình duyệt. Vui lòng kiểm tra quyền lưu trữ.';return;
  }
  const url=new URL(location.href);
  url.searchParams.delete('changeStudent');
  location.replace(url.href);
 });
 if(allowDismiss){
  const cancel=document.createElement('button');cancel.type='button';cancel.textContent='Hủy';cancel.style.cssText='margin-top:9px;width:100%;background:transparent;border:0;padding:10px;color:#F14A41;font:inherit;cursor:pointer';
  cancel.addEventListener('click',()=>{wrap.remove();document.body.classList.remove('sc-wt2-identifying')});
  card.append(cancel);
 }
 requestAnimationFrame(()=>input.focus());
}
function registerChangeButtons(){
 for(const a of document.querySelectorAll('.sc-lesson-nav-change')){
  if(a.dataset.wt2IdentityBound)continue;
  a.dataset.wt2IdentityBound='1';
  a.addEventListener('click',event=>{event.preventDefault();openForm(currentProfile(),true)});
 }
}
function main(){
 registerChangeButtons();
 if(needForm)openForm(initial,false);
 else if(initial&&!confirmedInTab(initial)){
  try{sessionStorage.setItem(PROFILE_CONFIRM_KEY,profileToken(initial))}catch{}
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',main,{once:true});
else main();
})();