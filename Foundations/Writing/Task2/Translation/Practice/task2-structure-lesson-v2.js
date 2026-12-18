(function(){
'use strict';
// Reuse Tiep's detailed proofreader only when the learner requests a check.
document.body.dataset.scProofAfterBodyOnly='1';
const PAGE=document.body.dataset;
const kind=PAGE.processKind, mode=PAGE.processMode;
const entries=window.SC_FOUNDATION_PROCESS_DATA||{};
const subject=entries[kind], allTasks=subject&&(mode==='guided'?subject.guided:subject.construction);
const unitMode=kind==='task2'&&mode==='guided';
const requested=Number(new URLSearchParams(location.search).get('lesson')||1);
const unit=Number.isInteger(requested)&&requested>=1&&requested<=10?requested:1;
const offset=unitMode?(unit-1)*10:0;
const tasks=unitMode?allTasks?.slice(offset,offset+10):allTasks;
if(!tasks){document.getElementById('work-root').textContent='Không tìm thấy học liệu của dạng bài này.';return;}
const CLASSES=['XD25A02.1','XD25A02.2','XD26A03.1','SS26.1','SS25A01.1','SS25IE2','OP.AD.07','OP.ESS.11','TEST'];
const KEY_STUDENT='IELTS_PRACTICE_STUDENT';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const root=document.getElementById('work-root'), login=document.getElementById('student-login');
let student=null,store={},active=0,checking=false;
try{const v=JSON.parse(localStorage.getItem(KEY_STUDENT)||'null');if(v&&String(v.name||'').trim()&&CLASSES.includes(v.className))student={name:String(v.name).trim(),className:v.className};}catch(e){}
function storeKey(){const version=['linear','cyclical','life'].includes(kind)?'V3':'V1';return 'SC_FOUNDATIONS_WRITING_PROCESS_'+version+'__'+kind+'__'+mode+'__'+encodeURIComponent(student.name.trim().toLowerCase()+'|'+student.className);}
function persist(){try{if(!unitMode){localStorage.setItem(storeKey(),JSON.stringify(store));return;}const all=JSON.parse(localStorage.getItem(storeKey())||'{}')||{};for(let i=0;i<tasks.length;i++){if(Object.prototype.hasOwnProperty.call(store,i))all[offset+i]=store[i];else delete all[offset+i];}localStorage.setItem(storeKey(),JSON.stringify(all));}catch(e){}}
function load(){try{const all=JSON.parse(localStorage.getItem(storeKey())||'{}')||{};store=unitMode?Object.fromEntries(tasks.map((_,i)=>[i,all[offset+i]]).filter(([,v])=>v!==undefined)):all;}catch(e){store={};}}
function completed(){return tasks.filter((t,i)=>Boolean(String(store[i]?.answer||'').trim())).length;}
function reviewed(){return tasks.filter((t,i)=>Boolean(store[i]?.passed===true)).length;}
function canAdvance(index){return store[index]?.reviewed===true&&store[index]?.passed===true;}
function reachable(index){return index>=0&&index<tasks.length&&tasks.slice(0,index).every((t,i)=>canAdvance(i));}
function setAccessControls(){
 const prev=document.getElementById('prev'),next=document.getElementById('next');
 if(!prev||!next)return;
 prev.disabled=checking||active===0;
 next.disabled=checking||active===tasks.length-1||!canAdvance(active);
 if(unitMode&&active===tasks.length-1&&canAdvance(active)&&reviewed()===tasks.length){next.disabled=checking;next.textContent=unit<10?'Hoàn thành · Bài tiếp theo':'Hoàn thành · Về danh sách';}else{next.textContent='Câu tiếp →';}
 next.title=next.disabled&&active<tasks.length-1?'Cần chấm đạt câu hiện tại để mở câu tiếp.':'Câu tiếp';
}
function initIdentity(){
 login.innerHTML='<h2>Thông tin học viên</h2><p class="note">Điền tên và chọn lớp theo danh sách để lưu riêng bản dịch và tiến độ trên thiết bị này.</p><form id="identity-form"><label for="student-name">Họ tên học viên</label><input id="student-name" maxlength="110" required autocomplete="name" placeholder="Nhập họ và tên"><label for="student-class">Lớp</label><select id="student-class" required><option value="">Chọn lớp</option>'+CLASSES.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('')+'</select><button class="btn" type="submit">Bắt đầu học</button><small>Học viên có thể đổi thông tin trong Trang chủ. Bản làm ở đây không làm thay đổi các bài Practice.</small></form>';
 login.classList.remove('hidden');root.classList.add('hidden');
 document.getElementById('identity-form').addEventListener('submit',e=>{
   e.preventDefault();const name=document.getElementById('student-name').value.trim().replace(/\s+/g,' '),className=document.getElementById('student-class').value;
   if(!name||!CLASSES.includes(className))return;
   student={name,className};
   try{localStorage.setItem(KEY_STUDENT,JSON.stringify(student));}catch(e){}
   login.classList.add('hidden');root.classList.remove('hidden');run();
 });
}
function htmlPage(){
 const m=mode==='guided',title='Luyện dịch Việt → Anh · Cấu trúc Writing Task 2';
 return '<section class="hero"><span class="ey">'+esc(subject.category||'WRITING TASK 1 · PROCESS')+' · KIẾN THỨC BỔ TRỢ</span><h1>'+esc(subject.title)+' · '+(unitMode?'Bài '+String(unit).padStart(2,'0')+' / 10':title)+'</h1><p>'+esc(m?'Vận dụng cấu trúc vào câu dịch Việt → Anh với từ vựng gợi ý.':'Viết câu theo các công đoạn và sử dụng từ vựng gợi ý.')+'</p><div class="tags"><span class="tag">'+tasks.length+' câu</span><span class="tag">'+esc(subject.vi)+'</span><span class="tag">Lưu nháp trên thiết bị</span><span class="tag" id="student-chip">'+esc(student.name)+' · '+esc(student.className)+'</span></div></section><div class="workarea"><aside class="sidebar"><div class="sidehead">DANH SÁCH CÂU · <span id="total-progress">0/'+tasks.length+'</span></div><nav id="question-nav" class="lesson-nav"></nav></aside><section class="workspace"><div class="workhead"><div><div class="ey">'+(unitMode?'BÀI '+String(unit).padStart(2,'0')+' · LUYỆN DỊCH':m?'BÀI 01 · GUIDED TRANSLATION':'BÀI 02 · SENTENCE CONSTRUCTION')+'</div><h2 id="question-title"></h2></div><span id="review-progress" class="counter"></span></div><div id="question-body"></div><label for="student-answer">'+(m?'Bản dịch tiếng Anh':'Câu tiếng Anh hoàn chỉnh')+'</label><textarea id="student-answer" spellcheck="true" placeholder="'+(m?'Viết câu dịch tiếng Anh tại đây...':'Dựa vào các bước, tự viết thành một hoặc hai câu hoàn chỉnh...')+'"></textarea><div class="actions"><button class="btn" type="button" id="check-answer">Chấm & chữa câu viết</button><button class="btn secondary" type="button" id="show-hint">Gợi ý cách viết</button><button class="btn ghost" type="button" id="clear-answer">Làm lại câu này</button></div><div id="hint-panel" class="scaffold hidden"></div><div id="feedback" class="feedback sc-process-unified-result hidden"><div id="structure-feedback"></div><div id="language-feedback" class="sc-proof-result" data-sc-compact-proof="1" hidden></div><details id="reference-panel" class="sc-process-reference"><summary>Câu tham khảo</summary><p id="reference-text"></p></details></div><div class="actions" style="margin-top:25px"><button class="btn secondary" type="button" id="prev">← Câu trước</button><span class="spacer"></span><button class="btn secondary" type="button" id="next">Câu tiếp →</button></div></section></div>';
}
function formatQuestion(i){
 const t=tasks[i];
 const vocab=Array.isArray(t.vocabulary)?t.vocabulary:[];
 let h=(t.topic?'<div class="source-pill">Chủ đề: <strong>'+esc(t.topic)+'</strong></div>':'')
   +'<div class="formulabox">'+esc(t.structure)+'</div>';
 if(mode==='guided'){
  h+='<div class="stage"><div class="stage-title">Giải thích cấu trúc</div><p>'+esc(t.explanation||'')+'</p></div>'
    +'<div class="stage"><div class="stage-title">Ví dụ tiếng Anh</div><div class="example">'+esc(t.example||'')+'</div></div>'
    +'<div class="stage"><div class="stage-title">Câu cần dịch Việt → Anh</div><p class="prompt">'+esc(t.prompt)+'</p></div>';
 }else{
  h+='<div class="stage"><div class="stage-title">Các bước cần chuyển thành câu</div><ol class="steps">'
   +t.steps.map((step,j)=>'<li><span class="stepnum">'+(j+1)+'</span><span>'+esc(step)+'</span></li>').join('')
   +'</ol></div><div class="stage"><div class="stage-title">Yêu cầu</div>'
   +'<p class="prompt">Viết câu hoàn chỉnh bằng cấu trúc trên và giữ đúng thứ tự các công đoạn.</p></div>';
 }
 if(vocab.length){
  h+='<div class="vocab-hints"><div class="stage-title">TỪ VỰNG GỢI Ý</div><div class="vocab-hints-list">'
   +vocab.map(v=>'<span class="vocab-hint"><strong>'+esc(v[0])+'</strong><span>'+esc(v[1])+'</span></span>').join('')
   +'</div></div>';
 }
 return h;
}
function hintFor(t){
 if(mode==='guided')return '<strong>Gợi ý 4 bước</strong><ol><li>Xác định quan hệ ý nghĩa: nhượng bộ, nguyên nhân, kết quả, mục đích hay điều kiện.</li><li>Chọn chủ ngữ và động từ chính theo nội dung tiếng Việt.</li><li>Áp dụng cấu trúc: <strong>'+esc(t.structure)+'</strong>.</li><li>Soát chính tả, chia động từ, giới từ và dấu câu.</li></ol>';
 return '<strong>Gợi ý 4 bước dựng câu</strong><ol><li>Xác định chủ thể của từng bước (S).</li><li>Chọn động từ và dạng V3 hoặc V(s/es) theo quy trình.</li><li>Nối các bước bằng cấu trúc <strong>'+esc(t.structure)+'</strong>.</li><li>Đọc lại để kiểm tra thứ tự, chủ–vị và ý nghĩa.</li></ol>';
}
function renderNav(){
 const node=document.getElementById('question-nav');
 node.innerHTML=tasks.map((t,i)=>{
  const allowed=!checking&&reachable(i);
  return '<button class="'+(i===active?'active ':'')+(canAdvance(i)?'done':'')+'" type="button" data-q="'+i+'"'+(allowed?'':' disabled aria-disabled="true"')+'>Câu '+String(i+1).padStart(2,'0')+'</button>';
 }).join('');
 node.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
  const index=Number(button.dataset.q);
  if(checking||!reachable(index))return;
  active=index;renderQuestion();
 }));
 document.getElementById('total-progress').textContent=completed()+'/'+tasks.length+' đã viết';
 document.getElementById('review-progress').textContent=reviewed()+'/'+tasks.length+' câu đạt';
}
function checkGrammarCue(t, answer){
 const text=String(answer||'').replace(/\s+/g,' ').trim();
 const key=String(t.structureKey||'').toLowerCase();
 const tests={
  'contribute-to':/\bcontribut(?:e|es|ed|ing)\s+to\b/i,
  'although':/\balthough\b/i,
  'by-ing':/\bby\s+(?:\w+-)?\w+ing\b/i,
  'if':/\bif\b/i,
  'encouraged-to':/\bshould\s+be\s+encouraged\s+to\s+[a-z]/i,
  'likely-to':/\b(?:is|are|was|were)\s+likely\s+to\s+[a-z]/i,
  'one-solution':/\bone\s+possible\s+solution\s+is\s+to\s+[a-z]/i,
  'lead-to':/\b(?:lead|leads|led|leading)\s+to\b/i,
  'despite':/\bdespite\s+(?:the\s+fact\s+that\s+|[a-z])/i,
  'in-spite-of':/\bin\s+spite\s+of\s+[a-z]/i,
  'as-a-result':/\bas\s+a\s+result\b(?!\s+of)/i,
  'therefore':/\btherefore\b/i,
  'thereby':/\bthereby\s+[a-z][a-z-]*ing\b/i,
  'consequently':/\bconsequently\b/i,
  'as-a-result-of':/\bas\s+a\s+result\s+of\s+[a-z]/i,
  'due-to':/\bdue\s+to\s+[a-z]/i,
  'owing-to':/\bowing\s+to\s+[a-z]/i,
  'whereas':/\bwhereas\b/i,
  'while':/\bwhile\b/i,
  'not-only':/\bnot\s+only\b[\s\S]*\bbut\s+also\b/i,
  'so-that':/\bso\s+that\s+[a-z]/i,
  'in-order-to':/\bin\s+order\s+to\s+[a-z]/i,
  'provided-that':/\bprovided\s+that\s+[a-z]/i,
  'unless':/\bunless\b/i,
  'even-though':/\beven\s+though\b/i,
  'rather-than':/\brather\s+than\s+[a-z]/i,
  'which-in-turn':/\bwhich\s+in\s+turn\s+[a-z]/i,
  'by-doing-so':/\bby\s+doing\s+so\b/i,
  'regardless-of':/\bregardless\s+of\s+[a-z]/i,
  'so-as-to':/\bso\s+as\s+to\s+[a-z]/i
 };
 const rule=tests[key];
 if(!text||!/[.!?]?\s*[a-z]/i.test(text))return {label:key,ok:false};
 // Treat an alternative that expresses the SAME target construction as valid;
 // do not require literal word-for-word similarity to the sample answer.
 return {label:key,ok:!!rule&&rule.test(text)};
}
function renderFeedback(){
 const box=document.getElementById('feedback'),current=store[active]||{};
 if(!current.reviewed||!current.proof?.checked){box.classList.add('hidden');return;}
 const task=tasks[active],answer=String(current.answer||'').trim();
 const matched=checkGrammarCue(task,answer)?.ok===true;
 document.getElementById('structure-feedback').innerHTML=
  '<p class="sc-process-status"><strong>Cấu trúc:</strong> <span class="'+(matched?'success-text':'review-text')+'">'+(matched?'✓ Đạt':'△ Chưa đạt')+'</span></p>'
  +(matched?'':'<p class="sc-process-target">Cần dùng: <strong>'+esc(task.structure)+'</strong></p>');
 document.getElementById('reference-text').textContent=task.answer;
 box.classList.remove('hidden');
}
function renderQuestion(){
 const i=active,t=tasks[i];
 document.getElementById('reference-panel').open=false;
 document.getElementById('question-title').textContent='Câu '+String(i+1).padStart(2,'0')+' / '+tasks.length;
 document.getElementById('question-body').innerHTML=formatQuestion(i);
 const input=document.getElementById('student-answer');input.dataset.scModelAnswer=t.answer;input.value=store[i]?.answer||'';
 input.oninput=()=>{store[i]={answer:input.value,reviewed:false,passed:false,proof:null};persist();renderNav();renderFeedback();const lang=document.getElementById('language-feedback');lang.hidden=true;lang.innerHTML='';document.getElementById('reference-panel').open=false;setAccessControls();};
 document.getElementById('hint-panel').classList.add('hidden');document.getElementById('hint-panel').innerHTML=hintFor(t);
 renderNav();renderFeedback();setAccessControls();
 const lang=document.getElementById('language-feedback');
 const prior=store[i]?.proof;
 if(store[i]?.reviewed&&prior?.checked){
  if(window.SmartcomWritingProofreaderAPI?.render){
   window.SmartcomWritingProofreaderAPI.render(lang,input,prior.issues||[],prior.status||'');
  }else{lang.hidden=false;lang.textContent=store[i]?.passed?'Ngữ pháp & chính tả: ✓ Đạt':'Hãy chấm lại câu này.';}
 }else{lang.hidden=true;lang.innerHTML='';}
}
function run(){
 load();
 if(window.SmartcomWritingProofreaderAPI?.inspect){for(let i=0;i<tasks.length;i++){const saved=store[i];if(!saved?.passed||!saved.answer)continue;const issues=window.SmartcomWritingProofreaderAPI.inspect(saved.answer,tasks[i].answer).filter(x=>x.ruleId==='pronoun-antecedent-agreement');if(issues.length){saved.passed=false;saved.proof={checked:true,issues,status:'Cần kiểm tra lại đại từ'};}}persist();}
 root.innerHTML=htmlPage();
 document.getElementById('prev').onclick=()=>{
  if(!checking&&active>0){active--;renderQuestion();window.scrollTo({top:0,behavior:'smooth'});}
 };
 document.getElementById('next').onclick=()=>{
  if(unitMode&&!checking&&active===tasks.length-1&&reviewed()===tasks.length){const dest=new URL(unit<10?'./':'../',location.href);if(unit<10)dest.searchParams.set('lesson',String(unit+1));if(new URLSearchParams(location.search).get('fromPortal')==='1')dest.searchParams.set('fromPortal','1');location.href=dest.href;return;}
  if(!checking&&active<tasks.length-1&&canAdvance(active)&&reachable(active+1)){
   active++;renderQuestion();window.scrollTo({top:0,behavior:'smooth'});
  }
 };
 document.getElementById('clear-answer').onclick=()=>{
  if(checking||!confirm('Làm lại câu này và xoá bản nháp của câu?'))return;
  delete store[active];persist();renderQuestion();document.getElementById('student-answer').focus();
 };
 document.getElementById('show-hint').onclick=()=>document.getElementById('hint-panel').classList.toggle('hidden');
 document.getElementById('check-answer').onclick=async()=>{
  if(checking)return;
  const input=document.getElementById('student-answer'),answer=input.value.trim();
  const button=document.getElementById('check-answer');
  const panel=document.getElementById('feedback'),language=document.getElementById('language-feedback');
  if(!answer){
   panel.classList.remove('hidden');
   document.getElementById('structure-feedback').textContent='Hãy viết câu tiếng Anh trước khi chấm.';
   language.hidden=true;input.focus();return;
  }
  const question=active,original=input.value,task=tasks[question];
  const api=window.SmartcomWritingProofreaderAPI;
  checking=true;
  store[question]={answer:original,reviewed:false,passed:false,proof:null};
  persist();renderNav();setAccessControls();
  panel.classList.remove('hidden');
  document.getElementById('structure-feedback').innerHTML='<p>Đang chấm cấu trúc…</p>';
  language.hidden=false;language.innerHTML='<p>Đang kiểm tra ngữ pháp & chính tả…</p>';
  try{
   if(!api?.check)throw new Error('proofreader unavailable');
   const result=await api.check(input,button,language);
   if(question!==active||input.value!==original||!result?.checked){
    language.hidden=false;language.textContent='Nội dung đã thay đổi. Hãy chấm lại.';
    return;
   }
   const structureOK=checkGrammarCue(task,original)?.ok===true;
   const validIssues=Array.isArray(result.issues)?result.issues:null;
   const passed=structureOK&&validIssues!==null&&validIssues.length===0;
   store[question]={answer:original,reviewed:true,passed,
    proof:{checked:true,issues:validIssues||[],status:result.status||''}};
   persist();renderFeedback();
  }catch(e){
   store[question]={answer:input.value,reviewed:false,passed:false,proof:null};
   persist();panel.classList.remove('hidden');
   document.getElementById('structure-feedback').textContent='Chưa thể hoàn tất kiểm tra.';
   language.hidden=false;language.textContent='Không thể kiểm tra ngữ pháp & chính tả. Hãy thử lại.';
  }finally{
   checking=false;
   renderNav();setAccessControls();
  }
 };
 renderQuestion();
}
if(student){login.classList.add('hidden');root.classList.remove('hidden');run();}else initIdentity();
})();