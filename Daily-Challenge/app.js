(()=>{
'use strict';
const $=id=>document.getElementById(id);
const profile=()=>{try{return JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null')}catch{return null}};
const student=profile();
const owner=[student?.name||'guest',student?.className||'guest'].join('|').toLowerCase();
const STORE='SC_DAILY_CHALLENGE_V1_'+owner;
const today=localDate();
const BANK=[
{word:'affordable',pron:'/əˈfɔːdəbl/',pos:'adjective',meaning:'có giá phải chăng',example:'This area offers affordable housing.'},
{word:'allocate',pron:'/ˈæləkeɪt/',pos:'verb',meaning:'phân bổ, cấp phát',example:'The school will allocate more time to reading.'},
{word:'approach',pron:'/əˈprəʊtʃ/',pos:'noun / verb',meaning:'cách tiếp cận; tiếp cận',example:'We need a practical approach to the problem.'},
{word:'assess',pron:'/əˈses/',pos:'verb',meaning:'đánh giá, thẩm định',example:'The teacher will assess each assignment.'},
{word:'beneficial',pron:'/ˌbenɪˈfɪʃəl/',pos:'adjective',meaning:'có lợi, hữu ích',example:'Regular exercise is beneficial to health.'},
{word:'challenge',pron:'/ˈtʃælɪndʒ/',pos:'noun / verb',meaning:'thử thách; thách thức',example:'Learning a new language can be challenging.'},
{word:'consequence',pron:'/ˈkɒnsɪkwəns/',pos:'noun',meaning:'hậu quả, kết quả',example:'Every decision has a consequence.'},
{word:'consume',pron:'/kənˈsjuːm/',pos:'verb',meaning:'tiêu thụ, sử dụng',example:'Households consume a large amount of energy.'},
{word:'decline',pron:'/dɪˈklaɪn/',pos:'verb / noun',meaning:'suy giảm; sự suy giảm',example:'The number of visitors began to decline.'},
{word:'efficient',pron:'/ɪˈfɪʃənt/',pos:'adjective',meaning:'hiệu quả, năng suất',example:'Public transport is an efficient way to travel.'},
{word:'emerge',pron:'/ɪˈmɜːdʒ/',pos:'verb',meaning:'xuất hiện, nổi lên',example:'New opportunities may emerge in the future.'},
{word:'enable',pron:'/ɪˈneɪbəl/',pos:'verb',meaning:'cho phép, tạo điều kiện',example:'Technology can enable people to work remotely.'},
{word:'estimate',pron:'/ˈestɪmeɪt/',pos:'verb / noun',meaning:'ước tính; sự ước tính',example:'Experts estimate that costs will rise.'},
{word:'factor',pron:'/ˈfæktə(r)/',pos:'noun',meaning:'yếu tố, nhân tố',example:'Cost is an important factor for students.'},
{word:'generate',pron:'/ˈdʒenəreɪt/',pos:'verb',meaning:'tạo ra, sinh ra',example:'Solar panels generate clean electricity.'},
{word:'impact',pron:'/ˈɪmpækt/',pos:'noun / verb',meaning:'tác động, ảnh hưởng',example:'The policy had a positive impact on families.'},
{word:'maintain',pron:'/meɪnˈteɪn/',pos:'verb',meaning:'duy trì, bảo dưỡng',example:'It is important to maintain a healthy diet.'},
{word:'obtain',pron:'/əbˈteɪn/',pos:'verb',meaning:'đạt được, thu được',example:'Students can obtain information from reliable sources.'},
{word:'occur',pron:'/əˈkɜː(r)/',pos:'verb',meaning:'xảy ra, diễn ra',example:'The event will occur in the main hall.'},
{word:'participate',pron:'/pɑːˈtɪsɪpeɪt/',pos:'verb',meaning:'tham gia',example:'All students are encouraged to participate.'},
{word:'prevent',pron:'/prɪˈvent/',pos:'verb',meaning:'ngăn chặn, phòng ngừa',example:'Vaccination can help prevent disease.'},
{word:'rely',pron:'/rɪˈlaɪ/',pos:'verb',meaning:'dựa vào, phụ thuộc vào',example:'Many people rely on public transport.'},
{word:'require',pron:'/rɪˈkwaɪə(r)/',pos:'verb',meaning:'yêu cầu, đòi hỏi',example:'The course requires regular practice.'},
{word:'significant',pron:'/sɪɡˈnɪfɪkənt/',pos:'adjective',meaning:'đáng kể, quan trọng',example:'There has been a significant improvement.'},
{word:'similar',pron:'/ˈsɪmələ(r)/',pos:'adjective',meaning:'tương tự, giống nhau',example:'The two studies reached similar conclusions.'},
{word:'source',pron:'/sɔːs/',pos:'noun',meaning:'nguồn, xuất xứ',example:'Use a reliable source for your research.'},
{word:'strategy',pron:'/ˈstrætədʒi/',pos:'noun',meaning:'chiến lược, kế hoạch',example:'The company developed a new marketing strategy.'},
{word:'vary',pron:'/ˈveəri/',pos:'verb',meaning:'thay đổi, khác nhau',example:'Prices vary depending on the season.'},
{word:'widespread',pron:'/ˈwaɪdspred/',pos:'adjective',meaning:'phổ biến, rộng khắp',example:'The change received widespread support.'},
{word:'contribute',pron:'/kənˈtrɪbjuːt/',pos:'verb',meaning:'đóng góp, góp phần',example:'Trees contribute to cleaner air.'},
{word:'demonstrate',pron:'/ˈdemənstreɪt/',pos:'verb',meaning:'chứng minh, minh họa',example:'The results demonstrate the value of early support.'},
{word:'establish',pron:'/ɪˈstæblɪʃ/',pos:'verb',meaning:'thiết lập, thành lập',example:'The university established a research centre.'},
{word:'evident',pron:'/ˈevɪdənt/',pos:'adjective',meaning:'rõ ràng, hiển nhiên',example:'It is evident that the climate is changing.'},
{word:'feature',pron:'/ˈfiːtʃə(r)/',pos:'noun / verb',meaning:'đặc điểm; có, giới thiệu',example:'The report features several case studies.'},
{word:'identify',pron:'/aɪˈdentɪfaɪ/',pos:'verb',meaning:'xác định, nhận diện',example:'Researchers identified three main causes.'},
{word:'indicate',pron:'/ˈɪndɪkeɪt/',pos:'verb',meaning:'chỉ ra, cho thấy',example:'The figures indicate a steady increase.'},
{word:'policy',pron:'/ˈpɒləsi/',pos:'noun',meaning:'chính sách, quy định',example:'The government introduced a new policy.'},
{word:'relevant',pron:'/ˈreləvənt/',pos:'adjective',meaning:'liên quan, thích hợp',example:'Please include only relevant information.'},
{word:'respond',pron:'/rɪˈspɒnd/',pos:'verb',meaning:'phản hồi, đáp lại',example:'The organisation responded quickly to the request.'}
];
function localDate(d=new Date()){const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return y+'-'+m+'-'+day}
function shiftDate(date,delta){const [y,m,d]=date.split('-').map(Number),x=new Date(y,m-1,d);x.setDate(x.getDate()+delta);return localDate(x)}
function dateHash(value){let h=2166136261;for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function shuffle(list,seed){const a=[...list];let x=seed>>>0;for(let i=a.length-1;i>0;i--){x=(Math.imul(x,1664525)+1013904223)>>>0;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function readState(){try{const x=JSON.parse(localStorage.getItem(STORE)||'{}');return {completedDays:Array.isArray(x.completedDays)?x.completedDays:[],results:x.results&&typeof x.results==='object'?x.results:{},knownWords:Array.isArray(x.knownWords)?x.knownWords:[]}}catch{return {completedDays:[],results:{},knownWords:[]}}}
let state=readState();
function saveState(){try{localStorage.setItem(STORE,JSON.stringify(state));return true}catch{return false}}
function dailyPack(){return shuffle(BANK,dateHash(today+'|IELTS-vocab')).slice(0,10)}
const pack=dailyPack();
function notebookWords(){
 if(!student?.name||!student?.className)return [];
 const k='SC_VOCAB_NOTEBOOK_V1_'+(student.name+'|'+student.className).toLowerCase();
 try{const rows=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(rows)?rows.filter(x=>x&&x.word&&x.meaning).map(x=>({word:String(x.word),pron:x.phonetic||'',pos:x.partOfSpeech||'saved word',meaning:String(x.meaning),example:x.example||'Được lưu từ Sổ tay từ vựng.',saved:true})):[]}catch{return []}
}
const flashDeck=(()=>{const extras=notebookWords().filter(x=>!pack.some(y=>y.word.toLowerCase()===x.word.toLowerCase()));return [...pack,...extras].slice(0,20)})();
let flashIndex=0,flashRevealed=false,quizIndex=0,quizScore=0,answered=false,quizRows=[];
const byId=id=>$(id);
function setView(view){['daily-home','flash-view','quiz-view','done-view'].forEach(id=>{const e=$(id);if(e)e.hidden=id!==view});window.scrollTo({top:0,behavior:'smooth'})}
function currentStreak(){
 const done=new Set(state.completedDays),anchor=done.has(today)?today:shiftDate(today,-1);let n=0,d=anchor;
 while(done.has(d)&&n<365){n++;d=shiftDate(d,-1)}return n
}
function renderStreak(){
 const n=currentStreak(),done=state.completedDays.includes(today);
 $('streak-number').innerHTML=n+' <small>ngày</small>';
 $('streak-caption').textContent=done?'Bạn đã hoàn thành thử thách hôm nay!':n?'Đừng bỏ lỡ ngày tiếp theo nhé.':'Bắt đầu chuỗi học tập hôm nay.';
 $('streak-meter-fill').style.width=Math.min(100,n/5*100)+'%';
 $('week-hint').textContent=done?'Hôm nay đã được đánh dấu hoàn thành.':'Hoàn thành Daily Quiz để đánh dấu hôm nay.';
 const box=$('week-days');box.replaceChildren();
 for(let i=4;i>=0;i--){const d=shiftDate(today,-i),isDone=state.completedDays.includes(d),isToday=d===today,el=document.createElement('div');el.className='week-day'+(isDone?' done':'')+(isToday?' today':'');const dayName=new Date(d+'T12:00:00').toLocaleDateString('vi-VN',{weekday:'short'});const mark=document.createElement('span');mark.className='day-mark';mark.textContent=isDone?'✓':isToday?'•':String(new Date(d+'T12:00:00').getDate());const copy=document.createElement('span'),b=document.createElement('b'),sm=document.createElement('small');b.textContent=dayName;sm.textContent=isToday?'Hôm nay':d.slice(5).replace('-','/');copy.append(b,sm);el.append(mark,copy);box.append(el)}
 const result=state.results[today];$('today-best').textContent=result?'Hôm nay: '+result.best+'/'+result.total+' câu đúng':'Chưa làm thử thách hôm nay';
 $('open-quiz').textContent=done?'Ôn lại Daily Quiz →':'Làm Daily Quiz →';
}
function showProfile(){if(student?.name){const name=String(student.name).trim().split(/\s+/).slice(-1)[0];$('student-label').textContent=name+' · '+(student.className||'')}else $('student-label').textContent='Khách · Chưa đăng nhập'}
function speak(word){if(!('speechSynthesis'in window)){return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(word);u.lang='en-GB';u.rate=.88;speechSynthesis.speak(u)}
function renderFlash(){
 const w=flashDeck[flashIndex];if(!w)return;
 $('flash-count').textContent=(flashIndex+1)+' / '+flashDeck.length;
 $('flash-known-count').textContent=state.knownWords.length+' từ đã thuộc';
 $('flash-progress-fill').style.width=((flashIndex+1)/flashDeck.length*100)+'%';
 $('flash-word').textContent=w.word;$('flash-pron').textContent=w.pron||'Nhấn loa để nghe phát âm';$('flash-pos').textContent=w.pos||'vocabulary';
 $('flash-meaning').textContent=w.meaning;$('flash-example').textContent=w.example||'';
 $('flash-card-top').textContent=w.saved?'FROM YOUR NOTEBOOK':'TỪ VỰNG HÔM NAY';
 const known=state.knownWords.includes(w.word.toLowerCase());$('flash-known').textContent=known?'✓ Đã thuộc':'✓ Đã thuộc';
 $('flash-card').classList.toggle('is-revealed',flashRevealed);
 $('flash-meaning').hidden=!flashRevealed;$('flash-example').hidden=!flashRevealed||!w.example;
 $('flash-divider').hidden=!flashRevealed;$('flash-tap-hint').hidden=flashRevealed;
 $('flash-prev').disabled=flashIndex===0;$('flash-next').textContent=flashIndex===flashDeck.length-1?'Hoàn tất ✓':'Tiếp →';
}
function openFlashcards(){flashIndex=0;flashRevealed=false;renderFlash();setView('flash-view')}
function makeQuizRows(){return pack.map((w,i)=>{const wrong=shuffle(BANK.filter(x=>x.word!==w.word&&x.meaning!==w.meaning),dateHash(today+'|'+w.word)).slice(0,3).map(x=>x.meaning);return {word:w,options:shuffle([w.meaning,...wrong],dateHash(today+'|'+w.word+'|options'))}})}
function startQuiz(){quizRows=makeQuizRows();quizIndex=0;quizScore=0;answered=false;renderQuestion();setView('quiz-view')}
function renderQuestion(){
 const row=quizRows[quizIndex];if(!row)return;
 $('quiz-progress-label').textContent='Câu '+(quizIndex+1)+' / '+quizRows.length;
 $('quiz-progress-fill').style.width=(quizIndex/quizRows.length*100)+'%';
 $('quiz-prompt').textContent='“'+row.word.word+'” có nghĩa là gì?';
 $('quiz-example').textContent='Chọn nghĩa tiếng Việt phù hợp nhất.';
 $('quiz-topic').textContent=row.word.pos.toUpperCase()+' · VOCABULARY';
 $('quiz-score-live').textContent='Đúng: '+quizScore;
 $('quiz-options').replaceChildren();$('quiz-feedback').hidden=true;$('quiz-next').disabled=true;$('quiz-next').textContent=quizIndex===quizRows.length-1?'Xem kết quả →':'Câu tiếp theo →';answered=false;
 row.options.forEach(option=>{const b=document.createElement('button');b.type='button';b.className='quiz-option';b.textContent=option;b.addEventListener('click',()=>chooseAnswer(option,b));$('quiz-options').append(b)})
}
function chooseAnswer(option,button){
 if(answered)return;answered=true;const row=quizRows[quizIndex],correct=option===row.word.meaning;if(correct)quizScore++;
 $('quiz-options').querySelectorAll('button').forEach(b=>{b.disabled=true;if(b.textContent===row.word.meaning)b.classList.add('correct');else if(b===button&&!correct)b.classList.add('wrong')});
 $('feedback-title').textContent=correct?'Chính xác! ✓':'Chưa đúng — mình cùng ghi nhớ nhé';
 $('feedback-copy').textContent=row.word.word+' nghĩa là “'+row.word.meaning+'”. Ví dụ: '+row.word.example;
 $('quiz-feedback').hidden=false;$('quiz-next').disabled=false;$('quiz-progress-fill').style.width=((quizIndex+1)/quizRows.length*100)+'%';$('quiz-score-live').textContent='Đúng: '+quizScore
}
function finishQuiz(){
 const old=state.results[today],best=Math.max(Number(old?.best||0),quizScore),result={score:quizScore,best,total:quizRows.length,completedAt:new Date().toISOString()};
 state.results[today]=result;if(!state.completedDays.includes(today))state.completedDays.push(today);state.completedDays=state.completedDays.sort().slice(-400);saveState();renderStreak();
 $('done-score').textContent=quizScore+'/'+quizRows.length;$('done-best').textContent='Điểm tốt nhất hôm nay: '+best+'/'+quizRows.length;
 $('done-message').textContent=quizScore>=8?'Xuất sắc! Bạn đã nắm rất chắc bộ từ hôm nay.':quizScore>=6?'Làm tốt lắm! Hãy dùng Flashcards để củng cố những từ còn nhầm.':'Bạn đã hoàn thành thử thách. Ôn lại Flashcards rồi thử lại để cải thiện điểm nhé.';
 setView('done-view')
}
function nextQuestion(){if(!answered)return;if(quizIndex<quizRows.length-1){quizIndex++;renderQuestion()}else finishQuiz()}
$('open-flashcards').addEventListener('click',openFlashcards);$('open-quiz').addEventListener('click',startQuiz);
$('flash-card').addEventListener('click',()=>{flashRevealed=!flashRevealed;renderFlash()});
$('flash-speak').addEventListener('click',()=>speak(flashDeck[flashIndex]?.word||''));
$('flash-prev').addEventListener('click',()=>{flashIndex=Math.max(0,flashIndex-1);flashRevealed=false;renderFlash()});
$('flash-next').addEventListener('click',()=>{if(flashIndex===flashDeck.length-1){setView('daily-home');return}flashIndex++;flashRevealed=false;renderFlash()});
$('flash-known').addEventListener('click',()=>{const w=flashDeck[flashIndex]?.word?.toLowerCase();if(w&&!state.knownWords.includes(w)){state.knownWords.push(w);saveState()}renderFlash()});
$('quiz-next').addEventListener('click',nextQuestion);
document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>setView('daily-home')));
$('finish-home').addEventListener('click',()=>setView('daily-home'));
$('review-answers').addEventListener('click',openFlashcards);
$('today-date').textContent=new Date(today+'T12:00:00').toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
showProfile();renderStreak();
})();