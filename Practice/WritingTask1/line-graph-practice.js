(()=>{'use strict';
const $=id=>document.getElementById(id),slug=document.body.dataset.lineSlug,steps=['Phân tích','Introduction','Overview','Body 1','Body 2','Bài hoàn chỉnh'],parts=['intro','overview','body1','body2'],colors=['#312C6D','#FB8857','#f39b32','#F2544C','#5ED0C5'];let data,student,store,state;
const words=t=>(t.trim().match(/\b[\w’'-]+\b/g)||[]).length;
function esc(x){return String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]))}
const WRITING_CLASSES=['XD25A02.1','XD25A02.2','XD26A03.1','SS26.1','SS25A01.1','SS25IE2','OP.AD.07','OP.ESS.11','TEST'];
function canonicalWritingClass(value){return WRITING_CLASSES.find(x=>x.toLowerCase()===String(value||'').trim().toLowerCase())||''}
function setupWritingClassSelect(){
 const input=$('studentClass');if(!input||input.tagName==='SELECT')return;
 const select=document.createElement('select');select.id='studentClass';select.name=input.name||'studentClass';select.required=true;
 select.className=input.className;select.style.width='100%';
 select.append(new Option('— Chọn lớp —',''));
 WRITING_CLASSES.forEach(code=>select.append(new Option(code,code)));
 select.value=canonicalWritingClass(input.value);
 input.replaceWith(select);
}
function saveWritingStudent(name,className){
 const profile={name,className};
 try{localStorage.setItem('IELTS_PRACTICE_STUDENT',JSON.stringify(profile));for(const storage of [localStorage,sessionStorage]){storage.setItem('IELTS_STUDENT_NAME',name);storage.setItem('IELTS_STUDENT_CLASS',className)}}catch(e){}
}
function getStudent(){try{return JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null')}catch{return null}}
function save(){try{localStorage.setItem(store,JSON.stringify(state))}catch{};try{const text=Object.values(state.drafts||{}).filter(Boolean).join('\n\n');if(text.trim()&&window.SmartcomHistory){window.SmartcomHistory.draft({attemptId:'draft-'+location.pathname,kind:'Practice',skill:'Writing',title:data?.title||document.title,exerciseId:location.pathname,path:location.pathname,text:state.drafts?.full||text,wordCount:(text.match(/\b[\w'-]+\b/g)||[]).length,step:state.step})}}catch{}}
function section(i){return steps[i]}
function showProvenance(){const el=document.querySelector('.task .source:last-of-type');if(!el)return;const type=data.sourceType||'user-pdf';const messages={'external-example':'Số liệu lấy từ bài hướng dẫn luyện IELTS trên website được ghi nguồn. Đây là bài luyện tham khảo, không khẳng định là đề IELTS chính thức.','original':'Bộ số liệu Line Graph giả định, được biên soạn để luyện IELTS Writing Task 1. Không phải thống kê thực tế hoặc đề IELTS chính thức.','source':'Số liệu dựng lại từ tài liệu tham khảo công khai; đề và biểu đồ được trình bày lại để luyện tập.','adapted':'Số liệu tổng hợp lại theo nhóm từ một bài tham khảo công khai; không giữ nguyên toàn bộ cách chia nhóm trong nguồn.','source-simulation':'Dữ liệu minh họa giả định từ một bài hướng dẫn trực tuyến; không phải số liệu thực tế.','user-pdf':'Số liệu chuyển từ PDF bài tập người dùng cung cấp.'};el.textContent=messages[type]||messages.original;if(data.sourceUrl){el.append(' ');const link=document.createElement('a');link.href=data.sourceUrl;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Xem nguồn tham khảo';el.append(link)}}
function charts(){const width=660,height=320,left=61,right=22,top=18,bottom=48;const xs=data.years.map((v,i)=>left+i*(width-left-right)/(data.years.length-1));const values=data.series.flatMap(s=>s.values),high=Math.max(...values),low=Math.min(0,...values),step=Math.max(1,Math.ceil((high-low)/5/5)*5),max=Math.ceil(high/step)*step;const plotH=height-top-bottom;const y=value=>top+(max-value)/max*plotH;const ticks=Array.from({length:Math.round(max/step)+1},(_,i)=>i*step).filter((v,i,a)=>a.length<=12||i%2===0);let grid=ticks.map(v=>'<line x1="'+left+'" y1="'+y(v)+'" x2="'+(width-right)+'" y2="'+y(v)+'" stroke="#FDEADD" stroke-width="1"/><text x="'+(left-9)+'" y="'+(y(v)+4)+'" font-size="12" text-anchor="end" fill="#6C6784">'+v+esc(data.unit==='%'?'%':'')+'</text>').join('');const labels=data.years.map((v,i)=>'<text x="'+xs[i]+'" y="'+(height-21)+'" text-anchor="middle" font-size="'+(data.years.length>8?9:11)+'" fill="#3D3B5E">'+esc(v)+'</text>').join('');let lines=data.series.map((s,i)=>{const pairs=s.values.map((v,j)=>[xs[j],y(v)]);return '<polyline fill="none" stroke="'+colors[i%colors.length]+'" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" points="'+pairs.map(p=>p.join(',')).join(' ')+'"/>'+pairs.map((p,j)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4.2" fill="'+colors[i%colors.length]+'" stroke="white" stroke-width="1.4"><title>'+esc(s.name)+', '+esc(data.years[j])+': '+s.values[j]+' '+esc(data.unit)+'</title></circle>').join('')}).join('');return '<div class="line-chart"><svg viewBox="0 0 '+width+' '+height+'" role="img" aria-label="'+esc(data.title)+'"><rect width="'+width+'" height="'+height+'" rx="12" fill="#fff"/>'+grid+'<line x1="'+left+'" y1="'+top+'" x2="'+left+'" y2="'+(height-bottom)+'" stroke="#85819C"/>'+labels+lines+'</svg></div><div class="legend">'+data.series.map((s,i)=>'<span><span class="swatch" style="background:'+colors[i%colors.length]+'"></span>'+esc(s.name)+'</span>').join('')+'</div><p class="source">Đơn vị: '+esc(data.unit)+'</p>'}
function renderTask(){$('taskTitle').textContent=data.title;$('prompt').textContent=data.prompt;$('chartHost').innerHTML=charts();$('dataTable').innerHTML='<summary>Xem số liệu chi tiết</summary><div class="source">Đơn vị: '+esc(data.unit)+' (tỷ lệ hộ gia đình có Internet).</div><div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:12px"><thead><tr><th style="text-align:left">Quốc gia / Năm</th>'+data.years.map(year=>'<th>'+esc(year)+'</th>').join('')+'</tr></thead><tbody>'+data.series.map(s=>'<tr><th style="text-align:left">'+esc(s.name)+'</th>'+s.values.map(v=>'<td style="text-align:center">'+v+esc(data.unit==='%'?'%':'')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function currentText(){return state.drafts[parts[state.step-1]]||''}
function updateText(){const ta=$('writing');if(!ta)return;const part=state.step===5?'full':parts[state.step-1];state.drafts[part]=ta.value;save();$('wordCount').textContent=words(ta.value)+' từ'}

const HOUSEHOLD_MODEL='The line graph compares the percentage of households with access to the Internet in three countries between 2000 and 2020.\n\nOverall, internet access increased in all three countries. Country A maintained the highest proportion throughout the period, while Countries B and C also experienced substantial growth from considerably lower starting points.\n\nIn 2000, 22% of households in Country A had internet access, compared with 8% in Country B and just 3% in Country C. The figure for Country A then climbed to 45% in 2005 and 70% in 2010, before rising more gradually to 86% in 2015 and 94% in 2020.\n\nMeanwhile, the proportion in Country B increased steadily from 8% to 15% in 2005 and 31% in 2010, before reaching 52% in 2015 and 76% by the end of the period. Country C followed a similar upward pattern, rising from 3% to 6%, 12%, 30% and finally 58%. Although both countries grew considerably, Country B remained ahead of Country C throughout, and the gap between them widened from 5 to 18 percentage points.';
const HOUSEHOLD_STAGES={
 intro:{
  title:'Introduction',
  prompt:'Viết một câu paraphrase đề bài. Nêu loại biểu đồ, đối tượng được so sánh, phạm vi quốc gia và khoảng thời gian; chưa đưa xu hướng hay số liệu chi tiết vào Introduction.',
  words:[
   ['Loại biểu đồ','the line graph / the chart','Dùng để gọi tên biểu đồ.'],
   ['Động từ mô tả','compares / illustrates / shows','The line graph (số ít) + động từ hiện tại đơn.'],
   ['Đối tượng','household internet access','Khả năng tiếp cận Internet của các hộ gia đình.'],
   ['Paraphrase đối tượng','the proportion / percentage of households with internet access','Diễn đạt rõ đây là tỷ lệ hộ gia đình, không phải số hộ tuyệt đối.'],
   ['Phạm vi','in three countries','Ba quốc gia được so sánh.'],
   ['Thời gian','between 2000 and 2020 / from 2000 to 2020','Nêu đúng mốc đầu và cuối.'],
   ['Đơn vị','percentage (%)','Không viết “the number of households” vì dữ liệu là tỷ lệ %.']
  ],
  quiz:[
   {q:'Cụm nào paraphrase chính xác “household internet access”?',o:['the percentage of households with internet access','the number of Internet users','the speed of household internet connections'],a:0,e:'Dữ liệu là tỷ lệ hộ gia đình có Internet, không phải số người dùng hay tốc độ kết nối.'},
   {q:'Chọn động từ phù hợp với chủ ngữ “The line graph”.',o:['compares','compare','comparing'],a:0,e:'The line graph là chủ ngữ số ít; dùng compares/illustrates/shows.'},
   {q:'Cụm nào nêu đúng phạm vi so sánh?',o:['in three countries','among three years','by three households'],a:0,e:'Biểu đồ so sánh tỷ lệ ở ba quốc gia.'},
   {q:'Cách nêu thời gian nào đúng?',o:['between 2000 and 2020','between 2000 to 2020','from 2000 and 2020'],a:0,e:'Dùng between X and Y hoặc from X to Y.'},
   {q:'Thông tin nào cần xuất hiện trong Introduction?',o:['Đối tượng, phạm vi và thời gian','Toàn bộ xu hướng tăng giảm','Nguyên nhân người dân sử dụng Internet'],a:0,e:'Introduction chỉ paraphrase đề; xu hướng để dành cho Overview.'}
  ]
 },
 overview:{
  title:'Overview',
  prompt:'Viết 1–2 câu khái quát xu hướng lớn và đặc điểm nổi bật. Không cần liệt kê toàn bộ số liệu.',
  words:[
   ['Mở đầu tổng quan','Overall / In general / On the whole','Tín hiệu mở đầu Overview.'],
   ['Xu hướng tăng','increase / rise / grow / experience an upward trend','Chọn động từ/cụm danh từ phù hợp.'],
   ['Duy trì vị trí dẫn đầu','remain the highest / maintain the lead','Dùng cho Country A nếu nhận xét phù hợp với toàn kỳ.'],
   ['So sánh tương phản','while / whereas / in contrast','Kết nối các đặc điểm khác nhau.'],
   ['Mức độ tăng','substantial / considerable / significant growth','Chỉ dùng khi mức tăng đủ lớn.']
  ],
  quiz:[
   {q:'Đặc điểm chung nào nên được nêu trong Overview?',o:['Tỷ lệ truy cập Internet tăng ở cả ba quốc gia','Cả ba quốc gia đều giảm','Chỉ Country A có thay đổi'],a:0,e:'Cả ba đường đều tăng từ năm 2000 đến 2020.'},
   {q:'Đặc điểm nổi bật của Country A là gì?',o:['Luôn có tỷ lệ cao nhất','Luôn thấp nhất','Chỉ vượt Country B ở năm cuối'],a:0,e:'Country A đứng đầu ở tất cả các mốc.'},
   {q:'Cách viết nào phù hợp với Overview?',o:['Overall, internet access increased in all three countries.','In 2005, Country B stood at 15%.','People used the Internet because it was cheaper.'],a:0,e:'Overview nêu xu hướng lớn; số liệu chi tiết dành cho Body và không suy diễn nguyên nhân.'},
   {q:'Nên ưu tiên điều gì trong Overview?',o:['Xu hướng chính và điểm nổi bật','Mọi con số ở từng năm','Giải thích nguyên nhân biến động'],a:0,e:'Chọn các đặc điểm nổi bật, tránh biến Overview thành danh sách số liệu.'}
  ]
 },
 body1:{
  title:'Body 1',
  prompt:'Mô tả Country A theo trình tự thời gian, chọn số liệu đầu kỳ, cuối kỳ và những mốc cần thiết để làm rõ xu hướng.',
  words:[
   ['Bắt đầu/kết thúc','stood at / started at / ended at','Dùng để nêu giá trị tại một mốc.'],
   ['Tăng lên mức','rose / increased from ... to ...','From ... to ... nêu hai mức; by nêu lượng thay đổi.'],
   ['Tăng chậm lại','growth slowed / increased more gradually','Dùng khi mức tăng ở giai đoạn sau nhỏ hơn.'],
   ['Đạt gần mức tối đa','reached / climbed to','Dùng cho giá trị cuối hoặc mức đạt được.'],
   ['Đơn vị','percentage / per cent / %','Giữ nhất quán đơn vị phần trăm.']
  ],
  quiz:[
   {q:'Country A tăng từ 22% lên 94%. Cách diễn đạt nào đúng?',o:['rose from 22% to 94%','rose by 94% to 22%','was rose from 22% at 94%'],a:0,e:'From 22% to 94% nêu giá trị đầu và cuối.'},
   {q:'Mức tăng của Country A trong toàn kỳ là bao nhiêu điểm phần trăm?',o:['72 percentage points','72 per cent of households','94 percentage points'],a:0,e:'94 − 22 = 72 percentage points. Không nhầm điểm phần trăm với phần trăm tăng tương đối.'},
   {q:'Cụm nào phù hợp để mô tả tốc độ tăng chậm lại về cuối?',o:['growth slowed towards the end','growth disappeared towards the end','growth remained at zero'],a:0,e:'Country A vẫn tăng, nhưng mức tăng giữa các mốc cuối nhỏ hơn.'},
   {q:'Dữ liệu các năm 2000–2020 nên dùng thì nào?',o:['Quá khứ đơn','Tương lai đơn','Hiện tại hoàn thành bắt buộc'],a:0,e:'Giai đoạn đã kết thúc; mô tả số liệu bằng quá khứ đơn.'}
  ]
 },
 body2:{
  title:'Body 2',
  prompt:'Mô tả Country B và Country C, so sánh mức xuất phát, tốc độ tăng và số liệu cuối kỳ.',
  words:[
   ['Trong khi đó','Meanwhile / By comparison','Chuyển sang nhóm dữ liệu khác.'],
   ['Tăng đáng kể','rise substantially / experience considerable growth','Mô tả mức tăng lớn.'],
   ['Vẫn cao hơn','remain higher than / exceed','So sánh hai quốc gia tại cùng một mốc.'],
   ['Khoảng cách','the gap between ... and ...','Nêu chênh lệch giữa hai tỷ lệ.'],
   ['Cuối giai đoạn','by 2020 / at the end of the period','Mốc kết thúc biểu đồ.']
  ],
  quiz:[
   {q:'Quốc gia nào có tỷ lệ cao hơn giữa Country B và Country C ở cả đầu và cuối kỳ?',o:['Country B','Country C','Hai nước bằng nhau'],a:0,e:'Country B cao hơn Country C tại mọi mốc được cung cấp.'},
   {q:'Country B tăng từ 8% lên 76%. Cách diễn đạt đúng là?',o:['increased from 8% to 76%','increased at 8% by 76%','was increased from 8% into 76%'],a:0,e:'Use increase from X to Y để nêu điểm đầu và điểm cuối.'},
   {q:'Country C tăng từ 3% lên 58%. Mức tăng là bao nhiêu điểm phần trăm?',o:['55 percentage points','58 percentage points','3 percentage points'],a:0,e:'58 − 3 = 55 percentage points.'},
   {q:'Câu so sánh nào đúng cấu trúc?',o:['Country B remained higher than Country C.','Country B remained higher to Country C.','Country B was more higher than Country C.'],a:0,e:'Higher than là cấu trúc so sánh đúng.'}
  ]
 }
};
function householdAnalysisNotes(){
 const series=data.series,years=data.years,fmt=(s,i)=>s.values[i]+'%';
 const first=0,last=years.length-1;
 return [
  ['Đối tượng','Tỷ lệ hộ gia đình có kết nối Internet (percentage of households with internet access).'],
  ['Thời gian','Từ '+years[first]+' đến '+years[last]+'.'],
  ['Đơn vị','Phần trăm (%), không phải số lượng hộ gia đình.'],
  ['Thứ hạng đầu kỳ',series.map(s=>s.name+': '+fmt(s,first)).join(' · ')+' (Country A > B > C).'],
  ['Xu hướng chung','Cả ba quốc gia đều tăng trong giai đoạn được thể hiện.'],
  ['Điểm nổi bật','Country A luôn dẫn đầu; Country B và C cũng tăng đáng kể.'],
  ['Gợi ý chia Body','Body 1: Country A. Body 2: Country B và Country C để đối chiếu hai mức tăng.']
 ];
}
function householdNotesHTML(part){
 const rows=householdAnalysisNotes();
 return '<aside class="note-card"><h3>Ghi chú từ bước phân tích</h3><p class="meta">Các ý dưới đây được mở sau khi em hoàn thành và kiểm tra phần phân tích.</p>'+
 rows.map(([h,v])=>'<div class="note-line"><strong>'+esc(h)+'</strong><div>'+esc(v)+'</div></div>').join('')+
 (part==='intro'?'<div class="note-line"><strong>Checklist Introduction</strong><div>Loại biểu đồ · đối tượng · ba quốc gia · giai đoạn 2000–2020. Chỉ paraphrase đề, chưa nêu xu hướng.</div></div>':'')+
 '<button type="button" class="btn secondary" data-goto-analysis>Xem lại phân tích</button></aside>';
}
function householdQuizHTML(part,stage){
 const answers=(state.householdStageAnswers||{})[part]||{},checked=(state.householdStageChecked||{})[part]===true;
 return stage.quiz.map((q,i)=>'<fieldset class="quiz-item"><legend>'+(i+1)+'. '+esc(q.q)+'</legend>'+
 q.o.map((o,j)=>'<label class="choice"><input type="radio" name="hstage-'+part+'-'+i+'" data-hstage="'+part+'" data-q="'+i+'" value="'+j+'" '+(answers[i]===j?'checked':'')+'><span>'+esc(o)+'</span></label>').join('')+
 (checked?'<div class="inline-feedback">'+(answers[i]===q.a?'<span class="success">✓ Chính xác.</span>':'<span class="error">Chưa đúng.</span> Đáp án: <b>'+esc(q.o[q.a])+'</b>. ')+' '+esc(q.e)+'</div>':'')+
 '</fieldset>').join('');
}
function householdPartBody(part){
 const stage=HOUSEHOLD_STAGES[part],answers=(state.householdStageAnswers||{})[part]||{},checked=(state.householdStageChecked||{})[part]===true,passed=(state.householdStagePassed||{})[part]===true;
 return '<p class="question">'+esc(stage.prompt)+'</p>'+
 '<h3 class="subhead">1. Gợi ý từ vựng và cách diễn đạt</h3><div class="table-wrap"><table class="word-table"><thead><tr><th>Nhóm</th><th>Từ/cụm từ</th><th>Cách dùng</th></tr></thead><tbody>'+
 stage.words.map(w=>'<tr><td>'+esc(w[0])+'</td><td><b>'+esc(w[1])+'</b></td><td>'+esc(w[2])+'</td></tr>').join('')+
 '</tbody></table></div>'+
 '<h3 class="subhead">2. Kiểm tra kiến thức trước khi viết</h3><p class="meta">Chọn đáp án cho tất cả câu hỏi. Cần đạt '+stage.quiz.length+'/'+stage.quiz.length+' câu đúng để mở phần viết.</p>'+
 householdQuizHTML(part,stage)+
 '<div class="buttons"><button class="btn" id="householdStageCheck" data-part="'+part+'">Kiểm tra đáp án</button><span class="meta">'+(passed?'✓ Đã đạt · Phần viết đã mở khóa.':checked?'Chưa đạt yêu cầu · Hãy điều chỉnh đáp án rồi kiểm tra lại.':'Hoàn thành các câu hỏi để mở phần viết.')+'</span></div>'+
 (checked?'<div class="feedback"><b>Kết quả: '+stage.quiz.filter((q,i)=>answers[i]===q.a).length+'/'+stage.quiz.length+' câu đúng.</b></div>':'')+
 (passed?'<h3 class="subhead">3. Thực hành viết '+stage.title+'</h3><div class="writing-layout"><div class="writing-area"><p class="question">'+esc(stage.prompt)+'</p><div class="field"><label for="writing">Bài viết của em</label><textarea id="writing" placeholder="Write in English...">'+esc(state.drafts[part]||'')+'</textarea></div><div class="meta" id="wordCount">'+words(state.drafts[part]||'')+' từ</div><div class="buttons"><button class="btn secondary" id="review">Kiểm tra cơ bản</button></div><div class="feedback" id="feedback" hidden></div></div>'+householdNotesHTML(part)+'</div>':'');
}
function householdStepBody(s){
 if(s===0){
  const qs=[
   {q:'Biểu đồ đang đo lường đại lượng nào?',o:['Số hộ gia đình có Internet (tính bằng hộ)','Tỷ lệ hộ gia đình có kết nối Internet','Tốc độ truy cập Internet của các hộ'],a:1,e:'Trục dọc dùng %, vì vậy đây là tỷ lệ hộ gia đình có kết nối Internet.'},
   {q:'Trục ngang và trục dọc lần lượt thể hiện thông tin nào?',o:['Năm 2000–2020 và tỷ lệ hộ gia đình (%)','Tỷ lệ hộ gia đình (%) và số năm sử dụng Internet','Số quốc gia và số hộ gia đình'],a:0,e:'Trục ngang là các năm 2000, 2005, 2010, 2015, 2020; trục dọc là tỷ lệ phần trăm.'},
   {q:'Thứ hạng các quốc gia vào năm 2000, từ cao xuống thấp, là gì?',o:['Country B → Country A → Country C','Country A → Country B → Country C','Country C → Country B → Country A'],a:1,e:'Năm 2000: Country A 22%, Country B 8%, Country C 3%.'},
   {q:'Nhận xét nào mô tả đúng xu hướng chung?',o:['Cả ba quốc gia đều tăng','Một quốc gia tăng, hai quốc gia giảm','Cả ba dao động quanh mức ban đầu'],a:0,e:'Giá trị năm 2020 đều cao hơn năm 2000 ở cả ba quốc gia.'},
   {q:'Đặc điểm nào nổi bật nhất của Country A?',o:['Luôn có tỷ lệ cao nhất trong cả giai đoạn','Bắt đầu thấp nhất và kết thúc cao nhất','Giảm liên tục sau năm 2010'],a:0,e:'Country A dẫn đầu ở cả năm mốc; tỷ lệ tăng từ 22% lên 94%.'},
   {q:'Cách chia hai đoạn Body nào hợp lý nhất?',o:['Body 1: Country A; Body 2: Country B và Country C','Body 1: 2000–2010; Body 2: 2015–2020, không phân biệt quốc gia','Body 1: Country A và B; Body 2: nguyên nhân sử dụng Internet'],a:0,e:'Tách Country A để làm rõ vị trí dẫn đầu; ghép B và C để so sánh hai đường còn lại.'}
  ];
  const saved=state.householdAnswers||{},checked=state.householdChecked===true;
  return '<p class="question">Quan sát biểu đồ, đọc đơn vị và lựa chọn đáp án cho từng câu. Phần giải thích chỉ xuất hiện sau khi em nhấn “Kiểm tra phân tích”.</p><div class="info"><b>Thứ tự phân tích:</b> xác định đối tượng và đơn vị → đọc mốc thời gian → so sánh điểm đầu → nhận diện xu hướng → chọn đặc điểm nổi bật → quyết định cách chia Body.</div>'+
   qs.map((q,i)=>'<fieldset class="quiz-item"><legend>'+(i+1)+'. '+esc(q.q)+'</legend>'+q.o.map((o,j)=>'<label class="choice"><input type="radio" name="household-q-'+i+'" data-household-q="'+i+'" value="'+j+'" '+(saved[i]===j?'checked':'')+'><span>'+esc(o)+'</span></label>').join('')+
   (checked?'<div class="inline-feedback">'+(saved[i]===q.a?'<span class="success">✓ Chính xác.</span>':'<span class="error">Chưa chính xác.</span> Đáp án đúng: <b>'+esc(q.o[q.a])+'</b>. ')+' '+esc(q.e)+'</div>':'')+'</fieldset>').join('')+
   '<div class="buttons"><button class="btn" id="householdCheck" type="button">Kiểm tra phân tích</button><span class="meta">'+(checked?'Đã kiểm tra · Có thể sửa đáp án và kiểm tra lại.':'Trả lời đủ 6 câu để mở nút Bước tiếp.')+'</span></div>'+
   (checked?'<div class="feedback"><b>Kết quả: '+qs.filter((q,i)=>saved[i]===q.a).length+'/'+qs.length+' câu đúng.</b><p>Ghi chú phân tích đã được lưu và sẽ xuất hiện bên cạnh phần Introduction.</p></div>':'');
 }
 if(s>=1&&s<=4)return householdPartBody(parts[s-1]);
 if(s===5){
  const combined=parts.map(p=>state.drafts[p]||'').filter(Boolean).join('\n\n'),textValue=state.drafts.full||combined;
  return '<p class="question">Ghép bốn phần thành bài Task 1 hoàn chỉnh. Kiểm tra bố cục, tính nhất quán của đơn vị và độ dài tối thiểu 150 từ.</p><div class="writing-layout"><div class="writing-area"><div class="buttons"><button class="btn secondary" id="assemble">Ghép từ 4 phần đã viết</button><button class="btn secondary" id="download">Tải bài viết (.txt)</button></div><div class="field"><label for="writing">Bài viết hoàn chỉnh</label><textarea id="writing" style="min-height:360px">'+esc(textValue)+'</textarea></div><div class="meta" id="wordCount">'+words(textValue)+' từ</div><div class="buttons"><button class="btn" id="review">Kiểm tra bài viết</button><button class="btn secondary" id="showModel">Xem bài tham khảo</button></div><div class="feedback" id="feedback" hidden></div><div class="model" id="modelAnswer" hidden><b>Bài tham khảo</b><p>'+esc(HOUSEHOLD_MODEL)+'</p></div></div>'+householdNotesHTML('full')+'</div>';
 }
 return '';
}
function wireHouseholdStep(){
 document.querySelectorAll('[data-household-q]').forEach(el=>el.onchange=()=>{state.householdAnswers=state.householdAnswers||{};state.householdAnswers[Number(el.dataset.householdQ)]=Number(el.value);state.householdChecked=false;save();render()});
 const check=$('householdCheck');if(check)check.onclick=()=>{const a=state.householdAnswers||{};if(Object.keys(a).length<6){alert('Vui lòng trả lời đủ 6 câu trước khi kiểm tra.');return}state.householdChecked=true;save();render()};
 document.querySelectorAll('[data-hstage]').forEach(el=>el.onchange=()=>{const p=el.dataset.hstage,i=Number(el.dataset.q);state.householdStageAnswers=state.householdStageAnswers||{};state.householdStageAnswers[p]=state.householdStageAnswers[p]||{};state.householdStageAnswers[p][i]=Number(el.value);state.householdStageChecked=state.householdStageChecked||{};state.householdStagePassed=state.householdStagePassed||{};state.householdStageChecked[p]=false;state.householdStagePassed[p]=false;save();render()});
 const stageCheck=$('householdStageCheck');if(stageCheck)stageCheck.onclick=()=>{const p=stageCheck.dataset.part,stage=HOUSEHOLD_STAGES[p],a=(state.householdStageAnswers||{})[p]||{};if(Object.keys(a).length<stage.quiz.length){alert('Vui lòng trả lời đủ '+stage.quiz.length+' câu trước khi kiểm tra.');return}state.householdStageChecked=state.householdStageChecked||{};state.householdStagePassed=state.householdStagePassed||{};state.householdStageChecked[p]=true;state.householdStagePassed[p]=stage.quiz.every((q,i)=>a[i]===q.a);save();render()};
 document.querySelectorAll('[data-goto-analysis]').forEach(b=>b.onclick=()=>move(0));
 if($('writing'))$('writing').oninput=updateText;
 if($('review'))$('review').onclick=review;
 const modelBtn=$('showModel');if(modelBtn)modelBtn.onclick=()=>{$('modelAnswer').hidden=!$('modelAnswer').hidden};
 if($('assemble'))$('assemble').onclick=()=>{state.drafts.full=parts.map(p=>state.drafts[p]||'').filter(Boolean).join('\n\n');save();render()};
 if($('download'))$('download').onclick=()=>{const content=data.title+'\n'+state.name+' | '+state.className+'\n\n'+(state.drafts.full||'');const blob=new Blob([content],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='IELTS_Writing_Task1_Household_Internet_Access.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
}

function stepBody(){const s=state.step;if(slug==='household-internet-access')return householdStepBody(s);if(s===0){if(slug==='household-internet-access'){const qs=[
{q:'1. Biểu đồ đang đo lường đại lượng nào?',o:['Số hộ gia đình có Internet (tính bằng hộ)','Tỷ lệ hộ gia đình có kết nối Internet','Tốc độ truy cập Internet của các hộ'],a:1,e:'Đơn vị là %, tức percentage of households with internet access — tỷ lệ hộ gia đình có kết nối Internet.'},
{q:'2. Trục ngang và trục dọc lần lượt thể hiện thông tin nào?',o:['Năm 2000–2020 và tỷ lệ hộ gia đình (%)','Tỷ lệ hộ gia đình (%) và số năm sử dụng Internet','Số quốc gia và số hộ gia đình'],a:0,e:'Trục ngang thể hiện các mốc năm 2000, 2005, 2010, 2015 và 2020; trục dọc thể hiện tỷ lệ phần trăm.'},
{q:'3. Ở đầu giai đoạn (năm 2000), thứ tự các quốc gia theo tỷ lệ truy cập Internet từ cao xuống thấp là gì?',o:['Country B → Country A → Country C','Country A → Country B → Country C','Country C → Country B → Country A'],a:1,e:'Đối chiếu điểm đầu của ba đường trên biểu đồ để xác định thứ hạng.'},
{q:'4. Nhận xét nào mô tả chính xác xu hướng chung của ba quốc gia?',o:['Cả ba đều tăng trong toàn giai đoạn','Một quốc gia tăng, hai quốc gia giảm','Cả ba đều dao động quanh mức ban đầu'],a:0,e:'So sánh điểm đầu và điểm cuối của từng đường; cả ba đều kết thúc ở mức cao hơn.'},
{q:'5. Đặc điểm nào phân biệt Country A với Country B và Country C?',o:['Country A luôn đứng đầu nhưng mức tăng chậm lại về cuối kỳ','Country A bắt đầu thấp nhất và vượt lên đứng đầu ở cuối kỳ','Country A giảm liên tục sau năm 2010'],a:0,e:'Quan sát vị trí đường A ở các mốc và độ dốc của đường trong những năm cuối.'},
{q:'6. Cách chia thông tin cho hai đoạn Body nào hợp lý nhất?',o:['Body 1: Country A; Body 2: Country B và Country C','Body 1: năm 2000–2010; Body 2: năm 2015–2020, không phân biệt quốc gia','Body 1: Country A và B; Body 2: nguyên nhân người dân dùng Internet'],a:0,e:'Nhóm Country A riêng để làm rõ đường luôn dẫn đầu; nhóm B và C trong cùng đoạn để so sánh hai đường có mức xuất phát thấp hơn.'}
];const saved=state.householdAnswers||{};const checked=state.householdChecked===true;return '<p class="question">Quan sát biểu đồ, đọc trục và lựa chọn đáp án phù hợp cho từng câu hỏi. Hãy tự phân tích trước khi xem phần giải thích.</p><div class="info"><b>Lưu ý:</b> Đừng vội đọc từng con số. Trước tiên hãy xác định biểu đồ đo lường điều gì, đơn vị là gì và các đường có xu hướng ra sao.</div>'+qs.map((q,i)=>'<fieldset style="border:1px solid #FDEADD;border-radius:12px;padding:12px;margin:12px 0"><legend style="font-weight:800;padding:0 5px">'+esc(q.q)+'</legend>'+q.o.map((o,j)=>'<label style="display:flex;gap:9px;align-items:flex-start;padding:9px;border:1px solid #FDEADD;border-radius:8px;margin:7px 0;cursor:pointer;background:'+(saved[i]===j?'#FEF4EE':'#fff')+'"><input type="radio" name="household-q-'+i+'" data-household-q="'+i+'" value="'+j+'" '+(saved[i]===j?'checked':'')+' style="margin-top:3px"><span>'+esc(o)+'</span></label>').join('')+(checked?'<div style="padding:9px;background:#FEF9F5;border-radius:8px;font-size:12px">'+(saved[i]===q.a?'<span style="color:#13756B;font-weight:800">✓ Chính xác.</span>':'<span style="color:#ba3349;font-weight:800">Chưa chính xác.</span> Đáp án đúng: <b>'+esc(q.o[q.a])+'</b>. ')+' '+esc(q.e)+'</div>':'')+'</fieldset>').join('')+'<div class="buttons"><button class="btn" id="householdCheck" type="button">Kiểm tra đáp án</button><span class="meta">'+(checked?'Đã kiểm tra · Có thể thay lựa chọn và kiểm tra lại.':'Chọn đáp án cho cả 6 câu rồi kiểm tra.')+'</span></div>'+(checked?'<div class="feedback"><b>Kết quả: '+qs.filter((q,i)=>saved[i]===q.a).length+'/'+qs.length+' câu đúng.</b><p>Hãy dùng các nhận xét đã rút ra để chuẩn bị cho Introduction, Overview và hai đoạn Body.</p></div>':'');}return '<h2>Phân tích dữ liệu</h2><div class="question"><b>Định hướng:</b> '+esc(data.dataType==='Dynamic'?'Tìm xu hướng chính, mức tăng giảm, điểm cực trị và mốc giao nhau. Chú ý đơn vị, không mặc định là phần trăm.':'So sánh các nhóm giữa các biểu đồ; không mô tả tăng/giảm theo thời gian khi không có mốc năm.')+'</div><div class="checklist">'+data.guide.map((x,i)=>'<label><input type="checkbox" data-check="'+i+'" '+(state.checked[i]?'checked':'')+'><span>'+esc(x)+'</span></label>').join('')+'</div><div class="field"><label for="analysisNotes">Ghi chú phân tích của em</label><textarea id="analysisNotes" placeholder="Điểm lớn nhất, nhỏ nhất, khác biệt nổi bật, cách chia Body 1–2...">'+esc(state.notes||'')+'</textarea></div>';} if(s===5){const combined=parts.map(p=>state.drafts[p]||'').filter(Boolean).join('\n\n');return '<h2>Bài viết hoàn chỉnh</h2><p class="meta">Tổng hợp 4 phần thành bài IELTS Writing Task 1 (khuyến nghị từ 150 từ).</p><div class="field"><label for="writing">Bài viết của em</label><textarea id="writing" rows="17">'+esc(state.drafts.full||combined)+'</textarea></div><div class="meta" id="wordCount">'+words(state.drafts.full||combined)+' từ</div><div class="buttons"><button class="btn secondary" id="assemble" type="button">Gộp lại từ 4 phần</button><button class="btn" id="download" type="button">Tải bài viết (.txt)</button></div><div class="buttons"><button class="btn secondary" id="review" type="button">Kiểm tra cơ bản</button></div><div class="feedback" id="feedback" hidden></div>'}
const part=parts[s-1],hints={intro:"Paraphrase đối tượng, địa điểm và số liệu/đơn vị. Không nêu xu hướng cụ thể.",overview:"Nêu 2–3 đặc điểm nổi bật nhất, chưa cần liệt kê toàn bộ số liệu.",body1:"Nhóm thông tin theo đặc điểm nổi bật hoặc xu hướng tương đồng.",body2:"Trình bày các nhóm còn lại và so sánh có chọn lọc."};return '<h2>Viết '+esc(section(s))+'</h2><div class="question">'+esc(hints[part])+'</div><div class="field"><label for="writing">Bài viết của em</label><textarea id="writing" placeholder="Write in English...">'+esc(state.drafts[part]||'')+'</textarea></div><div class="meta" id="wordCount">'+words(state.drafts[part]||'')+' từ</div><div class="buttons"><button class="btn secondary" id="review" type="button">Kiểm tra cơ bản</button>'+(part==='overview'?'<button class="btn secondary" id="modelToggle" type="button">Xem ví dụ Overview</button>':'')+'</div><div class="feedback" id="feedback" hidden></div>'+(part==='overview'?'<div class="model" id="model" hidden><b>Gợi ý Overview (tham khảo)</b><p>'+esc(data.overview)+'</p></div>':'')}
function render(){if(!data)return;const s=state.step;$('welcome').hidden=state.started;$('workspace').hidden=!state.started;if(!state.started){$('studentName').value=student?.name||'';$('studentClass').value=student?.className||'';return}$('studentInfo').textContent=state.name+' · '+state.className;$('stepNav').innerHTML=steps.map((x,i)=>'<button type="button" data-step="'+i+'" class="'+(s===i?'active':'')+' '+(i<s?'done':'')+'">'+(i+1)+'. '+x+'</button>').join('');$('progress').style.width=(s+1)/steps.length*100+'%';$('stepTitle').textContent=section(s);$('stepRoot').innerHTML=stepBody();$('stepNav').querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>move(Number(b.dataset.step)));if($('analysisNotes'))$('analysisNotes').oninput=e=>{state.notes=e.target.value;save()};document.querySelectorAll('[data-check]').forEach(b=>b.onchange=e=>{state.checked[Number(e.target.dataset.check)]=e.target.checked;save()});if(slug==='household-internet-access'){wireHouseholdStep();const back=$('backStep'),next=$('nextStep');if(back){back.disabled=s===0;back.onclick=()=>move(s-1)}if(next){const canNext=s===0?state.householdChecked===true:s>=1&&s<=4?(state.householdStagePassed||{})[parts[s-1]]===true:s<5;next.hidden=s===5||!canNext;next.disabled=!canNext;next.textContent=s===4?'Bài hoàn chỉnh →':'Bước tiếp: '+(steps[s+1]||'');next.onclick=()=>move(s+1)}return}if($('writing'))$('writing').oninput=updateText;if($('modelToggle'))$('modelToggle').onclick=()=>{$('model').hidden=!$('model').hidden};if($('review'))$('review').onclick=review;if($('assemble'))$('assemble').onclick=()=>{state.drafts.full=parts.map(p=>state.drafts[p]||'').filter(Boolean).join('\n\n');save();render()};if($('download'))$('download').onclick=()=>{const blob=new Blob([data.title+'\n'+state.name+' | '+state.className+'\n\n'+(state.drafts.full||'')],{type:'text/plain;charset=utf-8'});const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='IELTS_Writing_Task1_'+slug+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}}
function review(){const t=$('writing')?.value.trim()||'',found=[];if(!t)found.push('Chưa có nội dung để kiểm tra.');if(slug==='household-internet-access'){const add=(title,detail)=>found.push('<div class="flag warn"><b>'+title+'</b><div>'+detail+'</div></div>');if(state.step===1){if(!/(line graph|chart|graph)/i.test(t))add('Loại biểu đồ','Introduction nên nêu đây là line graph/chart.');if(!/(household|households).{0,55}(internet|access)|(internet|access).{0,55}(household|households)/i.test(t))add('Đối tượng','Kiểm tra xem câu đã nêu rõ tỷ lệ hộ gia đình có Internet chưa.');if(!/2000/.test(t)||!/2020/.test(t))add('Khoảng thời gian','Cần nêu đủ hai mốc 2000 và 2020.');if(/\b(overall|increased|increasing|rose|growth|declined|fell)\b/i.test(t))add('Chức năng Introduction','Không đưa xu hướng vào Introduction; dành nhận xét này cho Overview.');}if(state.step===2){if(!/\b(overall|in general|on the whole)\b/i.test(t))add('Tín hiệu tổng quan','Có thể mở đầu bằng Overall / In general / On the whole.');if(!/(all three|three countries|each country)/i.test(t))add('Xu hướng chung','Kiểm tra xem em đã khái quát xu hướng của cả ba quốc gia chưa.');if(!/(country\s*a|highest|lead)/i.test(t))add('Đặc điểm nổi bật','Cân nhắc nêu Country A luôn giữ vị trí cao nhất.');if(/because|due to|owing to/i.test(t))add('Không suy diễn nguyên nhân','Biểu đồ không cung cấp lý do khiến tỷ lệ thay đổi.');}if(state.step===3){if(!/country\s*a/i.test(t))add('Độ bao phủ','Body 1 cần tập trung mô tả Country A.');if(!/22/.test(t)||!/94/.test(t))add('Số liệu đầu/cuối','Kiểm tra việc sử dụng hai mốc nổi bật: 22% năm 2000 và 94% năm 2020.');}if(state.step===4){if(!/country\s*b/i.test(t)||!/country\s*c/i.test(t))add('Độ bao phủ','Body 2 cần đề cập cả Country B và Country C.');if(!/76/.test(t)||!/58/.test(t))add('Số liệu cuối kỳ','Kiểm tra số liệu năm 2020: Country B 76%, Country C 58%.');}if(state.step===5){if(words(t)<150)add('Độ dài','Bài Task 1 cần tối thiểu 150 từ; hiện có '+words(t)+' từ.');const paras=t.split(/\n\s*\n/).filter(x=>x.trim());if(paras.length!==4)add('Bố cục','Nên trình bày thành 4 đoạn: Introduction, Overview, Body 1 và Body 2.');for(const c of ['A','B','C'])if(!new RegExp('country\\s*'+c,'i').test(t))add('Độ bao phủ','Kiểm tra xem bài đã đề cập Country '+c+' chưa.');if(/\b(number of households|number of internet users)\b/i.test(t))add('Đơn vị','Biểu đồ thể hiện tỷ lệ (%) hộ gia đình, không phải số lượng hộ hoặc người dùng.');}const el=$('feedback');el.hidden=false;el.innerHTML='<b>Nhận xét tự động theo checklist</b>'+(found.length?found.join(''):'<div class="flag good">Chưa phát hiện vấn đề trong các mục kiểm tra cơ bản. Em vẫn cần tự đối chiếu số liệu và ngữ pháp. </div>')+'<p class="meta">Đây là công cụ rà soát theo quy tắc, không phải chấm điểm IELTS hoặc đánh giá toàn diện.</p>';return}if(state.step===5&&words(t)<150)found.push('Task 1 thường yêu cầu tối thiểu 150 từ.');if(state.step!==1&&!/\d/.test(t)&&state.step!==2)found.push('Nên có số liệu phù hợp để hỗ trợ các nhận xét chính.');const el=$('feedback');el.hidden=false;el.textContent=found.length?found.join(' '):'Chưa thấy lỗi theo các quy tắc kiểm tra cơ bản. Đây không phải chấm band IELTS tự động.'}
function move(i){if(i<0||i>=6)return;state.step=i;save();render();const top=$('stepNav').getBoundingClientRect().top+scrollY-90;scrollTo({top,behavior:'smooth'})}
async function init(){try{setupWritingClassSelect();const r=await fetch('../../line-graph-data.json?v=20261117-01',{cache:'no-store'});if(!r.ok)throw Error('Không tải được dữ liệu đề');data=(await r.json())[slug];if(!data)throw Error('Không tìm thấy bài');document.title=data.title+' — Writing Task 1';$('title').textContent=data.title;$('type').textContent='LINE GRAPH · '+data.dataType.toUpperCase();renderTask();showProvenance();student=getStudent();store='SC_WT1_LINE_V1_'+slug+'_'+((student?.name||'guest')+'|'+(student?.className||'')).toLowerCase();try{state=JSON.parse(localStorage.getItem(store)||'null')}catch{}state=state||{started:false,name:'',className:'',step:0,checked:{},notes:'',drafts:{}};state.drafts=state.drafts||{};state.checked=state.checked||{};state.householdAnswers=state.householdAnswers||{};state.householdStageAnswers=state.householdStageAnswers||{};state.householdStageChecked=state.householdStageChecked||{};state.householdStagePassed=state.householdStagePassed||{};if(!Number.isInteger(state.step)||state.step<0||state.step>=steps.length)state.step=0;if(!state.started&&student?.name?.trim()&&canonicalWritingClass(student.className)){state.started=true;state.name=student.name.trim();state.className=student.className.trim();save();}$('start').onclick=()=>{const name=$('studentName').value.trim(),cls=$('studentClass').value.trim();if(!name){$('startError').textContent='Vui lòng nhập họ tên.';return}const chosen=canonicalWritingClass(cls);if(!chosen){$('startError').textContent='Vui lòng chọn lớp trong danh sách có sẵn.';return}state.name=name;state.className=chosen;state.started=true;saveWritingStudent(name,chosen);store='SC_WT1_LINE_V1_'+slug+'_'+(name+'|'+chosen).toLowerCase();save();render()};render()}catch(e){$('loadError').textContent='Không tải được bài: '+e.message}}
init();
})();