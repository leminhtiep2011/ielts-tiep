(()=>{
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id=document.body.dataset.lesson,lesson=window.MAP_LESSONS?.[id];
if(!lesson){$('app').innerHTML='<section class="ml-card"><h2>Không tìm thấy bài tập</h2></section>';return;}
function identity(){try{const u=JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null');return ((u?.name||'guest')+'_'+(u?.className||'')).toLowerCase().replace(/[^a-z0-9_-]+/g,'_')}catch(e){return 'guest'}}
const progressKey='SC_MAP_LABELLING_V1_'+identity();
const all=()=>{try{return JSON.parse(localStorage.getItem(progressKey)||'{}')}catch(e){return {}}};
function saveLesson(s){const p=all();p[id]=s;localStorage.setItem(progressKey,JSON.stringify(p));}
function fresh(){return {phase:1,vocabPlayed:[],answersA:{},answersB:{},mapAnswers:{},verifiedA:false,verifiedB:false,complete:false};}
let states=all(),state=states[id]||fresh(),pendingPick=null;
function persist(){saveLesson(state);}
function speak(text){
 if(!('speechSynthesis' in window)){alert('Trình duyệt này chưa hỗ trợ phát audio. Hãy thử Chrome hoặc Edge.');return;}
 window.speechSynthesis.cancel();
 const clean=String(text).replace(/\.\.\./g,', ').replace(/\s+/g,' ').trim();
 const u=new SpeechSynthesisUtterance(clean);u.lang='en-GB';u.rate=.88;u.pitch=1;
 const voices=window.speechSynthesis.getVoices();
 const v=voices.find(x=>/^en-GB/i.test(x.lang))||voices.find(x=>/^en/i.test(x.lang));if(v)u.voice=v;
 window.speechSynthesis.speak(u);
}
const speaker='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zm-2.5-9v2.06A7 7 0 0 1 14 18.94V21a9 9 0 0 0 0-18z"/></svg>';
function audioButton(text,vocabIndex){return '<button type="button" class="ml-audio" data-audio="'+esc(text)+'" '+(vocabIndex!==undefined?'data-vocab="'+vocabIndex+'"':'')+' aria-label="Phát audio">'+speaker+'</button>'}
function stepBar(){const names=['Từ vựng','Bài tập A','Bài tập B','Map labelling'];return '<div class="ml-progress">'+names.map((n,i)=>'<div class="ml-step '+(state.phase===i+1?'active':state.phase>i+1?'done':'')+'"><b>'+(i+1)+'</b><span>'+n+'</span></div>').join('')+'</div>';}
function base(title,desc,body){$('app').innerHTML='<section class="ml-hero"><div class="ml-eyebrow">LISTENING · MAP LABELLING · BÀI '+id+'</div><h1>'+esc(lesson.title)+'</h1><p class="ml-muted">'+esc(desc)+'</p></section>'+stepBar()+body;}
function actions(nextText,disabled,back){return '<div class="ml-actions">'+(back?'<button class="ml-btn secondary" data-back>← Phần trước</button>':'<span></span>')+'<button class="ml-btn" data-next '+(disabled?'disabled':'')+'>'+nextText+' →</button></div>'}
function renderVocab(){
 const rows=lesson.vocabulary.map((v,i)=>'<tr><td>'+(i+1)+'</td><td><div style="display:flex;align-items:center;gap:9px;flex-wrap:wrap"><span>'+esc(v[0])+'</span>'+audioButton(v[0],i)+'</div></td><td>'+esc(v[1])+'</td></tr>').join('');
 const played=state.vocabPlayed.length,ready=played===lesson.vocabulary.length;
 base('Từ vựng','Giữ nguyên bảng từ vựng; bấm biểu tượng loa cạnh mỗi cụm từ để nghe cách đọc.','<section class="ml-card"><h2>Phase 1 · Vocabulary</h2><p class="ml-muted">'+played+'/'+lesson.vocabulary.length+' từ/cụm từ đã được nghe.</p><div style="overflow-x:auto;margin-top:14px"><table class="ml-table"><thead><tr><th>No.</th><th>Vocabulary</th><th>Nghĩa tiếng Việt</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+actions('Hoàn thành phase 1',!ready,false)+'<p class="ml-feedback '+(ready?'good':'')+'">'+(ready?'Đã nghe đủ toàn bộ từ vựng. Bạn có thể sang Bài tập A.':'Hãy nghe tất cả các mục từ vựng để mở phase tiếp theo.')+'</p></section>');
}
function renderA(){
 const bank=lesson.a.choices.map(c=>'<button type="button" class="ml-draggable" draggable="true" data-drag-letter="'+esc(c[0])+'" data-drag-kind="A"><span class="ml-letter">'+esc(c[0])+'</span><span>'+esc(c[1])+'</span></button>').join('');
 const qs=lesson.a.items.map((it,i)=>'<div class="ml-task-row"><span class="ml-qnum">'+(i+1)+'.</span>'+audioButton(it[0])+'<span class="ml-muted ml-prompt-label">Nghe cụm từ</span><input class="ml-answer '+(state.verifiedA?(state.answersA[i]?.toUpperCase()===it[1]?'correct':'wrong'):'')+'" data-answer="A" data-index="'+i+'" maxlength="1" value="'+esc(state.answersA[i]||'')+'" placeholder="Thả" aria-label="Thả đáp án câu '+(i+1)+'"></div>').join('');
 base('Bài tập A',lesson.a.instruction,'<section class="ml-card"><h2>Phase 2 · Vocabulary Check A</h2><p class="ml-muted">'+esc(lesson.a.instruction)+' Kéo đáp án ở cột bên phải vào ô tương ứng bên trái.</p><div class="ml-match-layout"><section class="ml-match-left"><h3>Audio và ô đáp án</h3>'+qs+'</section><aside class="ml-match-right"><h3>Kéo đáp án vào ô</h3><div class="ml-answer-bank">'+bank+'</div></aside></div><div class="ml-actions"><button class="ml-btn secondary" data-check="A">Kiểm tra đáp án</button><span class="ml-muted">Cần đúng tất cả để mở phase tiếp theo.</span></div><div id="feedback" class="ml-feedback"></div>'+actions('Sang phase 3',!state.verifiedA,true)+'</section>');
}
function renderB(){
 const qs=lesson.b.items.map((it,i)=>'<div class="ml-task-row"><span class="ml-qnum">'+(i+1)+'.</span>'+audioButton(it[0])+'<span class="ml-muted ml-prompt-label">Nghe tình huống</span><input class="ml-answer '+(state.verifiedB?(state.answersB[i]?.toUpperCase()===it[2]?'correct':'wrong'):'')+'" data-answer="B" data-index="'+i+'" maxlength="1" value="'+esc(state.answersB[i]||'')+'" placeholder="Thả" aria-label="Thả đáp án câu '+(i+1)+'"></div>').join('');
 const bank=lesson.b.items.map((it,i)=>'<section class="ml-option-group" data-b-option-group="'+i+'"><b>Câu '+(i+1)+'</b><div class="ml-option-pair">'+it[1].map(o=>'<button type="button" class="ml-draggable ml-draggable-small" draggable="true" data-drag-letter="'+esc(o[0])+'" data-drag-kind="B" data-drag-question="'+i+'"><span class="ml-letter">'+esc(o[0])+'</span><span>'+esc(o[1])+'</span></button>').join('')+'</div><div class="ml-selected-answer" hidden></div></section>').join('');
 base('Bài tập B',lesson.b.instruction,'<section class="ml-card"><h2>Phase 3 · Vocabulary Check B</h2><p class="ml-muted">'+esc(lesson.b.instruction)+' Kéo một trong hai lựa chọn của từng câu ở cột bên phải vào ô tương ứng bên trái.</p><div class="ml-match-layout"><section class="ml-match-left"><h3>Audio và ô đáp án</h3>'+qs+'</section><aside class="ml-match-right"><h3>Đáp án lựa chọn</h3><div class="ml-answer-bank ml-answer-bank-b">'+bank+'</div></aside></div><div class="ml-actions"><button class="ml-btn secondary" data-check="B">Kiểm tra đáp án</button><span class="ml-muted">Cần đúng tất cả để mở Map Labelling.</span></div><div id="feedback" class="ml-feedback"></div>'+actions('Sang phần Map Labelling',!state.verifiedB,true)+'</section>');
}
function formatMapTime(value){const n=Math.max(0,Math.floor(Number(value)||0));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function renderMapReview(){
 const qs=lesson.mapTest.questions.map(q=>{const ev=lesson.mapTest.evidence?.[q[0]];if(!ev)return '';const user=String(state.mapAnswers[q[0]]||'').trim().toUpperCase(),ok=user===ev.answer;return '<article class="ml-review-item"><div class="ml-review-head"><b>Câu '+q[0]+'. '+esc(q[1])+'</b><span class="'+(ok?'ml-review-correct':'ml-review-wrong')+'">'+(ok?'✓ Đúng':'✕ Chưa đúng')+' · Đáp án '+esc(ev.answer)+'</span></div><p><b>Giải thích:</b> '+esc(ev.why)+'</p><blockquote>'+esc(ev.quote)+'</blockquote><div class="ml-review-actions"><span class="ml-review-time">Vị trí audio: '+formatMapTime(ev.start)+'–'+formatMapTime(ev.end)+'</span><button type="button" class="ml-btn secondary" data-seek-map="'+q[0]+'">▶ Nghe đoạn dẫn chứng</button></div></article>';}).join('');
 const score=lesson.mapTest.questions.filter(q=>String(state.mapAnswers[q[0]]||'').trim().toUpperCase()===lesson.mapTest.evidence?.[q[0]]?.answer).length;
 return '<section class="ml-card ml-review-panel"><h2>Đáp án và giải thích</h2><p class="ml-muted">Kết quả: '+score+'/'+lesson.mapTest.questions.length+' câu đúng. Mỗi câu có trích dẫn transcript và nút phát lại đoạn audio chứa dẫn chứng.</p>'+qs+'<div class="ml-actions"><button class="ml-btn secondary" data-return-list>← Quay lại danh sách bài</button></div></section>';
}
function renderMap(){
 const qs=lesson.mapTest.questions.map(q=>'<label class="ml-mapq"><strong>'+q[0]+'.</strong><span>'+esc(q[1])+'</span><input class="ml-answer" data-map-answer="'+q[0]+'" maxlength="1" value="'+esc(state.mapAnswers[q[0]]||'')+'" placeholder="'+lesson.mapTest.letters[0]+'–'+lesson.mapTest.letters.slice(-1)+'" aria-label="Đáp án câu '+q[0]+'"></label>').join('');
 const ready=lesson.mapTest.questions.every(q=>String(state.mapAnswers[q[0]]||'').trim());
 base('Map Labelling','Nghe audio phần thi và nhập chữ cái chỉ vị trí trên sơ đồ.','<section class="ml-card"><h2>Phase 4 · Map Labelling</h2><p class="ml-muted">'+esc(lesson.mapTest.instruction)+'</p><div class="ml-map-audio"><div><b>🎧 '+esc(lesson.audioLabel||'Audio bài nghe')+'</b><p class="ml-muted">Đây là audio đầy đủ của Part 2; phần Map Labelling nằm ở đoạn cuối.</p></div><audio controls preload="metadata" src="'+esc(lesson.audioUrl||'')+'">Trình duyệt không hỗ trợ audio.</audio></div><img class="ml-map" src="'+esc(lesson.map)+'" alt="Sơ đồ '+esc(lesson.mapTest.title)+'"><h3>Nhập đáp án theo sơ đồ</h3><div class="ml-mapanswers">'+qs+'</div><div class="ml-actions"><a class="ml-btn secondary" href="../">← Danh sách bài</a><button class="ml-btn" data-finish '+(!ready?'disabled':'')+'>'+(id==='03'?'Hoàn thành chuỗi bài':'Hoàn thành bài '+id)+'</button></div><p class="ml-feedback '+(ready?'good':'')+'">'+(ready?'Đã điền đủ '+lesson.mapTest.questions.length+' câu. Bấm Hoàn thành để lưu tiến độ.':'Điền đủ các ô đáp án để hoàn thành bài này.')+'</p><p class="ml-mapnote">Lưu ý: Phần map được dùng để luyện xác định vị trí; hệ thống ghi nhận việc hoàn thành khi đã điền đủ đáp án.</p>'+ (state.complete?renderMapReview():'') +'</section>');
}
function render(){if(state.phase===1)renderVocab();else if(state.phase===2)renderA();else if(state.phase===3)renderB();else renderMap();syncAnswerBank();persist();window.scrollTo({top:0,behavior:'smooth'});}
function grade(which){
 const items=which==='A'?lesson.a.items:lesson.b.items,ans=which==='A'?state.answersA:state.answersB;
 let count=0;items.forEach((x,i)=>{if(String(ans[i]||'').trim().toUpperCase()===x[which==='A'?1:2])count++;});
 const ok=count===items.length;
 if(which==='A')state.verifiedA=ok;else state.verifiedB=ok;
 persist();render();
 const box=$('feedback');if(box){box.className='ml-feedback '+(ok?'good':'bad');box.textContent=ok?'Chính xác! '+count+'/'+items.length+' câu đúng.': 'Bạn đúng '+count+'/'+items.length+' câu. Hãy xem lại đáp án và thử lại nhé.';}
}
function syncAnswerBank(){
 document.querySelectorAll('[data-drag-letter]').forEach(choice=>{
  const kind=choice.dataset.dragKind,letter=choice.dataset.dragLetter;
  let used=false;
  if(kind==='A'){
   used=Object.values(state.answersA||{}).some(value=>String(value||'').toUpperCase()===letter);
  }else if(kind==='B'){
   const q=String(choice.dataset.dragQuestion);
   used=String((state.answersB||{})[q]||'').toUpperCase()===letter;
  }
  choice.hidden=used;
  choice.setAttribute('aria-hidden',used?'true':'false');
 });
 syncBSelection();
}
function syncBSelection(){
 document.querySelectorAll('[data-b-option-group]').forEach(group=>{
  const q=Number(group.dataset.bOptionGroup),selected=String(state.answersB?.[q]||'').trim().toUpperCase();
  const option=lesson.b.items[q]?.[1]?.find(o=>String(o[0]).toUpperCase()===selected);
  const marker=group.querySelector('.ml-selected-answer');
  if(marker){
   marker.hidden=!option;
   marker.innerHTML=option?'<span class="ml-selected-label">Đã chọn cho câu '+(q+1)+'</span><span class="ml-selected-option"><span class="ml-letter">'+esc(option[0])+'</span><span>'+esc(option[1])+'</span></span>':'';
  }
 });
}
function placePick(input,pick){
 if(!input||!pick)return;
 const which=input.dataset.answer,index=Number(input.dataset.index);
 if(which!==pick.kind)return;
 if(which==='B'&&Number(pick.question)!==index){
  const f=$('feedback');if(f){f.className='ml-feedback bad';f.textContent='Hãy kéo đáp án vào ô của đúng câu tương ứng.';}
  return;
 }
 input.value=pick.letter;
 input.dispatchEvent(new Event('input',{bubbles:true}));
 if(which==='A')input.classList.add('drop-filled');
 pendingPick=null;
 document.querySelectorAll('.ml-draggable.selected').forEach(x=>x.classList.remove('selected'));
}
$('app').addEventListener('click',ev=>{
 const choice=ev.target.closest('[data-drag-letter]');
 if(choice){
  pendingPick={letter:choice.dataset.dragLetter,kind:choice.dataset.dragKind,question:choice.dataset.dragQuestion};
  document.querySelectorAll('.ml-draggable.selected').forEach(x=>x.classList.remove('selected'));
  choice.classList.add('selected');
  const f=$('feedback');if(f){f.className='ml-feedback';f.textContent='Đã chọn đáp án '+pendingPick.letter+'. Bấm vào ô đáp án tương ứng để đặt vào.';}
  return;
 }
 const target=ev.target.closest('[data-answer]');
 if(target&&pendingPick){placePick(target,pendingPick);return;}
 const play=ev.target.closest('[data-audio]');
 if(play){
  speak(play.dataset.audio);
  if(play.dataset.vocab!==undefined){
   const n=Number(play.dataset.vocab);
   if(!state.vocabPlayed.includes(n))state.vocabPlayed.push(n);
   persist();
   const row=play.closest('tr');
   if(row){const button=row.querySelector('[data-audio]');if(button){button.classList.add('played');button.title='Đã nghe · Bấm để nghe lại';}}
   const count=$('app').querySelector('.ml-card .ml-muted');
   if(count)count.textContent=state.vocabPlayed.length+'/'+lesson.vocabulary.length+' từ/cụm từ đã được nghe.';
   const next=$('app').querySelector('[data-next]');
   if(next&&state.vocabPlayed.length===lesson.vocabulary.length)next.disabled=false;
  }
  return;
 }
 if(ev.target.closest('[data-check="A"]')){grade('A');return;}
 if(ev.target.closest('[data-check="B"]')){grade('B');return;}
 if(ev.target.closest('[data-next]')){if(state.phase===1&&state.vocabPlayed.length===lesson.vocabulary.length)state.phase=2;else if(state.phase===2&&state.verifiedA)state.phase=3;else if(state.phase===3&&state.verifiedB)state.phase=4;render();return;}
 if(ev.target.closest('[data-back]')){state.phase=Math.max(1,state.phase-1);render();return;}
 if(ev.target.closest('[data-finish]')){if(!lesson.mapTest.questions.every(q=>String(state.mapAnswers[q[0]]||'').trim()))return;state.complete=true;persist();render();return;}
 if(ev.target.closest('[data-return-list]')){window.location.href='../';return;}
 const seekButton=ev.target.closest('[data-seek-map]');if(seekButton){const evd=lesson.mapTest.evidence?.[seekButton.dataset.seekMap],player=document.querySelector('.ml-map-audio audio');if(evd&&player){player.currentTime=Math.max(0,evd.start-1.2);player.play().catch(()=>{});const stopAt=evd.end+1.5;const stop=()=>{if(player.currentTime>=stopAt){player.pause();player.removeEventListener('timeupdate',stop);}};player.addEventListener('timeupdate',stop);}return;}
});
$('app').addEventListener('dragstart',ev=>{
 const choice=ev.target.closest('[data-drag-letter]');
 if(!choice||!ev.dataTransfer)return;
 const pick={letter:choice.dataset.dragLetter,kind:choice.dataset.dragKind,question:choice.dataset.dragQuestion};
 ev.dataTransfer.setData('text/plain',JSON.stringify(pick));
 ev.dataTransfer.effectAllowed='copy';
 pendingPick=pick;
});
$('app').addEventListener('dragover',ev=>{
 if(ev.target.closest('[data-answer]')){ev.preventDefault();ev.dataTransfer.dropEffect='copy';}
});
$('app').addEventListener('drop',ev=>{
 const target=ev.target.closest('[data-answer]');
 if(!target)return;
 ev.preventDefault();
 let pick=pendingPick;
 try{pick=JSON.parse(ev.dataTransfer.getData('text/plain'))||pick;}catch(e){}
 placePick(target,pick);
});
$('app').addEventListener('input',ev=>{
 const el=ev.target;
 if(el.matches('[data-answer]')){const which=el.dataset.answer,i=el.dataset.index;const bucket=which==='A'?state.answersA:state.answersB;bucket[i]=el.value.toUpperCase().replace(/[^A-Z]/g,'').slice(0,1);if(which==='A')state.verifiedA=false;else state.verifiedB=false;persist();}
 if(el.matches('[data-map-answer]')){state.mapAnswers[el.dataset.mapAnswer]=el.value.toUpperCase().replace(/[^A-Z]/g,'').slice(0,1);persist();const btn=$('[data-finish]');if(btn)btn.disabled=!lesson.mapTest.questions.every(q=>String(state.mapAnswers[q[0]]||'').trim());}
 syncAnswerBank();
});
render();
})();