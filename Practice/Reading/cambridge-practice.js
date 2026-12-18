/* Shared results ledger for standalone practice exercises. */
(()=>{const source=document.currentScript;if(!source||window.SmartcomHistory||document.querySelector('script[data-sc-result-ledger]'))return;
 const tag=document.createElement('script');tag.dataset.scResultLedger='1';
 tag.src=new URL('../shared/attempt-history.js?v=20261126-urlparams-receiver03',source.src).href;
 document.head.appendChild(tag);
})();
/* Universal quick access, including standalone exercise pages. */
(()=>{if(window.__scQuickLoaderQueued||document.getElementById('sc-quick-shell')||document.querySelector('script[data-sc-quick-bootstrap]'))return;const current=document.currentScript;if(!current)return;const loader=document.createElement('script');loader.dataset.scQuickBootstrap='1';loader.src=new URL('../../assets/quick-access-loader.js?v=20261126-results-receiver04',current.src).href;(document.body||document.head).append(loader)})();
/* Cambridge Reading Practice: generic rendering engine. Original passage, prompts and answer key from user-provided PDF. */
(()=>{'use strict';const dataNode=document.getElementById('exercise-data');if(!dataNode)return;
const D=JSON.parse(dataNode.textContent),key='CAM_PRACTICE_'+D.id;
const $=id=>document.getElementById(id);
const VALID_STUDENT_CLASSES=Object.freeze(['XD25A02.1','XD25A02.2','XD26A03.1','SS26.1','SS25A01.1','SS25IE2','OP.AD.07','OP.ESS.11','TEST']);
const canonicalStudentClass=value=>VALID_STUDENT_CLASSES.find(c=>c.toLowerCase()===String(value||'').trim().toLowerCase())||'';
function ensureStudentClassDropdown(){
 const field=$('studentClass');if(!field)return;
 const previous=canonicalStudentClass(field.value);
 const dropdown=field.tagName==='SELECT'?field:document.createElement('select');
 if(dropdown!==field){
  dropdown.id=field.id;dropdown.name=field.name||'className';
  dropdown.className=field.className;field.replaceWith(dropdown);
 }
 dropdown.required=true;dropdown.setAttribute('aria-label','Chọn lớp học');
 dropdown.replaceChildren();
 const promptOption=document.createElement('option');promptOption.value='';promptOption.textContent='Chọn lớp học';dropdown.append(promptOption);
 VALID_STUDENT_CLASSES.forEach(className=>{
  const option=document.createElement('option');option.value=className;option.textContent=className;dropdown.append(option);
 });
 dropdown.value=previous;
}
ensureStudentClassDropdown();
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").replace(/[^a-z0-9]+/g,' ').trim();
let student={name:'',className:''},elapsed=0,started=false,submitted=false,tick=null,answers={},selectedRange=null,selectedZone=null;
const beginning=D.passage===1?1:D.passage===2?14:27,ending=D.passage===3?40:D.passage===2?26:13;
let history=JSON.parse(localStorage.getItem(key+'_answers')||'{}');answers={...history};

document.title=D.title+' | Reading Passage '+D.passage;
$('back').href='../';
$('pageLabel').textContent='Reading Passage '+D.passage+' — Bài '+D.folder;
$('subtitle').textContent=D.title+' · Questions '+beginning+'–'+ending;
$('title').textContent=D.title;
$('guide').innerHTML='<b>▤ Reading Practice · Hướng dẫn:</b> Đồng hồ <b>đếm xuôi</b> · Bôi đen văn bản để <b>highlight</b> hoặc <b>Take note</b> (rê chuột lên đoạn đã ghi chú để xem) · <b>Nhấp từ/cụm từ để tra nghĩa, nghe phát âm và lưu sổ tay</b> để tra nghĩa hoặc lưu sổ tay · Sau khi nộp bài, xem đáp án và giải thích ngay dưới từng câu.';
/* Exact structural classes of the existing The History of Glass template. */
const head=document.querySelector('body > header');
head.className='top';
const headInner=document.createElement('div');
headInner.className='topin';
const headLeft=document.createElement('div');
headLeft.className='left';
const headBrand=document.createElement('div');
headBrand.className='brand';
headBrand.textContent='📖 Reading Passage '+D.passage+' — '+D.folder;
headLeft.append($('back'),headBrand);
headInner.append(headLeft,$('studentInfo'),$('timer'));
head.replaceChildren(headInner);
document.querySelector('.progressWrap')?.classList.add('progress-wrap');
document.querySelector('.progressTrack')?.classList.add('progress');
const leftPane=document.querySelector('.workspace .pane:first-child');
const rightPane=document.querySelector('.workspace .pane:nth-child(2)');
leftPane.classList.add('passage');
rightPane.classList.add('questions');
const passageBody=D.passageText.replace(/^You should spend[^\n]*\n\s*/i,'').trim();
const firstLineBreak=passageBody.indexOf('\n');
const titleLine=passageBody.slice(0,firstLineBreak).trim();
let passageRest=titleLine.toLowerCase()===D.title.trim().toLowerCase()?passageBody.slice(firstLineBreak).trim():passageBody;
if(passageRest.startsWith(D.title))passageRest=passageRest.slice(D.title.length).trim();
function paragraphMarkup(raw){
 let sections=raw.split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);
 if(sections.length===1&&sections[0].length>1800)sections=raw.split(/\n(?=[A-H]\n|[A-H]\s{2,}|[A-Z][^.\n]{0,20}:\s)/);
 return sections.map(p=>{
  const clean=p.replace(/([^\n])\n(?=[^\n])/g,'$1 ').replace(/\s+/g,' ').trim();
  if(/^[A-H]$/.test(clean))return '<div class="paragraph-letter-inline">'+esc(clean)+'</div>';
  const letter=clean.match(/^([A-H])\s+(?=[A-Z])/);
  return '<div class="passage-paragraph" style="padding-left:0">'+(letter?'<strong class="paragraph-prefix">'+letter[1]+'</strong> ':'')+esc(letter?clean.slice(letter[0].length):clean)+'</div>';
 }).join('');
}
const passageRoot=document.createElement('div');
passageRoot.className='content';
passageRoot.innerHTML='<div class="passage-title"><div class="label">Reading Passage '+D.passage+'</div><h2>'+esc(D.title)+'</h2><p>You should spend about 20 minutes on Questions '+beginning+'–'+ending+'.</p></div>';
$('source').classList.add('passageSource');
$('source').innerHTML=paragraphMarkup(passageRest);
passageRoot.append($('source'));
leftPane.replaceChildren(passageRoot);
const questionRoot=document.createElement('div');
questionRoot.className='content';
questionRoot.append($('diagramNotice'),$('questionsSource'),$('answerList'),$('result'));
rightPane.replaceChildren(questionRoot);
$('questionsSource').classList.add('questionSource');
$('questionsSource').replaceChildren();
const rawQuestions=D.questionsText.replace(/\u200b/g,'');
const groups=[...rawQuestions.matchAll(/^Questions?\s+(\d+)(?:\s*(?:[-–]|and)\s*(\d+))?\s*$/gm)];

function questionPrompt(text,num){
 const normalized=text.replace(/\u200b/g,'');
 const lines=normalized.split('\n');
 // Normal IELTS question lines begin with the question number.
 const re=new RegExp('^\\s*'+num+'(?:[.\\s]+)(.*)$');
 let at=lines.findIndex(line=>re.test(line));
 if(at>=0){
  let line=lines[at].replace(re,'$1').trim(),follow=at+1;
  while(follow<lines.length && line.length<900 && lines[follow].trim() &&
    !/^\s*\d{1,2}(?:[\s.…_]|$)/.test(lines[follow]) &&
    !/^\s*[A-H]\s{1,}/.test(lines[follow]) &&
    !/^Questions?\s+\d+/i.test(lines[follow]) &&
    !/^List of (?:Dates|Headings|People|Researchers|Words|Options)/i.test(lines[follow])){
    line+=' '+lines[follow].trim();follow++;
  }
  return line.replace(/\s+/g,' ').slice(0,1000).trim();
 }
 // Some Cambridge notes/summaries embed the number immediately before a blank.
 const inline=new RegExp('(?:^|\\s)'+num+'\\s*[.…·_]{2,}','m');
 const found=inline.exec(normalized);
 if(found){
   const from=normalized.lastIndexOf('\n',found.index);
   const to=normalized.indexOf('\n',found.index+found[0].length);
   return normalized.slice(from<0?0:from+1,to<0?undefined:to).trim()
     .replace(new RegExp('(^|\\s)'+num+'\\s*(?=[.…·_]{2,})'),'$1')
     .replace(/\s+/g,' ').slice(0,1000);
 }
 return '';
}
function answerInput(n,placeholder='Điền từ'){
 return '<input id="q'+n+'" class="inline-answer" data-n="'+n+'" aria-label="Đáp án câu '+n+'" autocomplete="off" spellcheck="false" placeholder="'+placeholder+'" value="'+esc(answers[n]||'')+'">';
}
function optionMarkup(n,choices){
 return '<select id="q'+n+'" class="answer-select choice-dropdown" data-n="'+n+'" aria-label="Câu '+n+'"><option value="">Chọn đáp án</option>'+
 choices.map(value=>'<option value="'+esc(value)+'"'+(norm(answers[n])===norm(value)?' selected':'')+'>'+esc(value)+'</option>').join('')+'</select>';
}

function questionOptionsText(text,n){
 const lines=text.replace(/\u200b/g,'').split('\n');
 const startRe=new RegExp('^\\s*'+n+'[.\\s]+');
 const start=lines.findIndex(line=>startRe.test(line));
 if(start<0)return {};
 const nextNumber=/^\s*\d{1,2}(?:[.\s]+|$)/;
 const opts={};let active='';
 for(let i=start+1;i<lines.length;i++){
  const line=lines[i].trim();
  if(nextNumber.test(line))break;
  const m=line.match(/^([A-H])\s{1,}(.+)$/);
  if(m){active=m[1];opts[active]=m[2].trim();continue}
  if(active&&line&&!/^Questions?\s+/i.test(line))opts[active]+=' '+line;
 }
 return opts;
}
function inlineChoice(n,choices){
 return '<select id="q'+n+'" class="inline-answer inline-choice" data-n="'+n+'" aria-label="Đáp án câu '+n+'"><option value="">Chọn</option>'+
 choices.map(value=>'<option value="'+esc(value)+'"'+(norm(answers[n])===norm(value)?' selected':'')+'>'+esc(value)+'</option>').join('')+'</select>';
}
function questionCard(n,prompt,instruction,groupText){
 const isTfn=/TRUE[\s\S]{0,200}FALSE[\s\S]{0,200}NOT GIVEN/i.test(instruction);
 const isYnn=/YES[\s\S]{0,200}NO[\s\S]{0,200}NOT GIVEN/i.test(instruction);
 const selectType=isTfn?['TRUE','FALSE','NOT GIVEN']:isYnn?['YES','NO','NOT GIVEN']:null;
 let options=null;
 if(!selectType){
  if(/(?:list of headings|correct heading|headings below)/i.test(instruction))options=['i','ii','iii','iv','v','vi','vii','viii','ix'];
  else if(/(?:match each|which (?:paragraph|section)|list of (?:people|scientists|dates|researchers))/i.test(instruction))options=['A','B','C','D','E','F','G','H','I'];
  else if(/(?:choose|write) (?:TWO |THREE )?(?:correct )?letters?|correct letter|list of words/i.test(instruction))options=['A','B','C','D','E','F','G','H'];
 }
 if(D.id==='cam11-test2-p1'&&n===8)prompt=prompt.split(/\bList of Dates\b/i)[0].trim();
 if(options&&/which (?:paragraph|section)/i.test(instruction)){const range=instruction.match(/\b([A-I])\s*[-–]\s*([A-I])\b/);if(range)options=options.filter(x=>x>=range[1]&&x<=range[2]);}
 const escapedPrompt=esc(prompt||'Xem câu hỏi trong phần hướng dẫn của nhóm.');
 // Cambridge transcripts use several gap styles: repeated dots, ellipsis characters,
 // underscores, or a mixture of dots and ellipses.
 const gapPattern=/(?:[.…·_]{2,}(?:\s*[.…·_]{2,})*|_{2,})/;
 const hasBlank=gapPattern.test(prompt);
 const isSentenceEnding=/correct ending|complete each sentence with the correct (?:letter|ending)|match each|list of (?:headings|words)|correct heading/i.test(instruction);
 let body='';
 if(selectType){
  body=escapedPrompt+optionMarkup(n,selectType);
 }else if(hasBlank){
  // Replace the printed gap with the real editable field in the SAME text flow.
  body=escapedPrompt.replace(gapPattern,()=>options?inlineChoice(n,options):answerInput(n));
 }else if(options && isSentenceEnding){
  // Sentence endings have no printed underscores; put the choice immediately
  // after the sentence stem, not on a separate answer row.
  body=escapedPrompt+' '+inlineChoice(n,options);
 }else if(options){
  const descriptions=questionOptionsText(groupText,n);
  if(Object.keys(descriptions).length>=2)options=Object.keys(descriptions);
  body=escapedPrompt+'<div class="answer-options '+(Object.keys(descriptions).length?'answer-options-stacked':'answer-options-letters')+'">'+options.map(value=>
   '<label class="answer-option"><input type="radio" name="answer'+n+'" data-n="'+n+'" value="'+value+'"'+(norm(answers[n])===norm(value)?' checked':'')+'><span><span class="option-letter">'+value+'</span>'+ (descriptions[value]?' '+esc(descriptions[value]):'') +'</span></label>'
  ).join('')+'</div><input type="hidden" id="q'+n+'" value="'+esc(answers[n]||'')+'">';
 }else{
  // Fallback for source questions without a recognizable dotted blank:
  // never create a detached answer row below the sentence.
  body=escapedPrompt+' '+answerInput(n,'Điền từ');
 }
 const typeClass=!selectType&&(!options||isSentenceEnding||hasBlank)?' fill-inline':selectType?' choice-card':'';
 return '<div class="question-card'+typeClass+'" id="row'+n+'"><div class="question-row"><span class="qno">'+n+'</span><div class="qcopy">'+body+'</div></div><div class="review" id="review'+n+'" hidden></div></div>';
}
function neuroaestheticsSummary(){
 const choices=[['A','interpretation'],['B','complexity'],['C','emotions'],['D','movements'],['E','skill'],['F','layout'],['G','concern'],['H','images']];
 const bank='<div class="neuro-word-bank" aria-label="List of Words">'+choices.map(([letter,word])=>
   '<div class="neuro-bank-item"><span>'+letter+'</span><span>'+word+'</span></div>'
 ).join('')+'</div>';
 const blank=n=>'<span class="neuro-inline-gap" id="row'+n+'"><span class="neuro-gap-number">'+n+'</span>'+inlineChoice(n,choices.map(x=>x[0]))+'</span>';
 const reviews=[31,32,33].map(n=>'<div class="review neuro-review" id="review'+n+'" hidden></div>').join('');
 return '<div class="neuro-summary"><h4>Art and the Brain</h4>'+
 '<p>The discipline of neuroaesthetics aims to bring scientific objectivity to the study of art. Neurological studies of the brain, for example, demonstrate the impact which Impressionist paintings have on our '+blank(31)+
 '. Alex Forsythe of the University of Liverpool believes many artists give their works the precise degree of '+blank(32)+
 ' which most appeals to the viewer’s brain. She also observes that pleasing works of art often contain certain repeated '+blank(33)+
 ' which occur frequently in the natural world.</p>'+
 bank+'<div class="neuro-review-list">'+reviews+'</div></div>';
}
function maryDateBank(){
 return '<aside class="ielts-option-bank" aria-label="List of Dates"><div class="option-bank-title">List of Dates</div>'+
 '<div class="date-bank-grid">'+
 [['A','1836'],['E','1971'],['B','1840'],['F','1979'],['C','1965'],['G','1982'],['D','1967']].map(([letter,year])=>
  '<div class="date-bank-item"><strong>'+letter+'</strong><span>'+year+'</span></div>').join('')+
 '</div></aside>';
}
function maryDiagram(){
 const fields=[9,10,11,12,13].map(n=>
  '<label class="diagram-field" id="row'+n+'" for="q'+n+'"><span class="diagram-number">'+n+'</span>'+
  '<input id="q'+n+'" class="inline-answer" data-n="'+n+'" placeholder="Nhập đáp án" autocomplete="off" spellcheck="false" value="'+esc(answers[n]||'')+'"></label>'
 ).join('');
 const reviews=[9,10,11,12,13].map(n=>'<div class="diagram-review" id="review'+n+'" hidden></div>').join('');
 return '<div class="mary-diagram" role="group" aria-label="Raising the hull of the Mary Rose: stages one and two">'+
 '<div class="mary-diagram-title">Raising the hull of the Mary Rose: Stages one and two</div>'+
 '<div class="mary-diagram-canvas"><img class="mary-diagram-image" src="https://ielts-vuive.com/wp-content/uploads/2020/04/boate.png" alt="Sơ đồ Raising the Mary Rose, các vị trí 9–13" loading="lazy" referrerpolicy="no-referrer"></div>'+
 '<div class="diagram-answers-heading">Điền đáp án cho các vị trí trên sơ đồ</div>'+
 '<div class="diagram-answer-grid">'+fields+'</div>'+

 '<div class="mary-review-list">'+reviews+'</div></div>';
}

/* Passage 1: exam-style question presentation, preserving source text and answer IDs. */
function p1Instruction(text){
 const lines=text.split(/\n+/).map(x=>x.trim()).filter(Boolean);
 return '<div class="p1-instruction">'+lines.map(line=>{
 const match=line.match(/^(TRUE|FALSE|NOT GIVEN|YES|NO)\s+(if\b.*)$/i);
 if(match)return '<div class="p1-judgement"><b>'+esc(match[1])+'</b><span>'+esc(match[2])+'</span></div>';
 return '<div>'+esc(line).replace(/\b(?:ONE WORD ONLY|NO MORE THAN (?:ONE|TWO|THREE) WORDS?(?: AND\/OR A NUMBER)?|TWO letters|THREE letters)\b/gi,x=>'<strong>'+x+'</strong>')+'</div>';
 }).join('')+'</div>';
}
function p1HeadingBank(text){
 const lines=text.split(/\n+/).map(x=>x.trim()).filter(Boolean);
 const index=lines.findIndex(x=>/^List of Headings$/i.test(x));
 if(index<0)return null;
 const items=[];
 for(const line of lines.slice(index+1)){
 const m=line.match(/^([ivxlcdm]+)\s+(.+)$/i);
 if(m)items.push([m[1],m[2]]);else if(items.length)break;
 }
 if(!items.length)return null;
 return {instruction:lines.slice(0,index).join('\n'),choices:items.map(x=>x[0]),html:'<aside class="p1-bank" aria-label="List of Headings"><h4>List of Headings</h4>'+items.map(([n,t])=>'<div class="p1-bank-row"><span class="p1-bank-number">'+esc(n)+'</span><span>'+esc(t)+'</span></div>').join('')+'</aside>'};
}
function p1Notes(text,start,end){
 const lines=text.split(/\n+/).map(x=>x.trim()).filter(Boolean);
 const first=lines.findIndex(x=>! /^(?:Complete the notes|Choose |Write your answers|In boxes )/i.test(x));
 if(first<0)return null;
 const prefix=lines.slice(0,first).join('\n'),body=lines.slice(first);
 const gap=/\b(\d{1,2})\s*[.…·_]{2,}/g;
 const seen=[...body.join('\n').matchAll(gap)].map(x=>Number(x[1]));
 if(seen.length!==end-start+1||seen.some((n,i)=>n!==start+i))return null;
 const title=body.shift();if(!title||/^[•-]/.test(title)||/\b\d{1,2}\s*[.…·_]{2,}/.test(title))return null;
 const blocks=[];
 for(const line of body){
 if(/^[•-]\s*/.test(line)){blocks.push({kind:line.startsWith('•')?'bullet':'sub',text:line.replace(/^[•-]\s*/,'')});continue;}
 if(blocks.length&&blocks[blocks.length-1].kind!=='heading'&&(/^[a-z]/.test(line)||/^\d{1,2}\s*[.…·_]{2,}/.test(line))){blocks[blocks.length-1].text+=' '+line;continue;}
 blocks.push({kind:'heading',text:line});
 }
 function fill(line){
 let html='',last=0;
 for(const m of line.matchAll(gap)){
 const n=Number(m[1]);html+=esc(line.slice(last,m.index))+'<span class="p1-gap" id="row'+n+'"><span class="p1-gap-number">'+n+'</span>'+answerInput(n,'answer')+'</span>';last=m.index+m[0].length;
 }return html+esc(line.slice(last));
 }
 const reviews=seen.map(n=>'<div class="review" id="review'+n+'" hidden></div>').join('');
 return {instruction:prefix,html:'<div class="p1-notes"><h4>'+esc(title)+'</h4>'+blocks.map(b=>'<div class="p1-note-'+b.kind+'">'+fill(b.text)+'</div>').join('')+'<div class="p1-note-reviews">'+reviews+'</div></div>'};
}


const multiGroups=[];
function multiChoiceGroup(text,start,end){
 const lines=text.split(/\n+/).map(x=>x.trim()).filter(Boolean);
 const directive=lines.findIndex(x=>/^Choose (?:TWO|THREE) letters\b/i.test(x));
 if(directive<0)return null;
 const first=lines.findIndex(x=>/^[A-H]\s+.+/.test(x));
 if(first<0)return null;
 const options=[];
 for(const line of lines.slice(first)){const m=line.match(/^([A-H])\s+(.+)$/);if(m)options.push([m[1],m[2]]);else if(options.length)options[options.length-1][1]+=' '+line;}
 if(options.length<end-start+1||new Set(options.map(x=>x[0])).size!==options.length)return null;
 const intro=lines.slice(0,first),promptAt=intro.findIndex(x=>/^(?:Which (?:TWO|THREE)\b|On what points\b)/i.test(x));
 if(promptAt<0)return null;
 const prompt=intro.slice(promptAt).join(' '),instruction=intro.slice(0,promptAt).join('\n');
 const group={start,end,prompt,options:options.map(x=>x[0])};multiGroups.push(group);
 const saved=[...new Set(Array.from({length:end-start+1},(_,i)=>answers[start+i]).filter(x=>group.options.includes(x)))];
 for(let n=start;n<=end;n++)answers[n]=saved[n-start]||'';
 const html='<div class="p1-multi-card" data-multi-start="'+start+'" data-multi-end="'+end+'"><div class="p1-multi-prompt">'+esc(prompt)+'</div><div class="p1-multi-count" aria-live="polite">'+saved.length+'/'+(end-start+1)+' selected</div><div class="p1-multi-options">'+options.map(([letter,description])=>'<label class="p1-multi-option"><input type="checkbox" data-multi-choice="'+letter+'" value="'+letter+'"'+(saved.includes(letter)?' checked':'')+'><span class="p1-option-letter">'+letter+'</span><span>'+esc(description)+'</span></label>').join('')+'</div>'+Array.from({length:end-start+1},(_,i)=>{const n=start+i;return '<span id="row'+n+'" class="p1-multi-anchor"><input type="hidden" id="q'+n+'" value="'+esc(answers[n]||'')+'"></span><div class="review" id="review'+n+'" hidden></div>'}).join('')+'</div>';
 return {instruction,html};
}
function syncMulti(card){
 const start=Number(card.dataset.multiStart),end=Number(card.dataset.multiEnd),limit=end-start+1;
 const inputs=[...card.querySelectorAll('[data-multi-choice]')],selected=inputs.filter(x=>x.checked).map(x=>x.value);
 inputs.forEach(x=>x.disabled=submitted||(!x.checked&&selected.length>=limit));
 card.querySelector('.p1-multi-count').textContent=selected.length+'/'+limit+' selected';
 for(let n=start;n<=end;n++){answers[n]=selected[n-start]||'';const el=$('q'+n);if(el)el.value=answers[n];}
}


function p2Summary(text,start,end){
 const lines=text.split(/\n+/).map(x=>x.trim()).filter(Boolean);
 const first=lines.findIndex(x=>!/^(?:Complete the summary|Choose |Write (?:your answers|the correct letters?)|In boxes )/i.test(x));
 if(first<0)return null;
 const instruction=lines.slice(0,first).join('\n'),title=lines[first];
 let body=lines.slice(first+1),bank=[];
 const bankAt=body.findIndex(x=>/^A\s+.+\s+B\s+/.test(x));
 if(bankAt>=0){const bankText=body.slice(bankAt).join(' ');bank=[...bankText.matchAll(/(?:^|\s)([A-H])\s+(.+?)(?=\s+[A-H]\s+|$)/g)].map(m=>[m[1],m[2].trim()]);body=body.slice(0,bankAt);}
 const raw=body.join(' '),gap=/\b(\d{1,2})\s*[.…·_]{2,}/g;
 const found=[...raw.matchAll(gap)].map(m=>Number(m[1]));
 if(found.length!==end-start+1||found.some((n,i)=>n!==start+i))return null;
 if(/list of words/i.test(instruction)&&!bank.length)return null;
 let html='',last=0;
 for(const m of raw.matchAll(gap)){const n=Number(m[1]);html+=esc(raw.slice(last,m.index))+'<span class="p1-gap" id="row'+n+'"><span class="p1-gap-number">'+n+'</span>'+(bank.length?inlineChoice(n,bank.map(x=>x[0])):answerInput(n,'answer'))+'</span>';last=m.index+m[0].length;}
 html+=esc(raw.slice(last));
 const bankHTML=bank.length?'<aside class="p1-bank"><h4>List of words and phrases</h4>'+bank.map(([a,b])=>'<div class="p1-bank-row"><span class="p1-bank-number">'+esc(a)+'</span><span>'+esc(b)+'</span></div>').join('')+'</aside>':'';
 return {instruction,html:'<div class="p1-notes"><h4>'+esc(title)+'</h4><div class="p2-summary-text">'+html+'</div>'+bankHTML+found.map(n=>'<div class="review" id="review'+n+'" hidden></div>').join('')+'</div>'};
}
function p2EndingBank(text){
 const lines=text.split(/\n+/).map(x=>x.trim()).filter(Boolean),at=lines.findIndex(x=>/^A\s+.+/.test(x));
 if(at<0)return null;
 const items=[];for(const line of lines.slice(at)){const m=line.match(/^([A-I])\s+(.+)$/);if(m)items.push([m[1],m[2]]);else if(items.length)items[items.length-1][1]+=' '+line;}
 if(items.length<2)return null;
 return {choices:items.map(x=>x[0]),text:lines.slice(0,at).join('\n'),html:'<aside class="p1-bank"><h4>List of sentence endings</h4>'+items.map(([a,b])=>'<div class="p1-bank-row"><span class="p1-bank-number">'+esc(a)+'</span><span>'+esc(b)+'</span></div>').join('')+'</aside>'};
}


function p3BilingualTable(text,start,end){
 const lines=text.split(/\n+/).filter(x=>x.trim());const at=lines.findIndex(x=>/^\s*Test\s{2,}Findings\s*$/.test(x));if(at<0)return null;
 const instruction=lines.slice(0,at).map(x=>x.trim()).join('\n');
 const rows=[['Observing the 27………… of Russian-English bilingual people when asked to select certain objects','Bilingual people engage both languages simultaneously: a mechanism known as 28…………'],['A test called the 29…………, focusing on naming colours','Bilingual people are more able to handle tasks involving a skill called 30…………'],['A test involving switching between tasks','When changing strategies, bilingual people have superior 31…………']];
 const fill=t=>{let last=0,h='';for(const m of t.matchAll(/\b(\d{1,2})\s*[.…·_]{2,}/g)){const n=Number(m[1]);h+=esc(t.slice(last,m.index))+'<span class="p1-gap" id="row'+n+'"><span class="p1-gap-number">'+n+'</span>'+answerInput(n,'answer')+'</span>';last=m.index+m[0].length;}return h+esc(t.slice(last));};
 return {instruction,html:'<div class="p1-notes p3-table-wrap"><table class="p3-completion-table"><thead><tr><th>Test</th><th>Findings</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+fill(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+Array.from({length:end-start+1},(_,i)=>'<div class="review" id="review'+(start+i)+'" hidden></div>').join('')+'</div>'};
}

let cards='';
if(groups.length){
 for(let i=0;i<groups.length;i++){
  const g=groups[i],next=groups[i+1];
  const gStart=Number(g[1]),gEnd=g[2]?Number(g[2]):gStart;
  const groupText=rawQuestions.slice(g.index+(g[0]||'').length,next?next.index:undefined).trim();
  const firstQuestion=new RegExp('(?:^|\\n)\\s*'+gStart+'(?:[.\\s]+)');
  const m=firstQuestion.exec(groupText);
  const inlineFirst=new RegExp('(?:^|\\n)[^\\n]{0,160}\\b'+gStart+'[.…·_]{3,}','m').exec(groupText);
  let instruction=(m?groupText.slice(0,m.index):inlineFirst?groupText.slice(0,inlineFirst.index):groupText).trim();
  if(D.id==='cam11-test2-p1'&&gStart===5)instruction=instruction.split(/\bList of Dates\b/i)[0].trim();
  if(D.id==='cam11-test2-p3'&&gStart===31)instruction='Complete the summary using the list of words, A–H, below.\nWrite the correct letters, A–H, in boxes 31–33 on your answer sheet.';
  if(D.id==='cam11-test2-p1'&&gStart===9)instruction=instruction.replace(/Raising the hull of the Mary Rose: Stages one and two\s*$/i,'').trim();
  const multi=D.passage<=3?multiChoiceGroup(groupText,gStart,gEnd):null;
  const headingBank=D.passage<=3?p1HeadingBank(groupText):null;
  const notes=D.passage<=3&&/complete the notes/i.test(groupText)?p1Notes(groupText,gStart,gEnd):null;
  const summary=D.passage>=2&&D.id!=='cam11-test2-p3'&&/complete the summary/i.test(groupText)?p2Summary(groupText,gStart,gEnd):null;
  const endings=D.passage>=2&&/complete each sentence with the correct/i.test(groupText)?p2EndingBank(groupText):null;
  const table=D.id==='cam12-test2-p3'&&gStart===27?p3BilingualTable(groupText,gStart,gEnd):null;
  if(table)instruction=table.instruction;
  if(summary)instruction=summary.instruction;
  if(multi)instruction=multi.instruction;
  if(headingBank)instruction=headingBank.instruction;
  if(notes)instruction=notes.instruction;
  const rule=/TRUE.*FALSE.*NOT GIVEN/is.test(instruction)?'TRUE / FALSE / NOT GIVEN':/YES.*NO.*NOT GIVEN/is.test(instruction)?'YES / NO / NOT GIVEN':/Choose.*letters?/i.test(instruction)?'MULTIPLE CHOICE':/headings/i.test(instruction)?'MATCHING HEADINGS':/complete the notes/i.test(instruction)?'NOTE COMPLETION':/summary/i.test(instruction)?'SUMMARY COMPLETION':/label the diagram/i.test(instruction)?'DIAGRAM LABELLING':/complete the sentences/i.test(instruction)?'SENTENCE COMPLETION':/match each/i.test(instruction)?'MATCHING FEATURES':/which paragraph/i.test(instruction)?'MATCHING INFORMATION':'READING QUESTIONS';
  cards+='<section class="question-section'+(D.passage<=3?' p1-exam-section':'')+'"><div class="questionsIntro"><div class="instructions"><h3>Questions '+gStart+'–'+gEnd+'</h3>'+(D.passage<=3?p1Instruction(instruction):'<div class="instruction-line">'+instruction.split(/\n+/).map(line=>esc(line.trim())).filter(Boolean).join('<br>')+'</div>')+'<div class="rule">'+rule+'</div></div></div>';
  if(table){cards+=table.html;}
  else if(summary){cards+=summary.html;}
  else if(endings){cards+=endings.html;for(let n=gStart;n<=gEnd;n++)cards+='<div class="question-card" id="row'+n+'"><div class="question-row"><span class="qno">'+n+'</span><div class="qcopy">'+esc(questionPrompt(endings.text,n))+' '+inlineChoice(n,endings.choices)+'</div></div><div class="review" id="review'+n+'" hidden></div></div>';}
  else if(multi){cards+=multi.html;}
  else if(headingBank){
   cards+=headingBank.html;
   for(let n=gStart;n<=gEnd;n++)cards+='<div class="question-card p1-heading-question" id="row'+n+'"><div class="question-row"><span class="qno">'+n+'</span><div class="qcopy">'+esc(questionPrompt(groupText,n))+' '+inlineChoice(n,headingBank.choices)+'</div></div><div class="review" id="review'+n+'" hidden></div></div>';
  }else if(notes){cards+=notes.html;}
  else if(D.id==='cam11-test2-p1' && gStart===9){cards+=maryDiagram();}else if(D.id==='cam11-test2-p3' && gStart===31){cards+=neuroaestheticsSummary();}else{for(let n=Math.max(beginning,gStart);n<=Math.min(ending,gEnd);n++)cards+=questionCard(n,questionPrompt(groupText,n),instruction,groupText);}
  if(D.id==='cam11-test2-p1' && gStart===5)cards+=maryDateBank();
  cards+='</section>';
 }
}else{
 cards='<section class="question-section"><div class="instructions"><h3>Questions '+beginning+'–'+ending+'</h3><p>'+esc(rawQuestions)+'</p></div>';
 for(let n=beginning;n<=ending;n++)cards+=questionCard(n,'',rawQuestions,rawQuestions);
 cards+='</section>';
}
$('answerList').innerHTML=cards;
$('questionsSource').append($('answerList'));
$('answerList').classList.add('answerList');
$('answerList').querySelectorAll('[data-multi-start]').forEach(syncMulti);
$('answerList').addEventListener('change',e=>{if(!e.target.matches('[data-multi-choice]'))return;const card=e.target.closest('[data-multi-start]');syncMulti(card);localStorage.setItem(key+'_answers',JSON.stringify(answers));updateNav();});
$('nav').innerHTML=Array.from({length:ending-beginning+1},(_,i)=>{let n=i+beginning;return '<button id="nav'+n+'" type="button" data-n="'+n+'">'+n+'</button>'}).join('');
function updateNav(){let count=0;for(let n=beginning;n<=ending;n++){const ok=!!String(answers[n]||'').trim();if(ok)count++;$('nav'+n)?.classList.toggle('answered',ok)}$('progress').textContent=count+'/'+(ending-beginning+1)+' câu đã trả lời';$('progressFill').style.width=100*count/(ending-beginning+1)+'%'}
$('answerList').addEventListener('input',e=>{if(!e.target.matches('[data-n]'))return;answers[e.target.dataset.n]=e.target.value;const hidden=$('q'+e.target.dataset.n);if(hidden&&hidden.type==='hidden')hidden.value=e.target.value;localStorage.setItem(key+'_answers',JSON.stringify(answers));updateNav()});
$('answerList').addEventListener('change',e=>{if(e.target.matches('[data-n]')){answers[e.target.dataset.n]=e.target.value;localStorage.setItem(key+'_answers',JSON.stringify(answers));updateNav()}});
$('nav').addEventListener('click',e=>{const n=e.target.closest('[data-n]')?.dataset.n;if(n){const multi=$('row'+n)?.closest('[data-multi-start]');if(multi){multi.scrollIntoView({behavior:'smooth',block:'center'});multi.querySelector('[data-multi-choice]:not(:disabled)')?.focus({preventScroll:true});return;}$('row'+n)?.scrollIntoView({behavior:'smooth',block:'center'});($('q'+n)?.type==='hidden'?$('row'+n)?.querySelector('input[type=radio]'):$('q'+n))?.focus({preventScroll:true})}});
function fmt(n){return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function getProfile(){
 const normalize=(name,cls)=>({
  name:String(name||'').trim().replace(/\s+/g,' '),
  className:canonicalStudentClass(cls)
 });
 // The homepage is the source of truth. Reuse its saved learner before asking
 // for input, including lessons opened from a card or a bookmark.
 try{
  const saved=JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null');
  const student=normalize(saved?.name,saved?.className);
  if(student.name&&student.className)return student;
 }catch(e){}
 // Older versions of the homepage also saved the individual fields.
 for(const store of [localStorage,sessionStorage]){
  try{
   const student=normalize(store.getItem('IELTS_STUDENT_NAME'),store.getItem('IELTS_STUDENT_CLASS'));
   if(student.name&&student.className)return student;
  }catch(e){}
 }
 // Keep compatibility with the homepage's existing ?fromPortal=1 links.
 const params=new URLSearchParams(location.search);
 return normalize(params.get('name'),params.get('class')||params.get('className'));
}
function begin(){
 student={name:$('studentName').value.trim().replace(/\s+/g,' '),className:canonicalStudentClass($('studentClass').value)};
 if(!student.name||!student.className){
  $('startError').textContent='Vui lòng nhập họ tên và chọn lớp trong danh sách.';
  $('studentClass').focus();return;
 }
 $('startError').textContent='';
 $('studentClass').value=student.className;
 localStorage.setItem('IELTS_PRACTICE_STUDENT',JSON.stringify(student));$('startOverlay').hidden=true;$('studentInfo').textContent=student.name+' · '+student.className;started=true;elapsed=Number(localStorage.getItem(key+'_seconds')||0);$('timer').textContent=fmt(elapsed);tick=setInterval(()=>{if(submitted)return;elapsed++;$('timer').textContent=fmt(elapsed);if(elapsed%5===0)localStorage.setItem(key+'_seconds',String(elapsed))},1000)}
$('startButton').addEventListener('click',begin);
const profile=getProfile();
$('studentName').value=profile.name||'';
$('studentClass').value=profile.className||'';
if(profile.name&&profile.className)begin();
else $('startOverlay').hidden=false; // Show the identity form only when needed.
function accepted(n){const text=String(D.answers[n]||'').replace(/^\d+\.\s*/,'').trim();const variants=new Set([text,text.replace(/[()]/g,''),text.replace(/\([^)]*\)/g,'').trim()]);const split=text.split(/\s*\/\s*/);if(split.length>1){split.forEach(v=>variants.add(v.trim()));if(split.length===2&&split[0].includes(' ')&&!split[1].includes(' '))variants.add(split[0].replace(/\S+$/,split[1]));}return [...variants].map(v=>v.trim()).filter(Boolean)}
function isCorrect(n,answer){const group=multiGroups.find(g=>n>=g.start&&n<=g.end);if(group){const selected=norm(answer);if(!selected)return false;return Array.from({length:group.end-group.start+1},(_,i)=>group.start+i).some(i=>accepted(i).some(x=>norm(x)===selected));}const choices=accepted(n);return choices.some(x=>norm(x)===norm(answer)||norm(x.replace(/[()]/g,''))===norm(answer))}
/* Shared review presentation follows the History of Glass review layout.
 * The Cambridge source data contains answer keys but not expert explanations.
 * Only link evidence that is verified within the visible passage text. */
const reviewSource= new URL('./cambridge-review-evidence.json?v=20261126-shortquote02',document.currentScript.src);
let reviewedCitations={};
const reviewReady=fetch(reviewSource).then(r=>r.ok?r.json():{items:{}}).then(j=>{
 reviewedCitations=j?.items?.[D.id]||{};
 if(submitted)renderAllReviews();
}).catch(()=>{reviewedCitations={};});
const reviewTargets=new Map();
const plain=s=>String(s||'').replace(/\s+/g,' ').trim();
function findQuoteParagraph(quote){
 if(!quote)return null;
 const needle=plain(quote).toLocaleLowerCase();
 return [...$('source').querySelectorAll('.passage-paragraph')].find(p=>plain(p.textContent).toLocaleLowerCase().includes(needle))||null;
}
function fallbackQuote(n){
 const choices=accepted(n).map(x=>x.replace(/\([^)]*\)/g,'').trim())
  .filter(x=>x.length>=3&&!/^(TRUE|FALSE|NOT GIVEN|YES|NO|[A-H]|[ivx]+)$/i.test(x));
 if(choices.length!==1)return null;
 const term=choices[0],needle=term.toLocaleLowerCase();
 // Only cite an unambiguous occurrence; don't treat repeated words as proof.
 const hits=[];
 for(const p of $('source').querySelectorAll('.passage-paragraph')){
  const passage=plain(p.textContent),hay=passage.toLocaleLowerCase();
  let at=0;
  while((at=hay.indexOf(needle,at))>=0){
   const end=at+needle.length;
   if((at===0||!/[\p{L}]/u.test(hay[at-1]))&&(end===hay.length||!/[\p{L}]/u.test(hay[end])))
    hits.push({passage,at,end});
   at=end;
  }
 }
 if(hits.length!==1)return null;
 const {passage,at,end}=hits[0];
 // Find the ONE sentence around the answer, not the entire paragraph.
 const boundary=/[.!?]\s+(?=["'“‘]?[A-Z0-9])/g;
 let start=0,finish=passage.length,match;
 while((match=boundary.exec(passage))){
  if(match.index<at)start=match.index+match[0].length;
  else if(match.index>=end){finish=match.index+1;break}
 }
 const quote=passage.slice(start,finish).trim();
 return quote&&findQuoteParagraph(quote)?{
  quote,
  analysis:'Từ “'+String(D.answers[n])+'” xuất hiện trong câu trích dẫn. Cần đối chiếu với yêu cầu câu hỏi và giới hạn số từ.',
  origin:'answer-match'
 }:null;
}
// Show at most one short sentence/clause near the answer. Keep an exact
// underlying excerpt for navigation, so ellipses don't break source matching.
function shortCitation(quote,answer){
 const raw=plain(quote);
 const limit=190;
 if(raw.length<=limit)return {text:raw,anchor:raw};
 let focus=raw.toLocaleLowerCase().indexOf(String(answer||'').trim().toLocaleLowerCase());
 if(focus<0)focus=Math.floor(raw.length/2);
 let start=Math.max(0,focus-82),end=Math.min(raw.length,start+limit);
 if(end===raw.length)start=Math.max(0,end-limit);
 if(start>0){const gap=raw.indexOf(' ',start);if(gap>0&&gap<start+15)start=gap+1}
 if(end<raw.length){const gap=raw.lastIndexOf(' ',end);if(gap>end-15)end=gap}
 const excerpt=raw.slice(start,end).trim();
 return {text:(start>0?'… ':'')+excerpt+(end<raw.length?' …':''),anchor:excerpt};
}
function citationFor(n){
 const citation=reviewedCitations[n];
 if(citation&&findQuoteParagraph(citation.quote))return {quote:citation.quote,analysis:citation.analysis||'',origin:'reviewed'};
 return fallbackQuote(n);
}
function renderReviewCard(n){
 const target=$('review'+n);if(!target)return;
 const user=String(answers[n]||'').trim()||'Chưa trả lời';
 const correct=isCorrect(n,answers[n]||'');
 const group=multiGroups.find(g=>n>=g.start&&n<=g.end);
 const answer=group?Array.from({length:group.end-group.start+1},(_,i)=>String(D.answers[group.start+i]||'')).join(' / '):String(D.answers[n]||'');
 const citation=citationFor(n);
 const snippet=citation?shortCitation(citation.quote,answer):null;
 if(snippet)reviewTargets.set(n,snippet.anchor);else reviewTargets.delete(n);
 const question=group?.prompt||questionPrompt(rawQuestions,n)||$('row'+n)?.querySelector('.qcopy')?.textContent||'Xem nội dung câu hỏi phía trên.';
 const excerpt=citation?
  '<div role="button" tabindex="0" class="passage-evidence" data-focus="'+n+'">“'+esc(snippet.text)+'”<div class="evidence-help">Nhấn để xem đúng câu trong bài đọc</div></div>':
  '<div class="passage-evidence reading-no-evidence">Chưa có trích dẫn được xác minh cho câu hỏi này.</div>';
 const explanation=citation?.analysis?esc(citation.analysis):
  'Đáp án theo bộ đề: '+esc(answer)+'. Chưa có phân tích và trích dẫn được xác minh cho câu này; không suy đoán bằng chứng chỉ từ đáp án.';
 target.hidden=false;
 target.innerHTML='<div class="inline-review reading-unified-review">'+
  '<div class="review-title">Câu '+n+' <span class="reading-review-status '+(correct?'reading-good':'reading-bad')+'">'+(correct?'✓ Chính xác':'✕ Chưa chính xác')+'</span></div>'+
  '<div class="review-row"><span class="review-label">Câu hỏi</span><span>'+esc(question)+'</span></div>'+
  '<div class="review-row"><span class="review-label">Đáp án em chọn</span><span class="review-user">'+esc(user)+'</span></div>'+
  '<div class="review-row"><span class="review-label">Đáp án đúng</span><span class="review-correct">'+esc(answer)+'</span></div>'+
  '<div class="compare-box"><div class="compare-heading">🔎 Đối chiếu với bài đọc</div>'+
  '<div class="compare-item"><div class="compare-label">Passage</div>'+excerpt+'</div>'+
  '<div class="compare-item"><div class="compare-label">Phân tích</div><div class="compare-analysis">'+explanation+'</div></div>'+
  '<div class="conclusion">Đáp án: '+esc(answer)+'</div></div></div>';
}
function renderAllReviews(){for(let n=beginning;n<=ending;n++)renderReviewCard(n)}
function focusEvidence(n){
 const quote=reviewTargets.get(n),node=findQuoteParagraph(quote);
 if(!node)return;
 const textNodes=[],map=[];
 let normalized='',lastSpace=false;
 const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
 let t;
 while((t=walker.nextNode())){
  textNodes.push(t);
  for(let i=0;i<t.textContent.length;i++){
   const c=t.textContent[i],space=/\s/.test(c);
   if(space&&lastSpace)continue;
   normalized+=space?' ':c;
   map.push({node:t,offset:i});
   lastSpace=space;
  }
 }
 const offset=normalized.toLocaleLowerCase().indexOf(plain(quote).toLocaleLowerCase());
 if(offset<0)return;
 const first=map[offset],last=map[offset+plain(quote).length-1];
 if(!first||!last)return;
 const range=document.createRange();
 range.setStart(first.node,first.offset);
 range.setEnd(last.node,last.offset+1);
 const rootPane=$('source').closest('.pane')||$('source').parentElement;
 const rect=range.getBoundingClientRect(),viewport=rootPane.getBoundingClientRect();
 rootPane.scrollTo({top:rootPane.scrollTop+rect.top-viewport.top-rootPane.clientHeight*.40,behavior:'smooth'});
 // Non-destructive: use native CSS highlights, preserving saved annotations.
 if(window.CSS?.highlights&&typeof Highlight==='function'){
  CSS.highlights.delete('sc-reading-evidence');
  CSS.highlights.set('sc-reading-evidence',new Highlight(range));
 }else{
  const selection=window.getSelection();
  selection.removeAllRanges();selection.addRange(range);
 }
}
$('submit').addEventListener('click',async()=>{
 if(submitted)return;
 if(!confirm('Nộp bài và xem đáp án?'))return;
 submitted=true;clearInterval(tick);localStorage.setItem(key+'_seconds',String(elapsed));
 let score=0;
 for(let n=beginning;n<=ending;n++){
  const good=isCorrect(n,answers[n]||'');if(good)score++;
  $('row'+n)?.querySelectorAll('input,select').forEach(el=>el.disabled=true);
  $('row'+n)?.closest('[data-multi-start]')?.querySelectorAll('[data-multi-choice]').forEach(el=>el.disabled=true);
  $('nav'+n).classList.add(good?'correct':'wrong');
 }
 renderAllReviews();
 $('result').hidden=false;
 $('result').textContent='Kết quả: '+score+'/'+(ending-beginning+1)+' · Thời gian '+fmt(elapsed);
 $('submit').disabled=true;
 const endpoint=D.resultEndpoint||'';
 if(endpoint){
  try{await fetch(endpoint,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},body:new URLSearchParams({mode:'PRACTICE',name:student.name,className:student.className,skill:'Reading',practiceType:'Reading Passage '+D.passage,practiceId:D.folder,score:String(score),total:String(ending-beginning+1),durationSeconds:String(elapsed),details:JSON.stringify({source:D.id,answers,answerKey:D.answers}),submittedAt:new Date().toISOString()})})}
  catch(e){console.warn('Could not submit practice result',e)}
 }
});
$('answerList').addEventListener('click',e=>{
 const n=e.target.closest('[data-focus]')?.dataset.focus;if(n)focusEvidence(Number(n));
});
$('answerList').addEventListener('keydown',e=>{
 if(e.key!=='Enter'&&e.key!==' ')return;
 const n=e.target.closest('[data-focus]')?.dataset.focus;
 if(n){e.preventDefault();focusEvidence(Number(n))}
});
const selectionMenu=$('selectionMenu');

const scHighlightColors=[['Vàng','#fff29a'],['Xanh lá','#bbefcb'],['Xanh dương','#FBC7BD'],['Hồng','#ffc5dc'],['Tím','#FCE0CB'],['Cam','#ffd4a0']];
let scChosenColor='#fff29a';
const scColorStrip=document.createElement('div');scColorStrip.style.cssText='display:flex;align-items:center;gap:5px;padding:2px 5px';
scColorStrip.setAttribute('aria-label','6 màu highlight');
for(const [label,color] of scHighlightColors){
 const chip=document.createElement('button');chip.type='button';
 chip.title='Màu '+label;chip.setAttribute('aria-label','Highlight '+label);chip.setAttribute('aria-pressed',String(color===scChosenColor));
 chip.style.cssText='width:22px;height:22px;min-width:22px;border-radius:7px;border:2px solid white;padding:0;background:'+color;
 chip.onclick=()=>{scChosenColor=color;for(const button of scColorStrip.querySelectorAll('button')){const active=button===chip;button.setAttribute('aria-pressed',String(active));button.style.outline=active?'2px solid #FA7B45':'none'}};
 scColorStrip.append(chip);
}

selectionMenu.append(scColorStrip);
const passageMarkupKey=D.id==='cam11-test2-p3'?'_passageMarkup_neuro_paragraphs_v3':'_passageMarkup_v2';
let markTarget=null;
const markKey=key+'_questionMarks_v4';
function resetMenu(){selectionMenu.hidden=true;markTarget=null;scColorStrip.hidden=false;for(const button of selectionMenu.querySelectorAll('[data-action]')){button.hidden=false;button.textContent=button.dataset.action==='note'?'📝 Take note':'🖍 Highlight';}}
function getRoot(node){
 const el=node?.nodeType===1?node:node?.parentElement;
 if(!el||el.closest('input,select,textarea,button,.review,.neuro-inline-gap,.selectionMenu'))return null;
 return el.closest('#source,#questionsSource');
}
function persist(root){
 if(root?.id==='source'){localStorage.setItem(key+passageMarkupKey,root.innerHTML);return;}
 if(root?.id==='questionsSource'){
  // Save only static question-text nodes, never a parent with live input elements.
  const items={};
  root.querySelectorAll('.qcopy').forEach((copy,i)=>{
   if(copy.querySelector('.note-anchor,.user-highlight'))items[i]=copy.innerHTML;
  });
  localStorage.setItem(markKey,JSON.stringify(items));
 }
}
function restoreQuestionMarks(){
 let saved={};try{saved=JSON.parse(localStorage.getItem(markKey)||'{}')}catch(e){return}
 const copies=[...$('questionsSource').querySelectorAll('.qcopy')];
 for(const [index,markup] of Object.entries(saved)){
  const el=copies[Number(index)];if(!el||!/<(?:mark|span)\b/.test(markup))continue;
  // Avoid rehydrating forms from storage; annotation is rebuilt from decorated text.
  if(el.querySelector('input,select,textarea,button'))continue;
  const tpl=document.createElement('template');tpl.innerHTML=markup;
  if(tpl.content.querySelector('input,select,textarea,button,script,iframe'))continue;
  el.innerHTML=markup;
 }
}
function capture(){
 const selection=window.getSelection();
 if(!selection||selection.isCollapsed||!selection.rangeCount||!selection.toString().trim()){resetMenu();return;}
 const range=selection.getRangeAt(0),from=getRoot(range.startContainer),to=getRoot(range.endContainer);
 if(!from||from!==to||range.cloneContents().querySelector('input,select,textarea,button')){resetMenu();return;}
 selectedRange=range.cloneRange();selectedZone=from;markTarget=null;resetMenu();
 const r=range.getBoundingClientRect();if(!r.width&&!r.height)return;
 selectionMenu.hidden=false;
 const width=selectionMenu.offsetWidth||190;
 selectionMenu.style.left=Math.max(8,Math.min(innerWidth-width-8,r.left+r.width/2-width/2))+'px';
 selectionMenu.style.top=Math.max(8,r.top-45)+'px';
}
function addAnnotation(action){
 if(!selectedRange||!selectedZone)return;
 const range=selectedRange.cloneRange(),root=selectedZone;
 const note=action==='note'?prompt('Nhập ghi chú:'):null;
 if(action==='note'&&(note===null||!note.trim())){resetMenu();return;}
 try{
  const el=document.createElement(action==='note'?'span':'mark');
  el.className=action==='note'?'note-anchor':'user-highlight';
  if(action==='highlight'){el.dataset.scHighlightColor=scChosenColor;el.style.setProperty('background-color',scChosenColor,'important')}
  if(action==='note'){el.dataset.note=note.trim();el.title=note.trim();}
  el.append(range.extractContents());range.insertNode(el);
  persist(root);window.getSelection()?.removeAllRanges();selectedRange=null;selectedZone=null;
 }catch(error){alert('Vui lòng bôi đen đoạn văn ngắn hơn.')}
 resetMenu();
}
selectionMenu.addEventListener('mousedown',event=>event.preventDefault());
selectionMenu.addEventListener('click',event=>{
 const action=event.target.closest('[data-action]')?.dataset.action;
 if(!action)return;event.stopPropagation();
 if(markTarget){
  const target=markTarget,root=getRoot(target);
  if(root){const parent=target.parentNode;target.replaceWith(...target.childNodes);parent.normalize();persist(root);}
  resetMenu();return;
 }
 addAnnotation(action);
});
// On Silk a click/double-click is reserved for dictionary lookup. Only a
// deliberate text-drag should launch Highlight / Take note.
let silkSelectionStart=null;
document.addEventListener('mousedown',event=>{
 if(event.button===0&&event.target.closest?.('#source,#questionsSource')&&!event.target.closest?.('input,select,textarea,button')){
  silkSelectionStart={x:event.clientX,y:event.clientY};
 }else silkSelectionStart=null;
},true);
document.addEventListener('mouseup',event=>{
 if(selectionMenu.contains(event.target))return;
 {
  const drag=!!silkSelectionStart&&Math.hypot(event.clientX-silkSelectionStart.x,event.clientY-silkSelectionStart.y)>5;
  silkSelectionStart=null;
  if(!drag||event.detail>1){resetMenu();return;}
 }
 setTimeout(capture,0);
});
document.addEventListener('touchend',event=>{if(!selectionMenu.contains(event.target))setTimeout(capture,120)});
document.addEventListener('mousedown',event=>{if(!selectionMenu.contains(event.target)&&!event.target.closest('.user-highlight,.note-anchor'))resetMenu()});
document.addEventListener('click',event=>{
 const target=event.target.closest('mark.user-highlight,span.note-anchor');
 if(!target||window.getSelection()?.toString().trim())return;
 if(!getRoot(target))return;
 markTarget=target;selectedRange=null;selectedZone=null;scColorStrip.hidden=true;
 const b1=selectionMenu.querySelector('[data-action="highlight"]'),b2=selectionMenu.querySelector('[data-action="note"]');
 b1.hidden=target.classList.contains('note-anchor');b2.hidden=!b1.hidden;
 b1.textContent='✕ Xóa Highlight';b2.textContent='✕ Xóa Note';
 const r=target.getBoundingClientRect();selectionMenu.hidden=false;
 selectionMenu.style.left=Math.max(8,Math.min(innerWidth-170,r.left))+'px';
 selectionMenu.style.top=Math.max(8,r.top-45)+'px';
});
const stored=localStorage.getItem(key+passageMarkupKey);
if(stored)$('source').innerHTML=stored;
restoreQuestionMarks();

// Silk uses the shared Reading Library word hint; avoid a second purple '?' cursor.
const showLegacyWordHint=false; // Unified shared dictionary has its own hover state.
const scHint=document.createElement('span');scHint.textContent='?';scHint.hidden=true;
scHint.style.cssText='position:fixed;pointer-events:none;z-index:100009;background:#FEF3EB;color:#312C6D;border:1px solid #FBCDA9;width:18px;height:18px;border-radius:50%;line-height:18px;text-align:center;font:800 12px system-ui';
if(showLegacyWordHint)document.body.append(scHint);
document.addEventListener('pointermove',e=>{
 if(!showLegacyWordHint)return;
 if(e.pointerType==='touch'||e.buttons||!e.target.closest?.('#source,#questionsSource')||e.target.closest?.('input,button,select,textarea,.note-anchor,mark.user-highlight')){scHint.hidden=true;return}
 if(window.getSelection()?.toString().trim()){scHint.hidden=true;return}
 const range=document.caretRangeFromPoint?.(e.clientX,e.clientY);
 if(!range||range.startContainer.nodeType!==Node.TEXT_NODE||!e.target.contains(range.startContainer)){scHint.hidden=true;return}
 const text=range.startContainer.textContent||'',p=range.startOffset;
 if(!/[a-z]/i.test(text[p]||text[p-1]||'')){scHint.hidden=true;return}
 scHint.hidden=false;scHint.style.left=Math.min(innerWidth-24,e.clientX+12)+'px';scHint.style.top=Math.max(5,e.clientY-23)+'px';
},{passive:true});
const scDict=document.createElement('div');
scDict.hidden=true;
scDict.style.cssText='position:fixed;z-index:100010;background:white;color:#2C2863;border:1px solid #FDEADD;border-radius:15px;padding:14px;box-shadow:0 12px 32px #21123e44;width:min(330px,calc(100vw - 24px));font:14px/1.5 system-ui';
scDict.innerHTML='<div style="display:flex;justify-content:space-between;gap:10px"><strong data-sc-word></strong><button data-sc-close type="button">×</button></div><div data-sc-meaning style="margin:10px 0"></div><button type="button" data-sc-save style="padding:9px 12px;border:0;border-radius:9px;background:#FA7942;color:#fff">＋ Lưu vào sổ tay</button>';
document.body.append(scDict);
scDict.querySelector('[data-sc-close]').onclick=()=>scDict.hidden=true;
function showSavedNotice(message){
 let el=document.getElementById('sc-practice-saved-toast');
 if(!el){el=document.createElement('div');el.id='sc-practice-saved-toast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');el.style.cssText='position:fixed;right:18px;bottom:20px;z-index:2147483600;max-width:min(350px,calc(100vw - 36px));background:#29255C;color:white;border-radius:14px;padding:13px 17px;box-shadow:0 12px 30px #26114c40;font:700 14px/1.5 system-ui;pointer-events:none';document.body.append(el)}
 el.textContent=message;el.hidden=false;clearTimeout(showSavedNotice.timer);showSavedNotice.timer=setTimeout(()=>el.hidden=true,3400);
}

let scLastTerm='',scMeaning='',scReq=0;
const scMeaningMap={'such as':'chẳng hạn như; ví dụ như','take part in':'tham gia vào','take place':'diễn ra; xảy ra','takes place':'diễn ra','took place':'đã diễn ra','look after':'chăm sóc','according to':'theo; dựa theo','as well as':'cũng như'};
const scPhrases=Object.keys(scMeaningMap).sort((a,b)=>b.length-a.length);
function scSelectedTerm(){
 const selection=window.getSelection();if(!selection?.rangeCount||selection.isCollapsed)return '';
 const range=selection.getRangeAt(0);
 const raw=selection.toString().trim().toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g,'');
 if(!/^[a-z][a-z' -]{0,95}$/.test(raw))return '';
 if(raw.includes(' ')||range.startContainer!==range.endContainer||range.startContainer.nodeType!==Node.TEXT_NODE)return raw;
 const source=range.startContainer.textContent.toLowerCase();
 for(const phrase of scPhrases){
  let i=source.indexOf(phrase);while(i>=0){
   const end=i+phrase.length;
   if(i<=range.startOffset&&end>=range.endOffset&&(i===0||!/[\w]/.test(source[i-1]))&&(end===source.length||!/[\w]/.test(source[end])))return phrase;
   i=source.indexOf(phrase,i+1);
  }
 }
 return raw;
}
$('source').addEventListener('dblclick',e=>{
 if(e.target.closest('mark.user-highlight,.note-anchor'))return;
 const term=scSelectedTerm();if(!term)return;
 e.stopImmediatePropagation();selectionMenu.hidden=true;scLastTerm=term;scMeaning=scMeaningMap[term]||'';
 const rect=window.getSelection().getRangeAt(0).getBoundingClientRect();
 scDict.style.left=Math.max(10,Math.min(innerWidth-340,rect.left))+'px';
 scDict.style.top=Math.max(10,Math.min(innerHeight-170,rect.bottom+10))+'px';
 scDict.hidden=false;scDict.querySelector('[data-sc-word]').textContent=term;
 scDict.querySelector('[data-sc-meaning]').textContent=scMeaning?'🇻🇳 '+scMeaning:'Đang tra nghĩa...';
 const id=++scReq;
 if(scMeaning)return;
 fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(term)+'&langpair=en%7Cvi').then(r=>r.json()).then(d=>{
  if(id!==scReq||scDict.hidden)return;
  scMeaning=String(d?.responseData?.translatedText||'').trim();
  scDict.querySelector('[data-sc-meaning]').textContent=scMeaning?'🇻🇳 '+scMeaning:'Chưa tìm được nghĩa.';
 }).catch(()=>{if(id===scReq)scDict.querySelector('[data-sc-meaning]').textContent='Không tải được nghĩa lúc này.'});
});
scDict.querySelector('[data-sc-save]').onclick=()=>{
 if(!scLastTerm)return;
 let p=null;try{p=JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null')}catch(e){}
 const scope=p?.name&&p?.className?(p.name+'|'+p.className).toLowerCase():'guest',store='SC_VOCAB_NOTEBOOK_V1_'+scope;
 try{
  const list=JSON.parse(localStorage.getItem(store)||'[]');
  if(!Array.isArray(list))throw Error('invalid notebook');
  const i=list.findIndex(item=>item.word===scLastTerm);
  const item={word:scLastTerm,meaning:scMeaning||'',phonetic:'',partOfSpeech:scLastTerm.includes(' ')?'phrase':'',example:'',savedAt:new Date().toISOString()};
  if(i>=0)list[i]={...list[i],...item,meaning:item.meaning||list[i].meaning};else list.unshift(item);
  localStorage.setItem(store,JSON.stringify(list));const notice=i<0?'✓ Đã thêm “'+scLastTerm+'” vào sổ tay.':'✓ “'+scLastTerm+'” đã có trong sổ tay; đã cập nhật.';scDict.querySelector('[data-sc-meaning]').textContent=notice;showSavedNotice(notice);
 }catch(err){scDict.querySelector('[data-sc-meaning]').textContent='Không thể lưu từ trên trình duyệt này.'}
};
document.addEventListener('pointerdown',e=>{if(!scDict.hidden&&!scDict.contains(e.target)&&!e.target.closest('#source'))scDict.hidden=true},true);

updateNav();
// Reveal the page only after the renderer and interactions are initialized.
// The identity prompt (if needed) was already made visible by getProfile().
document.body.classList.add('sc-reading-ready');
// The Story of Silk retains its reference UX; every other Cambridge passage
// mounts the same dictionary/IPA/audio/notebook and Take Note enhancements.
if(D.id!=='cam11-test3-p1'){
 const script=document.createElement('script');
 script.dataset.scReadingPracticeTools='1';
 script.src=new URL('./reading-silk-tools.js?v=20261127-silk-tools-unified01',document.currentScript.src).href;
 document.body.append(script);
}
})();