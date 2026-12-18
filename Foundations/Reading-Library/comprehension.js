(()=>{'use strict';
const root=document.getElementById('libraryQuiz');if(!root)return;
const bank=window.SC_LIBRARY_QUIZ_BANK||{};
const profile=()=>{try{const p=JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null');return p?.name&&p.className?(p.name+'|'+p.className).toLowerCase():'guest'}catch{return'guest'}};
const key=id=>'SC_LIBRARY_COMPREHENSION_V1_'+profile()+'_'+id;
const read=id=>{try{return JSON.parse(localStorage.getItem(key(id))||'[]')}catch{return[]}};
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const button=(text,fn)=>{const b=el('button',text,'lc-button');b.type='button';b.onclick=fn;return b};
const sentences=p=>p.match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)/g)?.map(x=>x.trim()).filter(x=>x.split(/\s+/).length>=9)||[];
function fallback(a){
 const all=a.paragraphs.flatMap((p,i)=>sentences(p).map(t=>({t,i})));
 const used=new Set(),out=[];
 // Source-location and exact-word checks only: do not pretend these measure inference.
 for(let i=0;i<a.paragraphs.length&&out.length<4;i++){
 const pool=all.filter(x=>x.i===i);const target=pool.find(x=>!a.paragraphs.some((p,j)=>j!==i&&p.includes(x.t)));if(!target)continue;
 const options=a.paragraphs.map((_,j)=>'Paragraph '+(j+1));
 if(options.length>1)out.push(['Evidence Location','Which paragraph contains this information? “'+target.t+'”',options,i,i,'This statement appears in paragraph '+(i+1)+'.',target.t]);
 }
 for(const x of all){
 if(out.length>=8)break;
 const words=[...x.t.matchAll(/\b[a-zA-Z]{6,}\b/g)].filter(m=>m.index>0&&!used.has(m[0].toLowerCase()));
 const w=words.find(m=>!/\b(?:because|however|although|another|through|during|between|should|within|before|around|different|important)\b/i.test(m[0]));if(!w)continue;
 const blank=x.t.slice(0,w.index)+'________'+x.t.slice(w.index+w[0].length);
 const alternatives=[...new Set(all.flatMap(y=>y.t.match(/\b[a-zA-Z]{6,}\b/g)||[]).map(z=>z.toLowerCase()))].filter(z=>z!==w[0].toLowerCase()&&Math.abs(z.length-w[0].length)<=2);
 if(alternatives.length<3)continue;
 used.add(w[0].toLowerCase());const opts=alternatives.slice(0,3);const correct=out.length%4;opts.splice(correct,0,w[0].toLowerCase());
 out.push(['Text Detail','Complete the sentence using the exact word from the article: '+blank,opts,correct,x.i,'The original sentence uses “'+w[0]+'”.',x.t]);
 }
 return out;
}
function mount(a){
 document.getElementById('reader')?.classList.remove('lc-testing');
 root.scrollTop=0;root.replaceChildren();const authored=!!bank[a.id],qs=bank[a.id]||fallback(a);
 const heading=el('div',undefined,'lc-heading');heading.append(el('h2','Reading Comprehension Check'),el('p',authored?'Kiểm tra ý chính, chi tiết, từ vựng, suy luận và tổng hợp.':'Quick Text Check · Kiểm tra tìm dẫn chứng và nhận diện chi tiết; chưa đánh giá suy luận hay ý chính.' ));
 root.append(heading);
 const history=read(a.id);if(history.length){const last=history[history.length-1];root.append(el('p','Lần gần nhất: '+last.score+'/'+last.total+' câu đúng · '+new Date(last.at).toLocaleDateString('vi-VN'),'lc-history'));}
 if(!qs.length){root.append(el('p','Bài này chưa có câu hỏi phù hợp.'));return}
 const start=button('Bắt đầu kiểm tra · '+qs.length+' câu',()=>run());root.append(start);
 function run(){
 document.getElementById('reader')?.classList.add('lc-testing');
 start.hidden=true;const started=Date.now(),reading=Math.floor(window.SmartcomReadingLibraryTools?.getElapsed?.()||0);
 const panel=el('div',undefined,'lc-panel');root.append(panel);
 const progress=el('p','0/'+qs.length+' câu đã trả lời','lc-progress');panel.append(progress);
 const chosen=new Map(),cards=[];
 const submit=button('Nộp bài kiểm tra',finish);submit.disabled=true;
 qs.forEach((q,i)=>{
 const card=el('fieldset',undefined,'lc-question');card.append(el('legend',q[0]),el('p',(i+1)+'. '+q[1],'lc-prompt'));
 q[2].forEach((o,j)=>{const label=el('label',undefined,'lc-option'),input=el('input');input.type='radio';input.name='lc-'+i;input.value=j;input.addEventListener('change',()=>{chosen.set(i,j);progress.textContent=chosen.size+'/'+qs.length+' câu đã trả lời';submit.disabled=chosen.size!==qs.length});label.append(input,el('span',o));card.append(label)});
 panel.append(card);cards.push(card);
 });panel.append(submit);
 root.scrollTop=0;const readingPane=document.querySelector('#lcWorkspace>.lc-reading-pane');if(readingPane)readingPane.scrollTop=0;
 document.getElementById('lcWorkspace')?.scrollIntoView({behavior:'instant',block:'start'});
 function finish(){
 submit.disabled=true;submit.hidden=true;
 const categories={},detail=[];let score=0;
 qs.forEach((q,i)=>{const correct=chosen.get(i)===q[3];if(correct)score++;const stat=categories[q[0]]||{correct:0,total:0};stat.total++;stat.correct+=Number(correct);categories[q[0]]=stat;detail.push({question:q[1],selected:chosen.get(i),correct:q[3],category:q[0]});
 const card=cards[i];card.querySelectorAll('input').forEach(x=>x.disabled=true);card.querySelectorAll('label')[q[3]]?.classList.add('lc-correct');if(!correct)card.querySelectorAll('label')[chosen.get(i)]?.classList.add('lc-wrong');
 const review=el('div',undefined,'lc-review');review.append(el('strong',correct?'Chính xác':'Đáp án đúng: '+q[2][q[3]]),el('p',q[5]),el('blockquote',q[6]||a.paragraphs[q[4]]||''));review.append(button('Xem đoạn '+(q[4]+1),()=>{document.querySelectorAll('#articleText p')[q[4]]?.scrollIntoView({behavior:'smooth',block:'center'})}));card.append(review);
 });
 const record={at:new Date().toISOString(),article:a.id,kind:authored?'authored':'text-check',score,total:qs.length,categories,readingSeconds:reading,quizSeconds:Math.round((Date.now()-started)/1000),detail};
 const report=el('div',undefined,'lc-report');report.append(el('h3','Reading Comprehension Report'),el('strong',score+'/'+qs.length+' · '+Math.round(score/qs.length*100)+'%','lc-score'),el('p','Thời gian đọc tích lũy: '+Math.floor(reading/60)+' phút '+reading%60+' giây · Thời gian kiểm tra: '+record.quizSeconds+' giây'));
 Object.entries(categories).forEach(([name,v])=>{const line=el('div',undefined,'lc-stat');line.append(el('span',name),el('b',v.correct+'/'+v.total));const track=el('div',undefined,'lc-track'),fill=el('i');fill.style.width=(v.correct/v.total*100)+'%';track.append(fill);line.append(track);report.append(line)});
 const weak=Object.entries(categories).filter(([,v])=>v.correct<v.total).map(([n])=>n);report.append(el('p',weak.length?'Nên ôn lại: '+weak.join(', '):'Bạn đã trả lời đúng toàn bộ câu hỏi trong lần kiểm tra này.'));
 let saved=false;try{localStorage.setItem(key(a.id),JSON.stringify([...read(a.id),record].slice(-30)));saved=true}catch{}
 report.append(el('p',saved?'Đã lưu kết quả trên trình duyệt của học sinh.':'Không thể lưu kết quả trên trình duyệt.'),button('Làm lại bài kiểm tra',()=>{mount(a);root.querySelector('.lc-button')?.click()}));panel.prepend(report);report.scrollIntoView({behavior:'smooth',block:'start'});
 }
 }
}
window.SmartcomLibraryQuiz={mount,last:id=>read(id).slice(-1)[0]||null};
})();