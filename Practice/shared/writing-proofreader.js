/* Tiep Writing Proofreader, shared by Writing Task 1/2 exercises.
   Adds a separate optional language review without changing lesson grading. */
(()=>{
'use strict';
if(window.SmartcomUnifiedProofV10)return;
window.SmartcomUnifiedProofV10=true;
window.SmartcomProcessProofreaderV9=true;
window.SmartcomWritingProofreader=true;
const css=document.createElement('style');
css.textContent='.sc-proof-controls{margin:10px 0 16px;display:flex;flex-wrap:wrap;gap:8px}.sc-proof-btn{background:#fff;border:1px solid #312C6D;border-radius:9px;color:#312C6D;font-weight:750;font-size:13px;padding:9px 12px;cursor:pointer}.sc-proof-btn:disabled{opacity:.6;cursor:wait}.sc-proof-result{background:#FFFBF8;border:1px solid #FCD0C7;padding:12px;border-radius:12px;max-width:100%;font:13px/1.5 system-ui,Arial,sans-serif;color:#26234F;white-space:normal}.sc-proof-result[hidden]{display:none!important}.sc-proof-result h4{margin:0 0 8px;font-size:15px;color:#312C6D}.sc-proof-item{padding:10px;margin:9px 0;border:1px solid #FDEADD;border-radius:9px;background:#fff}.sc-proof-item p{margin:6px 0}.sc-proof-item del{color:#a43c47;background:#fff1f1;padding:2px 4px}.sc-proof-item strong{color:#1E6860}.sc-proof-apply{display:block;margin-top:7px;border:1px solid #247B72;background:#eefaf3;border-radius:7px;padding:6px 9px;cursor:pointer;color:#1C5F59}.sc-proof-small{font-size:11px;color:#6E6986;margin-top:6px}';
document.head.append(css);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function inspect(text,reference=''){
const findings=[],push=(m,fix,message,kind='Ngữ pháp')=>{if(m&&fix!==m[0])findings.push({start:m.index,end:m.index+m[0].length,original:m[0],fix,message,kind,origin:'local'})};
const rules=[

 [/\b(the\s+(?:proportion|percentage|share|figure|rate|number|amount)\s+of\b[^.!?;,]{0,95}?)\s+(were|are|have)\b/gi,
  m=>m[1]+' '+({were:'was',are:'is',have:'has'})[m[2].toLowerCase()],
  'The proportion/percentage/share/figure/rate/number/amount là chủ ngữ số ít, kể cả khi danh từ sau “of” ở số nhiều.'],
 [/\b(the\s+(?:figures|percentages|proportions|shares|rates|numbers)\b[^.!?;,]{0,70}?)\s+(was|is)\b/gi,
  m=>m[1]+' '+(m[2].toLowerCase()==='was'?'were':'are'),
  'Chủ ngữ chính ở số nhiều nên dùng were/are.'],
 [/\b(\d+(?:\.\d+)?\s*%[,]?\s+which)\s+were\b/gi,
  m=>m[1]+' was',
  'Nếu which đề cập đến một tỷ lệ đơn lẻ vừa nêu, động từ phải là was. Nếu tham chiếu nhiều đối tượng, cần làm rõ chủ ngữ.'],
 [/(\b(?:two|three|four|five|six)\s+(?:pie|bar|line)\s+)chart\b/gi,m=>m[1]+'charts','Danh từ đứng sau số đếm cần ở dạng số nhiều.'],
 [/\b(pie|bar|line)\s+charts\s+illustrates\b/gi,m=>m[1]+' charts illustrate','Chủ ngữ số nhiều charts đi với illustrate.'],
 [/\b(chart)\s+illustrate\b/gi,m=>'chart illustrates','Chủ ngữ số ít chart đi với illustrates.'],
 [/\bof\s+inhabitant\b/gi,m=>'of inhabitants','Inhabitant là danh từ đếm được; cần dạng số nhiều hoặc diễn đạt bằng residents.'],
 [/\bmeans\s+of\s+transportation\s+of\s+inhabitant\b/gi,m=>'modes of transport used by residents','Cách diễn đạt tự nhiên hơn và đúng số nhiều.'],
 [/\bcity\s+[a-z]\b/gi,m=>m[0].replace(/[a-z]$/i,c=>c.toUpperCase()),'Ký hiệu thành phố cần viết hoa (City A, City B, City C).','Viết hoa'],
 [/\b(informations|equipments|advices)\b/gi,m=>({informations:'information',equipments:'equipment',advices:'advice'})[m[0].toLowerCase()],'Danh từ này thường không đếm được.'],
 [/\b(he|she|it)\s+(go|have|do)\b/gi,m=>m[1]+' '+({go:'goes',have:'has',do:'does'})[m[2].toLowerCase()],'Hòa hợp chủ ngữ và động từ ở thì hiện tại đơn.']
 ];
for(const [regex,fix,message,kind] of rules){for(const m of text.matchAll(regex))push(m,fix(m),message,kind||'Ngữ pháp')}
if(document.body?.dataset?.processKind){
 // Passive voice: after "is/are then" or "is/are subsequently" use V3.
 // Guard only common base forms whose past participles are distinct.
 const v3={
  pour:'poured',blend:'blended',filter:'filtered',wash:'washed',
  dry:'dried',fry:'fried',heat:'heated',cool:'cooled',pack:'packed',
  shape:'shaped',transfer:'transferred',mix:'mixed',melt:'melted',
  crush:'crushed',sort:'sorted',store:'stored',collect:'collected',
  divide:'divided',grind:'ground',spin:'spun',feed:'fed',
  clean:'cleaned',steam:'steamed',roast:'roasted',knead:'kneaded',
  combine:'combined',weigh:'weighed',label:'labelled',seal:'sealed',
  press:'pressed',move:'moved',place:'placed',remove:'removed',
  sieve:'sieved',pump:'pumped',coat:'coated',add:'added',
  boil:'boiled',bottle:'bottled',slice:'sliced',shred:'shredded',
  ferment:'fermented',cook:'cooked',bake:'baked',sterilise:'sterilised'
 };
 const pattern=new RegExp('\\b(?:is|are|was|were|be|been|being)\\s+(?:(?:then|subsequently|also|first|finally|next|carefully|gently|gradually)\\s+)?('+Object.keys(v3).join('|')+')\\b','gi');
 for(const m of text.matchAll(pattern)){
  const word=m[1],at=m.index+m[0].lastIndexOf(word),fix=v3[word.toLowerCase()];
  findings.push({start:at,end:at+word.length,original:word,fix,
   message:'Động từ bị động cần ở dạng V3.',kind:'Ngữ pháp',origin:'local'});
 }

 // Reference-guided count noun check, allowing "a bottle" as a correct alternative.
 if(reference){
  const plurals=new Map();
  for(const match of reference.matchAll(/\b[a-z]{3,}(?:s|ies)\b/gi)){
   const plural=match[0].toLowerCase();
   if(/(?:ss|us|is)$/.test(plural))continue;
   const singular=plural.endsWith('ies')?plural.slice(0,-3)+'y':plural.slice(0,-1);
   if(singular.length>=3)plurals.set(singular,plural);
  }
  const preps='(?:into|onto|inside|within|in|on|at|to|from|through|with|over|under|for|by)';
  const determiner=/\b(?:a|an|the|some|this|that|these|those|each|every|one|two|three|many|several|any|their|its|his|her|our|my|your)\b/i;
  for(const [singular,plural] of plurals){
   const rx=new RegExp('\\b'+preps+'\\s+((?:[a-z][a-z-]*\\s+){0,3})('+singular+')\\b','gi');
   for(const m of text.matchAll(rx)){
    if(determiner.test(m[1]))continue;
    const target=m[2],at=m.index+m[0].lastIndexOf(target);
    if(singular==='mould'&&/\bcandle\s+mould\b/i.test(m[0]))continue;
    findings.push({start:at,end:at+target.length,original:target,fix:plural,
     message:'Danh từ đếm được cần mạo từ hoặc dạng số nhiều.',
     kind:'Ngữ pháp',origin:'local',ruleId:'process-bare-count-noun'});
   }
  }
 }
 const bareMould=/\binto\s+(candle\s+mould)\b(?!s)/gi;
 for(const m of text.matchAll(bareMould)){
  const word=m[1],at=m.index+m[0].lastIndexOf(word);
  findings.push({start:at,end:at+word.length,original:word,fix:'candle moulds',
   message:'Danh từ đếm được cần mạo từ hoặc dạng số nhiều.',kind:'Ngữ pháp',origin:'local'});
 }

 // Compare the learner's leading subject + be-verb with the model sentence.
 // This identifies agreement slips such as "Soaked oat are..." (oat → oats)
 // without flagging unrelated singular words or acceptable paraphrases.
 if(reference && typeof reference==='string'){
  const firstSubject=sentence=>{
   const match=/^\s*([^.!?;,]{1,90}?)\s+\b(is|are|was|were)\b/i.exec(sentence);
   if(!match||/\b(?:when|while|if|after|before)\b/i.test(match[1]))return null;
   const subject=match[1],end=/([a-z]+(?:-[a-z]+)*)\s*$/i.exec(subject);
   if(!end)return null;
   const head=end[1],headStart=sentence.indexOf(subject)+subject.lastIndexOf(head);
   const verbStart=match[0].length-match[2].length;
   return {head,headStart,verb:match[2],verbStart};
  };
  const model=firstSubject(reference),learner=firstSubject(text);
  if(model&&learner){
   const expected=model.head.toLowerCase(),actual=learner.head.toLowerCase();
   const pluralize=word=>{
    const irregular={leaf:'leaves',knife:'knives',life:'lives',child:'children',mouse:'mice',person:'people'};
    if(irregular[word])return irregular[word];
    if(/[^aeiou]y$/.test(word))return word.slice(0,-1)+'ies';
    if(/(?:s|x|z|ch|sh)$/.test(word))return word+'es';
    return word+'s';
   };
   const learnerPluralVerb=/^(?:are|were)$/i.test(learner.verb);
   const modelPluralVerb=/^(?:are|were)$/i.test(model.verb);
   if(pluralize(actual)===expected&&learnerPluralVerb&&modelPluralVerb){
    findings.push({start:learner.headStart,end:learner.headStart+learner.head.length,
     original:learner.head,fix:model.head,kind:'Ngữ pháp',
     message:'Chủ ngữ cần dạng số nhiều để đi với '+learner.verb+'.',
     origin:'local',ruleId:'process-subject-number'});
   }else if(actual===expected && learnerPluralVerb!==modelPluralVerb){
    const fix=/^(?:is|are)$/i.test(learner.verb)?(modelPluralVerb?'are':'is'):(modelPluralVerb?'were':'was');
    findings.push({start:learner.verbStart,end:learner.verbStart+learner.verb.length,
     original:learner.verb,fix,kind:'Ngữ pháp',
     message:'Động từ phải hòa hợp với chủ ngữ.',origin:'local',ruleId:'process-verb-agreement'});
   }
  }
 }
}

// Conservative cross-clause pronoun agreement: only unambiguous singular activities
// or plural subjects in a leading concessive clause, with no intervening noun phrase.
const antecedent=/^\s*(?:although|even though|while)\s+((?:(?:online|remote|distance|digital|traditional|face-to-face)\s+)?(?:learning|education|training|working|shopping|technology)|(?:public|private)\s+transport|(?:online|remote|traditional|digital)\s+(?:classes|courses|lessons|services)|(?:private|electric)\s+cars)\s+(is|are|was|were)\s+(?:very\s+|quite\s+|relatively\s+)?[a-z-]+(?:\s+and\s+[a-z-]+)?\s*,\s*(they|it)\b/gi;
for(const m of text.matchAll(antecedent)){
 const plural=/^(?:are|were)$/i.test(m[2]);
 const expected=plural?'they':'it';
 const word=m[3];
 if(word.toLowerCase()===expected)continue;
 const start=m.index+m[0].lastIndexOf(word);
 findings.push({start,end:start+word.length,original:word,fix:expected,message:'Đại từ phải phù hợp với chủ ngữ được thay thế: '+m[1]+' → '+expected+'.',kind:'Ngữ pháp',origin:'local',ruleId:'pronoun-antecedent-agreement'});
}


const commonTypos={visted:'visited',musuem:'museum',muesum:'museum',increse:'increase',increasd:'increased',slighty:'slightly',steadly:'steadily',precentage:'percentage',nubmer:'number',produciton:'production',consuption:'consumption',flucuated:'fluctuated'};
for(const m of text.matchAll(/\b[a-z]+\b/gi)){const fix=commonTypos[m[0].toLowerCase()];if(fix)push(m,fix,'Kiểm tra chính tả của từ.','Chính tả')}
for(const m of text.matchAll(/\b(?:visited|visted|visit)\s+(muse|museum)\b/gi)){const word=m[1],at=m.index+m[0].lastIndexOf(word);findings.push({start:at,end:at+word.length,original:word,fix:'the museum',message:'Danh từ museum cần mạo từ trong cấu trúc này.',kind:'Từ vựng / mạo từ',origin:'local'})}
const trends={increase:'increased',decrease:'decreased',rise:'rose',fall:'fell',decline:'declined',grow:'grew',drop:'dropped'};
const degrees={slight:'slightly',sharp:'sharply',significant:'significantly',steady:'steadily',gradual:'gradually',dramatic:'dramatically'};
const past=/\b(?:19\d{2}|20[012]\d)\b/.test(reference||text);
for(const m of text.matchAll(/\b(slight|sharp|significant|steady|gradual|dramatic)\s+(increase|decrease|rise|fall|decline|grow|drop)\b(?=\s+(?:from|to|by|in|between|during))/gi)){if(/\b(?:a|an|the|this|that|of)\s*$/i.test(text.slice(0,m.index)))continue;push(m,(past?trends[m[2].toLowerCase()]:m[2])+' '+degrees[m[1].toLowerCase()],'Dùng động từ chỉ xu hướng và trạng từ chỉ mức độ; chia thì phù hợp mốc thời gian.','Ngữ pháp / từ loại')}
for(const m of text.matchAll(/\b\d{1,3}(?:\.\d{3})+\b/g))push(m,m[0].replace(/\./g,','),'Nếu đây là số hàng nghìn, dùng dấu phẩy trong tiếng Anh.','Định dạng số');
const modalForms={contributes:'contribute',goes:'go',does:'do',has:'have',makes:'make',causes:'cause',leads:'lead',increases:'increase',reduces:'reduce',helps:'help',provides:'provide',improves:'improve',affects:'affect',creates:'create',allows:'allow',supports:'support',becomes:'become',takes:'take',needs:'need'};
for(const m of text.matchAll(/\b(?:can|could|may|might|must|should|will|would)\s+([a-z]+)\b/gi)){const w=m[1],fix=modalForms[w.toLowerCase()];if(fix){const at=m.index+m[0].lastIndexOf(w);findings.push({start:at,end:at+w.length,original:w,fix,message:'Sau động từ khuyết thiếu dùng động từ nguyên mẫu không to.',kind:'Ngữ pháp',origin:'local'})}}


 // Historical chart: check finite verbs in relative clauses independently of the main verb.
 const historical=Boolean(reference)&&/\b(?:19\d{2}|20[012]\d)\b/.test(reference)&&/\b(?:increased|rose|fell|decreased|declined|grew|remained|fluctuated|reached|peaked|stood|was|were|had|saw)\b/i.test(reference);
 if(historical){
 const pastForms={visit:'visited',visits:'visited',travel:'travelled',travels:'travelled',use:'used',uses:'used',live:'lived',lives:'lived',work:'worked',works:'worked',own:'owned',owns:'owned',buy:'bought',buys:'bought',sell:'sold',sells:'sold',attend:'attended',attends:'attended',study:'studied',studies:'studied',commute:'commuted',commutes:'commuted',consume:'consumed',consumes:'consumed',spend:'spent',spends:'spent',choose:'chose',chooses:'chose',prefer:'preferred',prefers:'preferred',go:'went',goes:'went',have:'had',has:'had',is:'was',are:'were'};
 for(const m of text.matchAll(/\b(?:who|that|which)\s+(?:(?:regularly|usually|often|also)\s+)?([a-z]+)\b/gi)){
 const word=m[1],fix=pastForms[word.toLowerCase()];if(!fix)continue;
 const start=m.index+m[0].lastIndexOf(word);
 findings.push({start,end:start+word.length,original:word,fix,message:'Mệnh đề quan hệ mô tả đối tượng trong giai đoạn quá khứ của câu gốc; dùng quá khứ đơn, không dùng hiện tại đơn.',kind:'Ngữ pháp – thì động từ',origin:'local',ruleId:'historical-relative-tense'});
 }
 }
 for(const m of text.matchAll(/\b(?:visit|visits|visited|visiting|visted)\s+(water park|theme park|amusement park|zoo|museum|aquarium|library|cinema|art gallery)\b(?!s\b)/gi)){
 const word=m[1],start=m.index+m[0].lastIndexOf(word);
 if(findings.some(x=>x.start===start&&x.end===start+word.length))continue;
 findings.push({start,end:start+word.length,original:word,fix:'the '+word,message:'Danh từ đếm được số ít cần từ hạn định. Dùng the khi nói về địa điểm cụ thể trong đề.',kind:'Ngữ pháp – mạo từ',origin:'local',ruleId:'bare-venue'});
 }

return findings;
}
function remoteIssues(json,text){
return (json.matches||[]).filter(m=>Number.isInteger(m.offset)&&Number.isInteger(m.length)&&m.offset>=0&&m.offset+m.length<=text.length).map(m=>({
 start:m.offset,end:m.offset+m.length,original:text.slice(m.offset,m.offset+m.length),
 fix:m.replacements?.[0]?.value||'',message:m.message||'Cần kiểm tra lại.',kind:m.rule?.category?.name||'Ngữ pháp',
 origin:'remote'}));
}
function merge(local,remote){
const out=[];
 // A remote suggestion to change "are" → "is" must not override the
 // contextual correction of a singular subject noun to its intended plural.
 const cleanedRemote=remote.filter(issue=>!local.some(candidate=>
  candidate.ruleId==='process-subject-number'&&
  Math.abs(issue.start-candidate.end)<35&&
  /^(?:are|were)$/i.test(issue.original||'')&&
  /^(?:is|was)$/i.test(issue.fix||'')
 ));
 for(const issue of [...local,...cleanedRemote]){if(out.some(x=>x.start<issue.end&&issue.start<x.end))continue;out.push(issue)}
return out.sort((a,b)=>a.start-b.start);
}
function draw(host,textarea,issues,status){
 host.hidden=false;
 const compact=true;
 host.classList.add('sc-proof-result');
 let html='';
 if(compact){
  html='<p class="sc-proof-compact-line"><strong>Ngữ pháp & chính tả:</strong> '
   +(issues.length?'<span class="review-text">△ '+issues.length+' lỗi cần sửa</span>':'<span class="success-text">✓ Chưa phát hiện lỗi</span>')+'</p>';
 }else{
  html='<h4>'+issues.length+' điểm cần xem lại</h4>';
  if(!issues.length)html+='<p>Chưa phát hiện lỗi theo các quy tắc khả dụng; điều này không đảm bảo bài viết hoàn toàn chính xác.</p>';
 }
 if(issues.length){
  html+=issues.map((issue,i)=>'<div class="sc-proof-item">'+('<small>'+esc(issue.kind)+'</small>')
  +(compact?'<p><strong>'+esc(issue.original||'Đoạn cần sửa')+'</strong> → <strong>'+esc(issue.fix||'Cần kiểm tra')+'</strong></p>':'<p>'+(issue.original?'<del>'+esc(issue.original)+'</del> ':'')+esc(issue.message)+'</p>')
  +(compact?'<p>'+esc(issue.message)+'</p>':'')
  +(issue.fix?(!compact?'<p>Gợi ý: <strong>'+esc(issue.fix)+'</strong></p>':'')+'<button type="button" class="sc-proof-apply" data-sc-apply="'+i+'">Áp dụng sửa</button>':'')+'</div>').join('');
 }
 if(compact)html+='<p class="sc-proof-small">'+esc(status)+' · Kết quả kiểm tra tham khảo.</p>';
 if(!compact)html+='<p class="sc-proof-small">'+esc(status)+' · Đây không phải đánh giá band IELTS.</p>';
 host.innerHTML=html;
 host.querySelectorAll('[data-sc-apply]').forEach(button=>button.onclick=()=>{
  const issue=issues[Number(button.dataset.scApply)],value=textarea.value;
  if(value.slice(issue.start,issue.end)!==issue.original){host.textContent='Nội dung đã thay đổi. Hãy chấm lại.';return;}
  textarea.value=value.slice(0,issue.start)+issue.fix+value.slice(issue.end);
  textarea.dispatchEvent(new Event('input',{bubbles:true}));
  host.textContent=compact?'Đã áp dụng sửa. Hãy chấm lại để kiểm tra.':'Đã áp dụng thay đổi. Bấm kiểm tra lại để cập nhật nhận xét.';
 });
}
async function check(textarea,button,host){
const initial=textarea.value;
const reference=textarea.dataset.scModelAnswer||'';
if(!initial.trim()){draw(host,textarea,[], 'Hãy viết nội dung trước khi kiểm tra');return {checked:false,issues:[],status:'empty'};}
const originalLabel=button.textContent;const local=inspect(initial,reference);if(host.dataset.scCompactProof==='1'){host.hidden=false;host.innerHTML='<p>Đang kiểm tra ngữ pháp & chính tả…</p>';}else draw(host,textarea,local,'Đang kiểm tra mở rộng…');button.disabled=true;button.textContent='Đang kiểm tra…';
let issues=local,status='Kiểm tra nội bộ (ngoại tuyến)';
try{
const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
try{const params=new URLSearchParams({text:initial,language:'en-GB'});
const response=await fetch('https://api.languagetool.org/v2/check',{method:'POST',body:params,signal:controller.signal});
if(!response.ok)throw Error('HTTP '+response.status);
issues=merge(local,remoteIssues(await response.json(),initial));status='Đã kiểm tra mở rộng với LanguageTool';}
finally{clearTimeout(timer)}
}catch(e){status='Không kết nối được dịch vụ mở rộng; sử dụng kiểm tra nội bộ';}
button.disabled=false;button.textContent=originalLabel;
if(textarea.value!==initial){host.textContent='Nội dung đã thay đổi trong lúc kiểm tra. Hãy kiểm tra lại.';return {checked:false,issues:[],status:'stale'};}
draw(host,textarea,issues,status);
return {checked:true,issues,status};
}
/* Allow other Writing exercises to reuse the same local rules, LanguageTool check and actionable corrections. */
window.SmartcomWritingProofreaderAPI=Object.freeze({check,inspect,render:draw});
const isProcessAnalysisField=area=>/\/Practice\/WritingTask1\/Process\//i.test(location.pathname)&&Boolean(area.closest('#main .formgrid'));
function attach(){
// Outweigh lessons review language after completing each Body via their own writing controls.
if(document.body?.dataset?.scProofAfterBodyOnly==='1')return;
document.querySelectorAll('textarea').forEach(area=>{
if(isProcessAnalysisField(area))return;
if(area.dataset.scProofAttached||area.dataset.scUnifiedNative==='1')return;
if(area.readOnly||area.disabled||area.closest('[hidden]'))return;
if(area.id==='analysisNotes'||area.id==='studentName'||area.closest('.pie-note'))return;
if(area.id==='writing'&&document.body.dataset.pieSlug)return; // Pie has enhanced native review.
area.dataset.scProofAttached='1';
const result=document.createElement('div');result.className='sc-proof-result';result.hidden=true;
const nearbyReview=area.id==='writing'?document.getElementById('review'):null;
const exerciseCheck=document.getElementById('checkWrite')||document.getElementById('checkBtn');
if(exerciseCheck && !nearbyReview){
 // Dynamic and Process have their own grading; append advice to that workflow, no second check button.
 area.insertAdjacentElement('afterend',result);
 exerciseCheck.addEventListener('click',()=>{
  if(!area.isConnected||!area.offsetParent||!area.value.trim())return;
  check(area,exerciseCheck,result);
 });
 return;
}
if(nearbyReview){
 // Reuse the existing button instead of creating another one.
 // Capture before the legacy inline handler, preserving the writing draft and controls.
 nearbyReview.addEventListener('click',event=>{
  event.preventDefault();event.stopImmediatePropagation();
  check(area,nearbyReview,result);
 },true);
 area.insertAdjacentElement('afterend',result);
 return;
}
const wrap=document.createElement('div');wrap.className='sc-proof-controls';
const button=document.createElement('button');button.type='button';button.className='sc-proof-btn';button.textContent='Kiểm tra chính tả & ngữ pháp';
wrap.append(button);area.insertAdjacentElement('afterend',wrap);wrap.insertAdjacentElement('afterend',result);
button.onclick=()=>check(area,button,result);
});
}
let queued=false;const observer=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;attach()})});
observer.observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',attach,{once:true});else attach();
})();
