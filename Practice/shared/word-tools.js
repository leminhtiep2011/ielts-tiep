/* Shared dictionary and student vocabulary notebook */
(()=>{'use strict';
if(window.__scWordTools)return;window.__scWordTools=true;
const script=document.currentScript,root=new URL('../../',script.src);
const byId=id=>document.getElementById(id);
const isExam=()=>/(?:^|\/)(?:Lis\d+|Read\d+|Wri\d+)(?:\/|$)|\/mock-test\/|\/speaking-mock-test\//i.test(location.pathname)
  ||!!document.querySelector('#testSection:not(.hidden)');
const profile=()=>{try{return JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null')}catch(e){return null}};
const key=()=>{const p=profile();return 'SC_VOCAB_NOTEBOOK_V1_'+(p?.name&&p?.className?(p.name+'|'+p.className).toLowerCase():'guest')};
const load=()=>{try{const v=JSON.parse(localStorage.getItem(key())||'[]');return Array.isArray(v)?v:[]}catch(e){return []}};
const save=list=>{try{localStorage.setItem(key(),JSON.stringify(list));return true}catch(e){return false}};
const norm=w=>String(w||'').normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").trim().replace(/^[^a-z]+|[^a-z]+$/gi,'').replace(/\s+/g,' ').trim();
const validTerm=w=>/^[a-z][a-z' -]{0,99}$/i.test(w)&&w.split(' ').length<=8;
const PHRASES={
 "such as":["chẳng hạn như; ví dụ như","Used to introduce an example.","Sea animals such as dolphins communicate using sound."],
 "for example":["ví dụ như","Used when giving an example.","Some animals, for example owls, hunt at night."],
 "for instance":["ví dụ như","Used to introduce an example.","Some birds, for instance penguins, cannot fly."],
 "as well as":["cũng như; bên cạnh đó","In addition to.","The zoo cares for birds as well as mammals."],
 "rather than":["thay vì","Used to contrast two alternatives.","They walked rather than drove."],
 "in addition to":["ngoài; bên cạnh","As well as.","In addition to fruit, the animal eats insects."],
 "due to":["do; bởi vì","Because of.","The event was delayed due to rain."],
 "according to":["theo; dựa theo","As stated by a source.","According to researchers, bees can recognise colours."],
 "in spite of":["bất chấp; mặc dù","Despite.","In spite of the rain, they continued."],
 "in terms of":["xét về; về mặt","Considering a specific aspect.","The species differ in terms of size."],
 "as a result":["kết quả là","Consequently.","The river dried up. As a result, fish disappeared."],
 "on the other hand":["mặt khác","Introduces a contrasting point.","The trip was long. On the other hand, it was affordable."],
 "take place":["diễn ra; xảy ra","To happen, especially as a planned event.","The conference will take place on Monday."],
 "takes place":["diễn ra; xảy ra","Third-person singular form of take place.","The festival takes place in summer."],
 "took place":["đã diễn ra; đã xảy ra","Past tense of take place.","The event took place last week."],
 "taking place":["đang diễn ra","Continuous form of take place.","The meeting is taking place now."],
 "taken place":["đã diễn ra","Past participle of take place.","Several changes have taken place."],
 "take into account":["cân nhắc; tính đến","To consider something when making a decision.","We must take the weather into account."],
 "make sure":["đảm bảo; chắc chắn","To check that something is true or completed.","Make sure you bring your passport."],
 "as a whole":["nhìn chung; xét tổng thể","Considering all parts together.","The city as a whole is changing."],
 "at least":["ít nhất","Not less than a particular amount.","Drink at least enough water to stay hydrated."],
 "at the same time":["đồng thời; cùng lúc","During the same period.","They learned and worked at the same time."],
 "as soon as":["ngay khi","Immediately after.","Call me as soon as you arrive."],
 "as long as":["miễn là; chừng nào","On the condition that.","You can join as long as you register."],
 "even though":["mặc dù","Despite the fact that.","Even though it rained, we walked."],
 "so that":["để mà; nhằm","For the purpose of.","They left early so that they could arrive on time."],
 "in order to":["để; nhằm","With the aim of.","She practised in order to improve."],
 "because of":["bởi vì; do","As a result of.","The flight was delayed because of fog."],
 "depend on":["phụ thuộc vào","To be determined or influenced by something.","Results depend on the conditions."],
 "depends on":["phụ thuộc vào","Third-person singular form of depend on.","The answer depends on the context."],
 "result in":["dẫn đến; gây ra","To cause an outcome.","Too much heat can result in damage."],
 "lead to":["dẫn đến","To cause or contribute to.","Changes in climate can lead to drought."],
 "leads to":["dẫn đến","Third-person singular form of lead to.","Exercise leads to several benefits."],
 "be made of":["được làm từ","To consist of a material.","The table can be made of wood."],
 "made of":["làm bằng","Consisting of a particular material.","The ring is made of silver."],
 "made from":["làm từ; được chế biến từ","Produced from a material that has been transformed.","Paper is made from wood."],
 "used to":["đã từng; dùng để (tùy ngữ cảnh)","Indicates a past habit or a purpose, depending on context.","I used to read here every day."],
 "be able to":["có thể; có khả năng","To have the ability or opportunity to do something.","You will be able to find it."],
 "pay attention to":["chú ý đến","To focus on something.","Pay attention to the warning signs."],
 "get rid of":["loại bỏ","To remove or dispose of.","They want to get rid of unnecessary waste."],
 "look for":["tìm kiếm","To try to find.","Look for the answer in the text."],
 "look into":["điều tra; xem xét kỹ","To investigate.","Researchers look into the causes."],
 "look forward to":["mong đợi","To anticipate with pleasure.","I look forward to the trip."],
 "point out":["chỉ ra","To draw attention to something.","The guide pointed out a landmark."],
 "turn into":["biến thành","To become something different.","Water can turn into ice."],
 "turn out":["hóa ra; kết quả là","To happen or prove to be a particular way.","The plan turned out well."],
 "come up with":["nghĩ ra; đề xuất","To think of an idea or solution.","They came up with a new plan."],
 "deal with":["xử lý; giải quyết","To take action regarding something.","How do we deal with the problem?"],
 "focus on":["tập trung vào","To give attention to.","The lesson focuses on vocabulary."],
 "focuses on":["tập trung vào","Third-person singular form of focus on.","The article focuses on nature."],
 "be responsible for":["chịu trách nhiệm về","To have a duty or obligation.","The team is responsible for safety."],
 "in contrast":["ngược lại; trái lại","Used to introduce a difference.","In contrast, the second route is shorter."],
 "in contrast to":["trái ngược với","Compared with something different.","In contrast to summer, winter is quiet."],
 "on average":["trung bình","As a typical amount.","On average, the trip lasts an hour."],
 "by contrast":["trái lại","Used to show a difference.","By contrast, the new model is lighter."],
 "for this reason":["vì lý do này","Because of what has just been mentioned.","For this reason, the team left early."],
 "over time":["theo thời gian","Gradually as time passes.","The coastline changes over time."],
 "take advantage of":["tận dụng","To use an opportunity or resource.","Take advantage of the free time."],
 "a wide range of":["nhiều loại; đa dạng","A large variety of.","The museum displays a wide range of objects."],
 "the same as":["giống như","Equal to or identical with.","This design is the same as the original."],
 "similar to":["tương tự như","Resembling something.","The climate is similar to ours."],
 "different from":["khác với","Not the same as.","This species is different from others."],
 "in the long term":["về lâu dài","Over an extended period.","The changes may help in the long term."],
 "in the short term":["trong ngắn hạn","Over a short period.","Costs could rise in the short term."],
 "take care of":["chăm sóc; lo liệu","To look after.","She takes care of her plants."],
 "take a look at":["xem qua; nhìn vào","To examine briefly.","Take a look at the chart."],
 "play a role in":["đóng vai trò trong","To be involved or have an effect in.","Pollinators play a role in ecosystems."],
 "plays a role in":["đóng vai trò trong","Third-person singular of play a role in.","Temperature plays a role in growth."],
 "be known as":["được biết đến như","To be called or recognised as.","The animal is known as a giant panda."],
 "known as":["được gọi là; được biết đến là","Called or recognised as.","It is known as the Red Planet."],
 "take part in":["tham gia vào","To participate.","Students take part in the workshop."],
 "look after":["chăm sóc","To take care of.","The adults look after their young."],
 "look up":["tra cứu","To search for information.","Look up the phrase in a dictionary."],
 "find out":["tìm ra; phát hiện","To discover.","Scientists want to find out why birds migrate."],
 "give up":["từ bỏ","To stop trying.","Do not give up after one mistake."],
 "carry out":["tiến hành; thực hiện","To perform a task.","Scientists carry out experiments."],
 "put off":["trì hoãn","To postpone.","They put off the meeting."],
 "set up":["thiết lập; thành lập","To establish.","The school set up a reading group."],
 "come across":["tình cờ gặp; bắt gặp","To encounter unexpectedly.","I came across a rare insect."],
 "run out of":["hết; cạn kiệt","To have none left.","The hikers ran out of water."],
 "keep up with":["theo kịp","To stay at the same pace.","It is hard to keep up with research."],
 "break down":["hỏng; phân rã; chia nhỏ","To stop working, separate into parts, or become upset.","The vehicle broke down."],
 "piece of cake":["dễ như ăn bánh","Something very easy.","The task was a piece of cake."],
 "once in a blue moon":["rất hiếm khi","Very rarely.","We see them once in a blue moon."],
 "under the weather":["không khỏe trong người","Feeling slightly ill.","She feels under the weather."],
 "a blessing in disguise":["trong cái rủi có cái may","Something that appears bad but proves good.","The delay was a blessing in disguise."]
};
const phraseList=Object.keys(PHRASES).sort((a,b)=>b.length-a.length);

const speak=word=>{if(!('speechSynthesis' in window))return;window.speechSynthesis.cancel();const v=new SpeechSynthesisUtterance(word);v.lang='en-GB';v.rate=.85;window.speechSynthesis.speak(v)};
const css=document.createElement('style');
css.textContent=[
'#sc-word-menu{display:flex;gap:8px;position:fixed;z-index:2147483001;padding:10px;border-radius:15px;background:#fff;box-shadow:0 13px 35px #1a0e4466;border:1px solid #FCE0CA}',
'#sc-word-menu[hidden],#sc-dict-modal[hidden],#sc-dict-shade[hidden]{display:none!important}',
'#sc-word-menu button,#sc-dict-modal button{border:1px solid #FBD6B9;background:#FEF4EE;color:#312C6D;padding:9px 12px;border-radius:10px;font:800 13px system-ui;cursor:pointer}',
'#sc-dict-shade{display:none!important}',
'#sc-dict-modal{position:fixed;z-index:2147483001;top:0;left:0;transform:none;width:min(350px,calc(100vw - 20px));max-height:min(440px,calc(100vh - 20px));overflow:auto;background:white;padding:15px;border-radius:15px;font:13px/1.5 system-ui;color:#221F4B;box-shadow:0 10px 32px #1b0e4733}',
'#sc-dict-modal h2{color:#312C6D;margin:0;font-size:27px}#sc-dict-modal .dict-head{display:flex;justify-content:space-between;align-items:center;gap:12px}',
'#sc-dict-modal .sense{margin:12px 0;border-top:1px solid #FDEADD;padding-top:10px}#sc-dict-modal .sense b{color:#FA7840}',
'#sc-dict-modal .actions{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0}'
].join('');
document.head.append(css);
/* The old floating notebook launcher was retired. Notebook remains available via Foundations in quick navigation. */
const menu=document.createElement('div');menu.id='sc-word-menu';menu.hidden=true;
const lookup=document.createElement('button');lookup.textContent='🔎 Tra từ';
const add=document.createElement('button');add.textContent='📒 Thêm vào sổ tay';
menu.append(lookup,add);document.body.append(menu);
const shade=document.createElement('div');shade.id='sc-dict-shade';shade.hidden=true;document.body.append(shade);
const modal=document.createElement('section');modal.id='sc-dict-modal';modal.hidden=true;document.body.append(modal);
let word='',entry=null,vietnamese='',requestId=0,anchor={x:20,y:20};
const currentPhrase=()=>PHRASES[word]||null;
const dictionaryCache=new Map();
function position(panel){
 const rect=panel.getBoundingClientRect(),width=rect.width||350,height=rect.height||200;
 const x=Math.max(10,Math.min(innerWidth-width-10,anchor.x));
 const y=anchor.y+height+15<innerHeight?anchor.y+8:anchor.y-height-8;
 panel.style.left=x+'px';panel.style.top=Math.max(10,Math.min(innerHeight-height-10,y))+'px';
}
function displayPanel(){modal.hidden=false;shade.hidden=true;position(modal)}
function close(){requestId++;menu.hidden=true;modal.hidden=true;shade.hidden=true}
shade.onclick=close;
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
function buttonEl(text,onClick){const b=document.createElement('button');b.textContent=text;b.onclick=onClick;return b}
function addText(parent,type,value,cls){const el=document.createElement(type);if(cls)el.className=cls;el.textContent=value;parent.append(el);return el}

let toastTimer=0;
function vocabSavedToast(message,ok=true){
 let toast=document.getElementById('sc-vocab-saved-toast');
 if(!toast){toast=document.createElement('div');toast.id='sc-vocab-saved-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');toast.style.cssText='position:fixed;right:18px;bottom:20px;z-index:2147483600;max-width:min(350px,calc(100vw - 36px));border-radius:13px;padding:13px 17px;background:#29255C;color:#fff;font:700 14px/1.5 system-ui;box-shadow:0 12px 30px #26114c40;pointer-events:none';document.body.append(toast)}
 toast.style.background=ok?'#29255C':'#9e2637';toast.textContent=message;toast.hidden=false;
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast.hidden=true},3300);
}
window.scVocabSavedToast=vocabSavedToast;

function saveWord(){
 if(!word)return;
 const list=load();
 const meaning=currentPhrase()?.[1]||entry?.meanings?.[0]?.definitions?.[0]?.definition||'';
 const item={word,meaning:vietnamese||currentPhrase()?.[0]||meaning,phonetic:entry?.phonetic||entry?.phonetics?.find(x=>x.text)?.text||'',partOfSpeech:currentPhrase()?'phrase':entry?.meanings?.[0]?.partOfSpeech||'',example:currentPhrase()?.[2]||entry?.meanings?.[0]?.definitions?.find(x=>x.example)?.example||'',savedAt:new Date().toISOString()};
 const i=list.findIndex(x=>x.word===word);
 if(i<0)list.unshift(item);else list[i]={...list[i],...Object.fromEntries(Object.entries(item).filter(([k,v])=>k==='savedAt'||v))};
 if(save(list)){menu.hidden=true;vocabSavedToast(i<0?'✓ Đã thêm “'+word+'” vào sổ tay.':'✓ “'+word+'” đã có trong sổ tay; đã cập nhật.');if(modal.hidden){modal.replaceChildren();addText(modal,'h2',i<0?'✓ Đã thêm vào sổ tay':'✓ Đã cập nhật từ đã lưu');modal.append(buttonEl('Mở sổ tay',()=>location.href=new URL('Vocabulary-Notebook/',root).href));displayPanel()}else{addText(modal,'p',i<0?'✓ Đã thêm vào sổ tay':'✓ Đã cập nhật từ trong sổ tay');position(modal)}}else vocabSavedToast('Không thể lưu từ trên trình duyệt này.',false);
}
function render(){
 modal.replaceChildren();
 const head=document.createElement('div');head.className='dict-head';addText(head,'h2',word);head.append(buttonEl('×',close));modal.append(head);
 if(!word.includes(' ')||entry?.phonetic)addText(modal,'p',entry?.phonetic||entry?.phonetics?.find(x=>x.text)?.text||'IPA chưa có sẵn');
 if(vietnamese||currentPhrase())addText(modal,'p','🇻🇳 Nghĩa tiếng Việt: '+(currentPhrase()?.[0]||vietnamese));
 const actions=document.createElement('div');actions.className='actions';
 const sounds=(entry?.phonetics||[]).filter(x=>x.audio).slice(0,2);
 sounds.forEach((p,i)=>actions.append(buttonEl('🔊 Phát âm '+(i+1),()=>{const a=new Audio(p.audio.startsWith('//')?'https:'+p.audio:p.audio);a.play().catch(()=>speak(word))})));
 if(!sounds.length)actions.append(buttonEl('🔊 Phát âm',()=>speak(word)));
 actions.append(buttonEl('＋ Lưu vào sổ tay',saveWord));modal.append(actions);
 if(currentPhrase()){const section=document.createElement('div');section.className='sense';addText(section,'b','Phrase / Idiom');addText(section,'p',currentPhrase()[1]);addText(section,'small','Example: '+currentPhrase()[2]);modal.append(section)}
 if(!entry&&!currentPhrase()){addText(modal,'p',vietnamese?'Nghĩa dịch tham khảo; chưa có định nghĩa từ điển cho cụm từ này.':'Chưa tìm được định nghĩa. Có thể lưu vào sổ tay và bổ sung nghĩa sau.');}
 for(const m of (entry?.meanings||[]).slice(0,6)){
  const section=document.createElement('div');section.className='sense';addText(section,'b',m.partOfSpeech||'Meaning');
  (m.definitions||[]).slice(0,4).forEach(d=>{addText(section,'p','• '+d.definition);if(d.example)addText(section,'small','Example: '+d.example)});
  modal.append(section);
 }
 addText(modal,'small',currentPhrase()?'Nghĩa và ví dụ được biên tập cho bài học.':'Nguồn Free Dictionary API / bản dịch tham khảo.');position(modal);
}
async function translatePhrase(text){
 try{
  const response=await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(text.slice(0,220))+'&langpair=en%7Cvi');
  if(response.ok){const json=await response.json();const translated=json?.responseData?.translatedText||'';return translated.toLowerCase()===text.toLowerCase()?'':translated}
 }catch(e){}
 return '';
}
async function fetchMeaning(term,id){
 entry=dictionaryCache.get(term)||null;vietnamese=currentPhrase()?.[0]||'';
 if(!entry){
  try{
   const response=await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(term),{cache:'force-cache'});
   if(response.ok){entry=(await response.json())?.[0]||null;if(entry)dictionaryCache.set(term,entry)}
  }catch(e){}
 }
 if(id!==requestId||term!==word)return false;
 if(!vietnamese){
  const toTranslate=term.includes(' ')?term:entry?.meanings?.[0]?.definitions?.[0]?.definition||term;
  vietnamese=await translatePhrase(toTranslate);
 }
 return id===requestId&&term===word;
}
lookup.onclick=async()=>{
 menu.hidden=true;
 const requested=word,id=++requestId;
 modal.textContent='Đang tra “'+requested+'”…';displayPanel();
 if(currentPhrase()){vietnamese=currentPhrase()[0];entry=null;render();return}
 const ok=await fetchMeaning(requested,id);
 if(ok&&!modal.hidden)render();
};
add.onclick=async()=>{
 const requested=word,id=++requestId;
 menu.hidden=true;
 if(currentPhrase()){vietnamese=currentPhrase()[0];entry=null;saveWord();return}
 modal.textContent='Đang lưu “'+requested+'”…';displayPanel();
 const ok=await fetchMeaning(requested,id);
 if(ok)saveWord();
};

function showTerm(term,range,event){
 const normalized=norm(term);
 if(isExam()||!validTerm(normalized))return;
 requestId++;word=normalized;entry=null;vietnamese='';modal.hidden=true;
 const rect=range?.getBoundingClientRect?.();
 anchor={x:rect?.left??event.clientX??20,y:rect?.bottom??event.clientY??20};
 menu.hidden=false;
 // Guided Listening matches the Reading Library direct dictionary-card interaction.
 // Other pages retain the existing quick action menu.
 if(/\/GuidedListening\/?|\/Practice\/Listening\/FullTest\//i.test(location.pathname))lookup.click();
 else position(menu);
}
function selectedRange(){
 const sel=window.getSelection();return sel?.rangeCount?sel.getRangeAt(0):null;
}
function knownPhraseAt(range){
 if(!range||range.startContainer!==range.endContainer||range.startContainer.nodeType!==Node.TEXT_NODE)return null;
 const node=range.startContainer,text=node.textContent||'';
 for(const phrase of phraseList){
  const lower=text.toLowerCase();
  let from=0;
  while((from=lower.indexOf(phrase,from))!==-1){
   const finish=from+phrase.length;
   const before=from===0||!/[a-z]/.test(lower[from-1]);
   const after=finish===lower.length||!/[a-z]/.test(lower[finish]);
   if(before&&after&&from<=range.startOffset&&finish>=range.endOffset)
    return {phrase,start:from,end:finish};
   from++;
  }
 }
 return null;
}
function handleSelection(event,expand){
 // Silk reserves drag-selected text for the separate Reading Practice annotation menu.
 if(document.body.classList.contains('silk-reading')||document.body.classList.contains('sc-reading-silk-tools'))return;
 if(isExam()||(location.pathname.includes('/Practice/Listening/')&&!location.pathname.includes('/Practice/Listening/FullTest/'))||event.target.closest?.('button,a,input,textarea,select,[contenteditable],[role="button"],#sc-dict-modal,#sc-word-menu'))return;
 const range=selectedRange(),sel=window.getSelection();
 if(!range||!sel)return;
 const selected=norm(sel.toString());
 if(!selected)return;
 if(expand&&!selected.includes(' ')){
  const match=knownPhraseAt(range);
  if(match){
   const next=range.cloneRange();
   next.setStart(range.startContainer,match.start);
   next.setEnd(range.endContainer,match.end);
   sel.removeAllRanges();sel.addRange(next);
   showTerm(match.phrase,next,event);return;
  }
 }
 if(selected.includes(' ')||expand)showTerm(selected,range,event);
}
document.addEventListener('dblclick',e=>handleSelection(e,true));
document.addEventListener('mouseup',e=>{
 if(window.getSelection()?.toString().trim().includes(' '))handleSelection(e,false);
});
document.addEventListener('touchend',e=>{
 if(!window.getSelection()?.toString().trim().includes(' '))return;
 const touch=e.changedTouches?.[0];
 handleSelection({target:e.target,clientX:touch?.clientX||innerWidth/2,clientY:touch?.clientY||innerHeight/2},false);
});

/* Mark words and known expressions in reading passages; the longest known phrase wins. */
const markStyle=document.createElement('style');
markStyle.textContent='.sc-lexeme{display:inline;border-radius:6px;padding:1px 2px;margin:0 -2px;cursor:help;box-decoration-break:clone;-webkit-box-decoration-break:clone;transition:background-color .14s ease,box-shadow .14s ease}.sc-lexeme:hover,.sc-lexeme:focus-visible{background:rgba(250,124,69,.13);box-shadow:inset 0 0 0 1px rgba(250,124,69,.25);outline:none}.sc-lexeme[data-sc-phrase]{border-radius:7px}.sc-lexeme:focus-visible{box-shadow:0 0 0 2px #FB8A59}';
document.head.append(markStyle);
const phrasePattern=new RegExp('(?<![A-Za-z])(?:'+phraseList.map(p=>p.replace(/\s+/g,'\\s+')).join('|')+')(?![A-Za-z])','gi');
function markReadingTerms(container){
 if(!container||(container.dataset.scLexemes==='1'&&container.querySelector('.sc-lexeme')))return;
 container.dataset.scLexemes='1';
 const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(node=>{
  if(!node.parentElement||node.parentElement.closest('a,button,input,select,option,textarea,label,script,style,.sc-lexeme,.note-anchor,mark.user-highlight,[contenteditable],.review,.inline-review'))return;
  const source=node.nodeValue;if(!source||!/[a-z]/i.test(source))return;
  const phraseMatches=[];
  phrasePattern.lastIndex=0;let hit;
  while((hit=phrasePattern.exec(source)))phraseMatches.push({start:hit.index,end:phrasePattern.lastIndex,term:hit[0]});
  const fragment=document.createDocumentFragment();
  const createTerm=(value,phrase)=>{
   const el=document.createElement('span');el.className='sc-lexeme';el.textContent=value;el.dataset.scTerm=norm(value);
   if(phrase)el.dataset.scPhrase='1';el.tabIndex=0;el.title='Nhấp đúp để tra nghĩa';
   return el;
  };
  const splitWords=segment=>{
   const re=/[A-Za-z]+(?:['’\-][A-Za-z]+)*/g;let last=0,m;
   while((m=re.exec(segment))){
    if(m.index>last)fragment.append(document.createTextNode(segment.slice(last,m.index)));
    fragment.append(createTerm(m[0],false));last=re.lastIndex;
   }
   if(last<segment.length)fragment.append(document.createTextNode(segment.slice(last)));
  };
  let cursor=0;phraseMatches.forEach(match=>{
   if(match.start<cursor)return;
   splitWords(source.slice(cursor,match.start));fragment.append(createTerm(source.slice(match.start,match.end),true));cursor=match.end;
  });splitWords(source.slice(cursor));node.replaceWith(fragment);
 });
}
window.scMarkReadingTerms=markReadingTerms;
if(/\/Practice\/Listening\/FullTest\//i.test(location.pathname)){
 for(const id of ['questions','transcript']){
  const root=document.getElementById(id);
  if(!root)continue;
  const update=()=>{if(!root.querySelector('.sc-lexeme'))markReadingTerms(root)};
  update();
  new MutationObserver(update).observe(root,{childList:true});
 }
}
const readingBody=document.getElementById('articleText');
if(readingBody){
 markReadingTerms(readingBody);
 const readingObserver=new MutationObserver(()=>{
  if(readingBody.dataset.scLexemes==='1'&&readingBody.querySelector('.sc-lexeme'))return;
  markReadingTerms(readingBody);
 });
 readingObserver.observe(readingBody,{childList:true});
}
// The Silk Reading exercise uses a single click for dictionary lookup.
// Selecting text with a drag is reserved for the Practice annotation toolbar.
document.addEventListener('click',e=>{
 if(!(document.body.classList.contains('silk-reading')||document.body.classList.contains('sc-reading-silk-tools'))||isExam()||e.detail>1)return;
 const span=e.target.closest?.('#source .sc-lexeme,#passageRoot .sc-lexeme,#questionsSource .sc-lexeme,#questionsRoot .sc-lexeme,#passageHost .sc-lexeme');
 if(!span||e.target.closest?.('mark.user-highlight,.note-anchor'))return;
 if(window.getSelection()?.toString().trim())return;
 const rect=span.getBoundingClientRect();
 e.preventDefault();
 showTerm(span.dataset.scTerm,null,{clientX:rect.left,clientY:rect.bottom});
 if(word)lookup.click();
},true);
document.addEventListener('dblclick',e=>{
 // Double-click remains a supported lookup gesture; Silk prevents its mouseup from opening annotations.
 const span=e.target.closest?.('.sc-lexeme');if(!span||isExam()||(document.body.classList.contains('sc-reading-silk-tools')&&!span.closest('#source,#passageRoot,#questionsSource,#questionsRoot,#passageHost')))return;
 e.preventDefault();e.stopImmediatePropagation();
 const rect=span.getBoundingClientRect();
 showTerm(span.dataset.scTerm,null,{clientX:rect.left,clientY:rect.bottom});
 if(!word)return;
 lookup.click();
},true);
document.addEventListener('keydown',e=>{
 if(e.key!=='Enter')return;const span=e.target.closest?.('.sc-lexeme');if(!span||isExam()||(document.body.classList.contains('sc-reading-silk-tools')&&!span.closest('#source,#passageRoot,#questionsSource,#questionsRoot,#passageHost')))return;
 e.preventDefault();const rect=span.getBoundingClientRect();
 showTerm(span.dataset.scTerm,null,{clientX:rect.left,clientY:rect.bottom});lookup.click();
});

document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target)&&!modal.contains(e.target))close()});
window.addEventListener('scroll',()=>{if(!menu.hidden||!modal.hidden)close()},{passive:true});
const observer=new MutationObserver(()=>{button.hidden=isExam()||location.pathname.includes('/Vocabulary-Notebook/');if(isExam())close()});
observer.observe(document.body,{attributes:true,attributeFilter:['class'],subtree:false});
const testSection=document.getElementById('testSection');if(testSection)observer.observe(testSection,{attributes:true,attributeFilter:['class']});
window.addEventListener('popstate',()=>{button.hidden=isExam()||location.pathname.includes('/Vocabulary-Notebook/');close()});
button.hidden=isExam()||location.pathname.includes('/Vocabulary-Notebook/');
})();