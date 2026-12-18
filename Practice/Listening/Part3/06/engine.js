(()=>{'use strict';
const $=id=>document.getElementById(id),e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number=Number(document.body.dataset.part),folder=document.body.dataset.folder;
const FIRST=21, LAST=30;
let D={},answers={},done=false,student={},started=Date.now(),seconds=0,clock,segmentEnd=null,hasAudio=false;
const store='SMARTCOM_DICKENS_P3_'+folder,normalize=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function field(n,placeholder='Điền từ'){return '<input class="cam-gap" id="q'+n+'" data-answer="'+n+'" autocomplete="off" spellcheck="false" placeholder="'+placeholder+'" aria-label="Câu '+n+'" value="'+e(answers[n]||'')+'">'}
function withGap(n,txt){const safe=e(txt);return /[.…·_]{2,}/.test(safe)?safe.replace(/[.…·_]{2,}/,field(n)):safe+' '+field(n)}
function row(n,txt){return '<tr id="row'+n+'"><td class="rownum">'+n+'</td><td>'+withGap(n,txt)+'</td></tr>'}
function group(start,end,inst,title,html){return '<section class="cam-group"><div class="cam-group-title"><h3>Questions '+start+'–'+end+'</h3><span class="cam-sub">'+e(title||'')+'</span></div><p class="cam-instruction">'+e(inst)+'</p>'+html+'</section>'}
function table(head,body){return '<table class="cam-table"><thead><tr>'+head.map(x=>'<th>'+e(x)+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>'}
function opt(n,question,options){return '<div id="row'+n+'" class="cam-question"><div class="cam-qhead"><span class="cam-qnumber">'+n+'</span><span>'+e(question)+'</span></div><div class="cam-choice">'+options.map(([k,label])=>'<label><input type="radio" name="a'+n+'" data-answer="'+n+'" value="'+k+'"'+(answers[n]===k?' checked':'')+'><span><b>'+k+'</b> '+e(label)+'</span></label>').join('')+'</div></div>'}
function questionBlock(nums,raw){const lines=raw.split('\n'),items=[];for(const n of nums){let i=lines.findIndex(x=>new RegExp('^\\s*'+n+'\\s+').test(x));if(i<0){items.push(opt(n,'Question '+n,[['A','A'],['B','B'],['C','C']]));continue}const q=lines[i].replace(new RegExp('^\\s*'+n+'\\s+'),'').trim();let options=[];for(let j=i+1;j<lines.length;j++){let x=lines[j].trim();if(/^\d{1,2}\s+/.test(x))break;let m=x.match(/^([A-C])\s+(.+)$/);if(m)options.push([m[1],m[2]]);else if(options.length&&x&&!/^Questions?/.test(x))options[options.length-1][1]+=' '+x;}items.push(opt(n,q,options.length?options:[['A','A'],['B','B'],['C','C']]))}return items.join('')}
function letter(n,desc,options){return '<tr id="row'+n+'" class="cam-matching-row"><td class="rownum">'+n+'</td><td><div class="cam-matching-answer"><span>'+e(desc)+'</span><select id="q'+n+'" data-answer="'+n+'" class="cam-gap" aria-label="Chọn đáp án câu '+n+'"><option value="">Chọn</option>'+options.map(a=>'<option value="'+a+'"'+(answers[n]===a?' selected':'')+'>'+a+'</option>').join('')+'</select></div></td></tr>'}
function choicePair(start,description,choices){
 const next=start+1;
 const current=new Set([answers[start],answers[next]].filter(Boolean));
 return '<div class="cam-pair-group" id="pair'+start+'" role="group" aria-label="Questions '+start+' and '+next+'">'+
 '<h4>Questions '+start+' and '+next+'</h4>'+
 '<p class="cam-instruction"><em>Choose TWO letters, A–E.</em></p>'+
 '<p class="cam-pair-prompt">'+e(description)+'</p>'+
 '<div class="cam-pair-options">'+choices.map(([letter,label])=>
  '<label class="cam-pair-option"><input type="checkbox" class="cam-pair-checkbox" data-pair="'+start+'" value="'+letter+'"'+(current.has(letter)?' checked':'')+'><span class="cam-pair-letter">'+letter+'</span><span>'+e(label)+'</span></label>'
 ).join('')+'</div>'+
 '<p class="cam-pair-hint" id="pairHint'+start+'">Chọn tối đa 2 đáp án</p>'+
 '</div>';
}
function syncPair(start,changed){
 const root=$('pair'+start);if(!root)return;
 const boxes=[...root.querySelectorAll('.cam-pair-checkbox')];
 let chosen=boxes.filter(x=>x.checked);
 if(chosen.length>2){if(changed)changed.checked=false;chosen=boxes.filter(x=>x.checked)}
 answers[start]=chosen[0]?.value||'';
 answers[start+1]=chosen[1]?.value||'';
 const hint=$('pairHint'+start);
 if(hint)hint.textContent=chosen.length+'/2 đáp án đã chọn';
 localStorage.setItem(store+'_answers',JSON.stringify(answers));
 updateProgress();
}
function renderQuestions(){
 const p1=D.pairQuestions[0],p2=D.pairQuestions[1],matching=D.matching;
 let html=choicePair(21,p1.question,p1.choices);
 html+=choicePair(23,p2.question,p2.choices);
 html+=group(25,30,'Choose SIX answers from the box and select the correct letter, A–H, for Questions 25–30.','Novels and selected topics',
 '<div class="cam-note"><h4>Topics</h4><div class="cam-comments-grid">'+matching.choices.map(([k,t])=>'<p><b>'+k+'</b> '+e(t)+'</p>').join('')+'</div><h4>Novels</h4><table class="cam-table"><tbody>'+Object.entries(D.items).map(([n,t])=>letter(Number(n),t,matching.choices.map(x=>x[0]))).join('')+'</tbody></table></div>');
 $('questionsRoot').innerHTML=html;
 $('nav').innerHTML=Array.from({length:10},(_,i)=>{const n=21+i;return '<button id="nav'+n+'" type="button" data-nav="'+n+'">'+n+'</button>'}).join('')+'<button class="nav-submit" id="footerSubmit">Nộp bài</button>';
 $('footerSubmit').addEventListener('click',submit);
}
function formatAudio(seconds){const n=Math.max(0,Math.floor(Number(seconds)||0));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function syncAudioControls(){
 const player=$('player'),duration=Number.isFinite(player.duration)?player.duration:0;
 $('audioPlay').textContent=player.paused?'▶ Phát':'Ⅱ Tạm dừng';
 $('audioTime').textContent=formatAudio(player.currentTime)+' / '+formatAudio(duration);
 $('audioSeek').value=duration?Math.min(100,100*player.currentTime/duration):0;
 $('audioSpeed').value=String(player.playbackRate);
}
function initAudio(){
 const audioUpload=null;
 if(audioUpload)audioUpload.addEventListener('change',()=>{
  const file=audioUpload.files?.[0];if(!file)return;
  if(window.__localAudioUrl)URL.revokeObjectURL(window.__localAudioUrl);
  window.__localAudioUrl=URL.createObjectURL(file);
  $('player').src=window.__localAudioUrl;
  $('player').load();$('audioStatus').textContent='Đã tải audio từ thiết bị: '+file.name;
 });

 const player=$('player');
 player.src=D.audio;
 player.playbackRate=1;
 const sync=()=>syncAudioControls();
 player.addEventListener('loadedmetadata',()=>{hasAudio=true;$('audioStatus').textContent='Sẵn sàng luyện nghe';sync()});
 player.addEventListener('canplay',()=>{hasAudio=true;$('audioStatus').textContent='Sẵn sàng luyện nghe'});
 player.addEventListener('error',()=>{hasAudio=false;$('audioStatus').textContent='Không tải được audio nội bộ. Kiểm tra file audio.mp3 của bài.';sync()});
 player.addEventListener('timeupdate',()=>{if(segmentEnd!==null&&player.currentTime>=segmentEnd){player.pause();segmentEnd=null}sync()});
 player.addEventListener('play',sync);
 player.addEventListener('pause',sync);
 player.addEventListener('durationchange',sync);
 $('audioPlay').addEventListener('click',()=>{segmentEnd=null;if(player.paused)player.play().catch(()=>{$('audioStatus').textContent='Không thể phát audio hiện tại.'});else player.pause()});
 $('audioBack').addEventListener('click',()=>{if(!Number.isFinite(player.duration))return;segmentEnd=null;player.currentTime=Math.max(0,player.currentTime-10);sync()});
 $('audioForward').addEventListener('click',()=>{if(!Number.isFinite(player.duration))return;segmentEnd=null;player.currentTime=Math.min(player.duration,player.currentTime+10);sync()});
 $('audioSeek').addEventListener('input',v=>{if(!Number.isFinite(player.duration))return;segmentEnd=null;player.currentTime=Number(v.target.value)*player.duration/100;sync()});
 $('audioSpeed').addEventListener('change',v=>{player.playbackRate=Number(v.target.value)||1;sync()});
 sync();
}
function updateProgress(){let n=0;for(let i=FIRST;i<=LAST;i++){let answer=answers[i];const filled=Boolean(String(answer||'').trim());$('nav'+i)?.classList.toggle('is-answered',filled);if(filled)n++}$('progressText').textContent=n+'/10 câu đã trả lời';$('progressBar').style.width=(n*10)+'%'}
function acceptable(n){return String(D.answers[n]||'').split(/\s*\/\s*/).map(normalize)}
function correct(n){if(n===21||n===22||n===23||n===24){const a=n<=22?21:23,b=a+1;const chosen=[normalize(answers[a]),normalize(answers[b])].filter(Boolean).sort();const key=[normalize(D.answers[a]),normalize(D.answers[b])].sort();return chosen.length===2&&chosen[0]===key[0]&&chosen[1]===key[1]}return acceptable(n).includes(normalize(answers[n]||''))}
function relevant(n){
 const key=D.evidence?.[n];const lines=D.transcript.split(/\n+/).filter(Boolean);
 const matchIndex=lines.findIndex(t=>t.includes('(Q'+n+')')||t.includes('(Q'+n+'&Q'+(n+1)+')')||t.includes('(Q'+(n-1)+'&Q'+n+')'));
 return {text:key?.quote||lines[matchIndex]||'',index:Math.max(0,matchIndex),start:key?.start,end:key?.end,why:key?.why||''};
}
function normalizedEvidence(text){
 return String(text||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
}
function evidenceLine(n){
 const transcriptLines=[...document.querySelectorAll('#transcriptText .cue-line')];
 const data=D.evidence?.[n]||{};
 const quote=normalizedEvidence(data.quote);
 // The transcript includes question tags. Match these before fuzzy text matching.
 const tagged=transcriptLines.find(el=>{
  const tags=[...el.textContent.matchAll(/\(Q(\d+)(?:&Q(\d+))?\)/g)];
  return tags.some(match=>Number(match[1])===n||Number(match[2])===n);
 });
 if(quote){
  const tokens=quote.split(' ').filter(w=>w.length>3);
  const scored=transcriptLines.map(el=>{
   const text=normalizedEvidence(el.textContent);
   const matches=tokens.filter(w=>text.includes(w)).length;
   return {el,score:tokens.length?matches/tokens.length:0};
  }).sort((x,y)=>y.score-x.score);
  if(scored[0]?.score>=0.48)return scored[0].el;
 }
 return tagged||transcriptLines[0]||null;
}
function focusEvidence(n){
 const panel=$('transcriptPanel');
 panel.classList.remove('cam-nodisplay');
 panel.open=true;
 const el=evidenceLine(n);
 document.querySelectorAll('#transcriptText .cue-focus').forEach(item=>item.classList.remove('cue-focus'));
 if(el){
  el.classList.add('cue-focus');
  requestAnimationFrame(()=>el.scrollIntoView({behavior:'smooth',block:'center'}));
 }
 return el;
}
function seek(n){
 const player=$('player'),span=D.evidence?.[n];
 if(!span){$('audioStatus').textContent='Chưa có mốc nghe cho câu '+n+'.';return}
 if(!hasAudio && player.readyState<1){
  $('audioStatus').textContent='Audio chưa tải được. Hãy kiểm tra file audio.mp3 trên website.';
  return;
 }
 if(!Number.isFinite(span.start)){
  $('audioStatus').textContent='Đã mở transcript câu '+n+', nhưng chưa có mốc audio tương ứng.';
  return;
 }
 const start=Math.max(0,span.start-3);
 const play=()=>{
  segmentEnd=Number.isFinite(span.end)?Math.min(player.duration||D.durationSeconds,span.end+3):null;
  player.currentTime=Math.min(start,Math.max(0,(player.duration||D.durationSeconds)-1));
  player.play().catch(()=>$('audioStatus').textContent='Không thể phát audio. Kiểm tra kết nối và thử lại.');
  $('audioStatus').textContent='Đang nghe dẫn chứng câu '+n+(span.approximate?' · mốc nghe tham khảo, có thể lệch vài giây':' · '+formatAudio(span.start));
 };
 if(player.readyState>=1)play();
 else player.addEventListener('loadedmetadata',play,{once:true});
}
function transcriptMarkup(){
 const lines=D.transcript.split(/\n+/).filter(Boolean);
 $('transcriptText').innerHTML=lines.map((t,i)=>{
  const tags=[...t.matchAll(/\(Q(\d+)(?:&Q(\d+))?\)/g)].flatMap(m=>[m[1],m[2]].filter(Boolean));
  return '<p class="cue-line" id="transcriptLine'+i+'"'+(tags.length?' data-transcript="'+tags[0]+'" title="Nhấn để nghe đoạn chứa đáp án"':'')+'>'+e(t)+'</p>';
 }).join('');
}
function review(){
 let score=0,out='';
 for(let n=FIRST;n<=LAST;n++){
  const ok=correct(n);if(ok)score++;
  const ev=relevant(n),code=Array.isArray(D.answers[n])?D.answers[n].join(', '):D.answers[n];
  out+='<div class="cam-review" id="review'+n+'"><strong>Câu '+n+'</strong> · <span class="'+(ok?'good':'bad')+'">'+(ok?'✓ Đúng':'✕ Cần sửa')+'</span>'+
  '<div>Đã chọn: '+e(answers[n]||'Chưa trả lời')+' · Đáp án: <strong>'+e(code)+'</strong></div>'+
  '<div style="color:#6B677F">Giải thích: '+e(ev.why)+'</div>'+
  '<button type="button" class="cam-evidence" data-seek="'+n+'" style="display:block;width:100%;text-align:left;cursor:pointer;font:inherit"><b>🔎 Dẫn chứng trong transcript · Nhấn để xem và nghe</b><span style="display:block">'+e(ev.text)+'</span></button></div>';
 }
 $('reviews').innerHTML=out;$('score').textContent='Kết quả: '+score+'/10';$('reviewPanel').classList.remove('cam-nodisplay');$('transcriptPanel').classList.remove('cam-nodisplay');$('transcriptPanel').open=true;
 document.querySelectorAll('[data-answer],.cam-pair-checkbox').forEach(el=>el.disabled=true);$('submit').disabled=true;$('footerSubmit').disabled=true;
}
const RESULT_ENDPOINT='';
async function sendResult(){
 const score=Array.from({length:10},(_,i)=>FIRST+i).filter(n=>correct(n)).length;
 const body=new URLSearchParams({mode:'PRACTICE',name:student.name||'',className:student.className||'',skill:'Listening',practiceType:'Part '+number,practiceId:folder,score:String(score),total:'10',durationSeconds:String(seconds),details:JSON.stringify({title:D.title,source:'Listening Section '+number,answers,correctAnswers:D.answers,questions:FIRST+'–'+LAST}),submittedAt:new Date().toISOString()});
 try{await fetch(RESULT_ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},body:body.toString()})}catch(error){console.warn('Không thể gửi kết quả Listening Practice:',error)}
}
function submit(){if(done)return;if(!confirm('Nộp bài và xem đáp án, giải thích?'))return;done=true;clearInterval(clock);$('player').pause();review();localStorage.setItem(store+'_done','1');window.dispatchEvent(new CustomEvent('sc:attempt-completed',{detail:{kind:'Practice',skill:'Listening',title:D.title||'Listening Part '+number,exerciseId:location.pathname,path:location.pathname,score:Array.from({length:10},(_,i)=>FIRST+i).filter(n=>correct(n)).length,total:10,durationSeconds:seconds,answers:{...answers},correctAnswers:D.answers,startedAt:new Date(started||Date.now()).toISOString()}}));sendResult();}
function start(){let name=$('studentName').value.trim(),className=$('studentClass').value.trim();if(!name||!className){$('startError').textContent='Vui lòng nhập họ tên và lớp';return}student={name,className};localStorage.setItem('IELTS_PRACTICE_STUDENT',JSON.stringify(student));$('startScreen').classList.add('cam-nodisplay');$('studentInfo').textContent=name+' · '+className;started=Date.now();clock=setInterval(()=>{seconds++;$('timer').textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0')},1000)}
async function main(){try{const r=await fetch('./data.json?v=20261118-evidence03',{cache:'no-store'});if(!r.ok)throw Error('Missing data');D=await r.json();if(!D)throw Error('Missing part');try{answers=JSON.parse(localStorage.getItem(store+'_answers')||'{}')}catch{};$('brand').textContent='🎧 Listening Part '+number+' — 0'+folder;$('heroTitle').textContent='Listening Part '+number+' — Practice 0'+folder;$('heroSub').textContent=D.title+' · Questions '+FIRST+'–'+LAST;renderQuestions();initAudio();transcriptMarkup();updateProgress();const previous=JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null');if(previous){$('studentName').value=previous.name||'';$('studentClass').value=previous.className||'';if(previous.name&&previous.className)start()}
$('startButton').addEventListener('click',start);$('questionsRoot').addEventListener('input',event=>{const el=event.target.closest('[data-answer]');if(!el||done)return;answers[el.dataset.answer]=el.value;localStorage.setItem(store+'_answers',JSON.stringify(answers));updateProgress()});$('questionsRoot').addEventListener('change',event=>{const pair=event.target.closest('.cam-pair-checkbox');if(pair){syncPair(Number(pair.dataset.pair),pair);return}const el=event.target.closest('[data-answer]');if(!el||done)return;answers[el.dataset.answer]=el.value;localStorage.setItem(store+'_answers',JSON.stringify(answers));updateProgress()});$('nav').addEventListener('click',event=>{const n=event.target.closest('[data-nav]')?.dataset.nav;if(n){($(n<=24?'pair'+(Number(n)<=22?21:23):'row'+n))?.scrollIntoView({behavior:'smooth',block:'center'})}});$('submit').addEventListener('click',submit);$('reviews').addEventListener('click',event=>{const n=event.target.closest('[data-seek]')?.dataset.seek;if(n){focusEvidence(Number(n));seek(Number(n))}});$('transcriptText').addEventListener('click',event=>{const n=event.target.closest('[data-transcript]')?.dataset.transcript;if(n&&done){focusEvidence(Number(n));seek(Number(n))}});}catch(err){$('loadError').textContent='Không tải được nội dung bài: '+err.message;console.error(err)}}
main();
})();