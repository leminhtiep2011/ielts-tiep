(function(){
'use strict';
// Reuse Tiep's detailed proofreader only when the learner requests a check.
document.body.dataset.scProofAfterBodyOnly='1';
const PAGE=document.body.dataset;
const kind=PAGE.processKind, mode=PAGE.processMode;
const entries=window.SC_FOUNDATION_PROCESS_DATA||{};
const subject=entries[kind], tasks=subject&&(mode==='guided'?subject.guided:subject.construction);
if(!tasks){document.getElementById('work-root').textContent='Không tìm thấy học liệu của dạng bài này.';return;}
const CLASSES=['XD25A02.1','XD25A02.2','XD26A03.1','SS26.1','SS25A01.1','SS25IE2','OP.AD.07','OP.ESS.11','TEST'];
const KEY_STUDENT='IELTS_PRACTICE_STUDENT';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const root=document.getElementById('work-root'), login=document.getElementById('student-login');
let student=null,store={},active=0;
try{const v=JSON.parse(localStorage.getItem(KEY_STUDENT)||'null');if(v&&String(v.name||'').trim()&&CLASSES.includes(v.className))student={name:String(v.name).trim(),className:v.className};}catch(e){}
function storeKey(){const version=['linear','cyclical','life'].includes(kind)?'V3':'V1';return 'SC_FOUNDATIONS_WRITING_PROCESS_'+version+'__'+kind+'__'+mode+'__'+encodeURIComponent(student.name.trim().toLowerCase()+'|'+student.className);}
function persist(){try{localStorage.setItem(storeKey(),JSON.stringify(store));}catch(e){}}
function load(){try{store=JSON.parse(localStorage.getItem(storeKey())||'{}')||{};}catch(e){store={};}}
function completed(){return tasks.filter((t,i)=>Boolean(String(store[i]?.answer||'').trim())).length;}
function reviewed(){return tasks.filter((t,i)=>Boolean(store[i]?.reviewed)).length;}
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
 const m=mode==='guided',title=m?'Luyện dịch Việt → Anh':'Luyện viết câu từ các bước';
 return '<section class="hero"><span class="ey">'+esc(subject.category||'WRITING TASK 1 · PROCESS')+' · KIẾN THỨC BỔ TRỢ</span><h1>'+esc(subject.title)+' · '+title+'</h1><p>'+esc(m?'Vận dụng cấu trúc vào câu dịch Việt → Anh với từ vựng gợi ý.':'Viết câu theo các công đoạn và sử dụng từ vựng gợi ý.')+'</p><div class="tags"><span class="tag">'+tasks.length+' câu</span><span class="tag">'+esc(subject.vi)+'</span><span class="tag">Lưu nháp trên thiết bị</span><span class="tag" id="student-chip">'+esc(student.name)+' · '+esc(student.className)+'</span></div></section><div class="workarea"><aside class="sidebar"><div class="sidehead">DANH SÁCH CÂU · <span id="total-progress">0/'+tasks.length+'</span></div><nav id="question-nav" class="lesson-nav"></nav></aside><section class="workspace"><div class="workhead"><div><div class="ey">'+(m?'BÀI 01 · GUIDED TRANSLATION':'BÀI 02 · SENTENCE CONSTRUCTION')+'</div><h2 id="question-title"></h2></div><span id="review-progress" class="counter"></span></div><div id="question-body"></div><label for="student-answer">'+(m?'Bản dịch tiếng Anh':'Câu tiếng Anh hoàn chỉnh')+'</label><textarea id="student-answer" spellcheck="true" placeholder="'+(m?'Viết câu dịch tiếng Anh tại đây...':'Dựa vào các bước, tự viết thành một hoặc hai câu hoàn chỉnh...')+'"></textarea><div class="actions"><button class="btn" type="button" id="check-answer">Chấm & chữa câu viết</button><button class="btn secondary" type="button" id="show-hint">Gợi ý cách viết</button><button class="btn ghost" type="button" id="clear-answer">Làm lại câu này</button></div><div id="hint-panel" class="scaffold hidden"></div><div id="feedback" class="feedback hidden"></div><div id="language-feedback" class="sc-proof-result" data-sc-compact-proof="1" hidden></div><div class="actions" style="margin-top:25px"><button class="btn secondary" type="button" id="prev">← Câu trước</button><span class="spacer"></span><button class="btn secondary" type="button" id="next">Câu tiếp →</button></div></section></div>';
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
 if(mode==='guided')return '<strong>Gợi ý 4 bước</strong><ol><li>Xác định chủ thể và hành động chính trong câu tiếng Việt.</li><li>Tìm động từ tiếng Anh và chọn chủ động/bị động phù hợp.</li><li>Áp dụng đúng cấu trúc: <strong>'+esc(t.structure)+'</strong>.</li><li>Soát thứ tự công đoạn, nghĩa, giới từ và dấu câu.</li></ol>';
 return '<strong>Gợi ý 4 bước dựng câu</strong><ol><li>Xác định chủ thể của từng bước (S).</li><li>Chọn động từ và dạng V3 hoặc V(s/es) theo quy trình.</li><li>Nối các bước bằng cấu trúc <strong>'+esc(t.structure)+'</strong>.</li><li>Đọc lại để kiểm tra thứ tự, chủ–vị và ý nghĩa.</li></ol>';
}
function renderNav(){
 const node=document.getElementById('question-nav');
 node.innerHTML=tasks.map((t,i)=>'<button class="'+(i===active?'active ':'')+(store[i]?.reviewed?'done':'')+'" type="button" data-q="'+i+'">Câu '+String(i+1).padStart(2,'0')+'</button>').join('');
 node.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{active=Number(b.dataset.q);renderQuestion();}));
 document.getElementById('total-progress').textContent=completed()+'/'+tasks.length+' đã viết';
 document.getElementById('review-progress').textContent=reviewed()+'/'+tasks.length+' đã đối chiếu';
}

function checkGrammarCue(t, answer){
 const structure=String(t.structure||'').toLowerCase(),text=String(answer||'').trim();
 let rule=null;
 const contains=s=>structure.includes(s);
 if(contains('respectively'))rule=/\baccounted\s+for\b[\s\S]*\brespectively\b/i;
 else if(contains('accounted for'))rule=/\baccounted\s+for\b/i;
 else if(contains('most/least'))rule=/\b(?:most|least)\s+\w+/i;
 else if(contains('twice as high as'))rule=/\btwice\s+as\s+high\s+as\b/i;
 else if(contains('represented'))rule=/\brepresented\b[\s\S]*\bcompared\s+with\b/i;
 else if(contains('similar proportion'))rule=/\bsimilar\s+proportion\s+to\b/i;
 else if(contains('exceeded'))rule=/\bexceeded\b[\s\S]*\bby\b/i;
 else if(contains('replaced by'))rule=/\b(?:was|were)\s+replaced\s+by\b/i;
 else if(contains('demolished'))rule=/\b(?:was|were)\s+demolished\s+to\s+make\s+way\s+for\b/i;
 else if(contains('built to the north'))rule=/\b(?:was|were)\s+built\s+to\s+the\s+north\s+of\b/i;
 else if(contains('converted into'))rule=/\b(?:was|were)\s+converted\s+into\b/i;
 else if(contains('expanded to include'))rule=/\b(?:was|were)\s+expanded\s+to\s+include\b/i;
 else if(contains('remained unchanged'))rule=/\bremained\s+unchanged\b/i;
 else if(contains('connected to'))rule=/\b(?:was|were)\s+connected\b[\s\S]*\bby\b/i;
 else if(contains('relocated from'))rule=/\b(?:was|were)\s+relocated\s+from\b[\s\S]*\bto\b/i;
 else if(contains('after this stage'))rule=/\bafter\s+this\s+stage\b/i;
 else if(contains('after being'))rule=/\bafter\s+being\s+[a-z]+/i;
 else if(contains('before being'))rule=/\bbefore\s+being\s+[a-z]+/i;
 else if(contains('having been'))rule=/\bhaving\s+been\s+[a-z]+/i;
 else if(contains('after which'))rule=/\bafter\s+which\b/i;
 else if(contains('whose'))rule=/\bwhose\b/i;
 else if(contains('where'))rule=/\bwhere\b/i;
 else if(contains('following'))rule=/\bfollowing\b/i;
 else if(contains('during'))rule=/\bduring\b/i;
 else if(contains('through + machine, which'))rule=/\bthrough\b[^.!?]{1,90},\s*which\s+[a-z]/i;
 else if(contains('subsequently'))rule=/\b(?:(?:is|are|was|were)\s+subsequently\s+|subsequently\s+(?:is|are|was|were)\s+)[a-z]+/i;
 else if(contains('begins when'))rule=/\bbegins?\b[^.!?]*\bwhen\b/i;
 else if(contains('begins its life'))rule=/\bbegins?\s+its\s+life\b/i;
 else if(contains('cycle begins again'))rule=/\bcycle\s+begins\s+again\b/i;
 else if(contains('cycle repeats'))rule=/\bcycle\s+repeats\b/i;
 else if(contains('gradually'))rule=/\bgradually\b/i;
 else if(contains('eventually'))rule=/\beventually\b/i;
 else if(contains('hatch'))rule=/\bhatch(?:es|ed)?\s+into\b/i;
 else if(contains('one possible solution'))rule=/\bone\s+possible\s+solution\s+is\s+to\b/i;
 else if(contains('contribute to'))rule=/\bcontribut(?:e|es|ed|ing)\s+to\b/i;
 else if(contains('although'))rule=/\balthough\b/i;
 else if(contains('by + v-ing'))rule=/\bby\s+[a-z]+ing\b/i;
 else if(contains('if +'))rule=/\bif\b/i;
 else if(contains('encouraged to'))rule=/\bencouraged\s+to\b/i;
 else if(contains('likely to'))rule=/\blikely\s+to\b/i;
 else if(contains('lead to'))rule=/\blead\s+to\b/i;
 else if(contains('while'))rule=/\bwhile\b/i;
 else if(contains('once'))rule=/\bonce\b/i;
 else if(contains('after +'))rule=/\bafter\b/i;
 else if(contains('as +'))rule=/\bas\b/i;
 else if(contains('then'))rule=/\b(?:(?:is|are|was|were)\s+then\s+|then\s+(?:is|are|was|were)\s+)[a-z]+/i;
 else if(contains('before'))rule=/\bbefore\b/i;
 return {label:t.structure||'',ok:!!text&&!!rule&&rule.test(text)};
}
function renderFeedback(){
 const box=document.getElementById('feedback'),current=store[active]||{};
 if(!current.reviewed){box.classList.add('hidden');box.innerHTML='';return;}
 const task=tasks[active],answer=String(current.answer||'').trim();
 const cue=checkGrammarCue(task,answer);
 const label=esc(task.structure);
 const found=cue?.ok===true;
 box.innerHTML='<div class="structure-result"><strong>Cấu trúc:</strong> <span class="'+(found?'success-text':'review-text')+'">'+(found?'✓ Đã sử dụng cấu trúc ':'△ Chưa nhận diện cấu trúc ')+'<strong>'+label+'</strong></span></div>'
  +'<div class="model"><strong>Câu tham khảo:</strong><p>'+esc(task.answer)+'</p></div>';
 box.classList.remove('hidden');
}
function renderQuestion(){
 const i=active,t=tasks[i];
 document.getElementById('question-title').textContent='Câu '+String(i+1).padStart(2,'0')+' / '+tasks.length;
 document.getElementById('question-body').innerHTML=formatQuestion(i);
 const input=document.getElementById('student-answer');input.value=store[i]?.answer||'';
 input.oninput=(event)=>{store[i]={answer:input.value,reviewed:false};persist();renderNav();renderFeedback();const lang=document.getElementById('language-feedback');if(event&&!event.isTrusted){lang.hidden=false;lang.textContent='Đã áp dụng gợi ý sửa. Bấm “Chấm & chữa câu viết” để kiểm tra lại.';}else{lang.hidden=true;lang.innerHTML='';}};
 document.getElementById('hint-panel').classList.add('hidden');document.getElementById('hint-panel').innerHTML=hintFor(t);
 document.getElementById('prev').disabled=i===0;
 document.getElementById('next').disabled=i===tasks.length-1;
 renderNav();renderFeedback();const lang=document.getElementById('language-feedback');lang.hidden=true;lang.innerHTML='';
}
function run(){
 load();
 root.innerHTML=htmlPage();
 document.getElementById('prev').onclick=()=>{if(active>0){active--;renderQuestion();window.scrollTo({top:0,behavior:'smooth'});}};
 document.getElementById('next').onclick=()=>{if(active<tasks.length-1){active++;renderQuestion();window.scrollTo({top:0,behavior:'smooth'});}};
 document.getElementById('clear-answer').onclick=()=>{if(!confirm('Làm lại câu này và xoá bản nháp của câu?'))return;delete store[active];persist();renderQuestion();document.getElementById('student-answer').focus();};
 document.getElementById('show-hint').onclick=()=>document.getElementById('hint-panel').classList.toggle('hidden');
 document.getElementById('check-answer').onclick=async()=>{
  const input=document.getElementById('student-answer'),val=input.value.trim(),button=document.getElementById('check-answer');
  if(!val){const b=document.getElementById('feedback');b.innerHTML='<p>Hãy viết câu tiếng Anh trước khi chấm.</p>';b.classList.remove('hidden');input.focus();return;}
  const question=active;
  store[question]={answer:input.value,reviewed:true};persist();renderNav();renderFeedback();
  const language=document.getElementById('language-feedback');
  language.hidden=false;language.innerHTML='<p>Đang kiểm tra ngữ pháp & chính tả…</p>';
  if(window.SmartcomWritingProofreaderAPI?.check){
   await window.SmartcomWritingProofreaderAPI.check(input,button,language);
  }else{
   language.innerHTML='<p>Chưa thể kiểm tra ngữ pháp & chính tả. Hãy tải lại trang và thử lại.</p>';
  }
};
 renderQuestion();
}
if(student){login.classList.add('hidden');root.classList.remove('hidden');run();}else initIdentity();
})();