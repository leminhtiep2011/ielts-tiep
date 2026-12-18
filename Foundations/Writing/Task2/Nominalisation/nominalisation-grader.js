/* Writing Task 2 Nominalisation – on-demand proofreading, focused revision guidance.
   LanguageTool is called only after clicking "Chấm & chữa"; no external request on typing. */
(function(root){
'use strict';
const SPELLINGS={
 enviroment:'environment',enviroments:'environments',goverment:'government',goverments:'governments',
 studens:'students',studentss:'students',educaton:'education',eduction:'education',
 acess:'access',acesss:'access',acces:'access',accomodation:'accommodation',
 opportunites:'opportunities',opportunties:'opportunities',opportunitites:'opportunities',
 benifit:'benefit',benifits:'benefits',benefical:'beneficial',recieve:'receive',recieved:'received',
 availibility:'availability',avaibility:'availability',devlopment:'development',
 developement:'development',developped:'developed',improvment:'improvement',
 improvmement:'improvement',incresing:'increasing',decrese:'decrease',
 consuption:'consumption',conslusion:'conclusion',collabration:'collaboration',
 govermental:'governmental',comunication:'communication',communcation:'communication',
 technolgy:'technology',technolgies:'technologies',definately:'definitely',
 signifcant:'significant',significanly:'significantly',neccessary:'necessary',
 independant:'independent',fundemental:'fundamental',convinient:'convenient',
 tranning:'training',traning:'training',expendituree:'expenditure',
 particpation:'participation',increasement:'increase',
 influencial:'influential',influncial:'influential',
 geograpical:'geographical',univeristy:'university',univeristies:'universities',
 misundertandings:'misunderstandings',responsiblity:'responsibility'
};
const RULES=[
 {kind:'grammar',rx:/\ba\s+(?:increase|improvement|expansion|advantage|investment|opportunity)\b/gi,
  message:'Mạo từ trước danh từ mở đầu bằng âm nguyên âm: dùng “an”.',replacement:m=>m.replace(/^a\s+/i,'an ')},
 {kind:'grammar',rx:/\ban\s+(?:reduction|decrease|decline|development|student|benefit|government)\b/gi,
  message:'Kiểm tra mạo từ “a/an” trước danh từ bắt đầu bằng âm phụ âm.',replacement:m=>m.replace(/^an\s+/i,'a ')},
 {kind:'grammar',rx:/\b(?:students|learners|workers|teachers|employees)\s+has\b/gi,
  message:'Chủ ngữ số nhiều cần “have”, không dùng “has”.',replacement:m=>m.replace(/has$/i,'have')},
 {kind:'grammar',rx:/\b(?:students|learners|workers|teachers|employees)\s+was\b/gi,
  message:'Chủ ngữ số nhiều trong quá khứ thường cần “were”.',replacement:m=>m.replace(/was$/i,'were')},
 {kind:'grammar',rx:/\bthere\s+is\s+(?:many|several)\b/gi,
  message:'Với “many/several” + danh từ số nhiều, dùng “there are”.',replacement:m=>m.replace(/\bis\b/i,'are')},
 {kind:'grammar',rx:/\b(?:many|several|few)\s+(?:student|teacher|worker|employee)\b/gi,
  message:'Sau “many/several/few”, danh từ đếm được thường ở dạng số nhiều.',replacement:m=>m.replace(/\b(student|teacher|worker|employee)\b$/i,x=>x+'s')},
 {kind:'grammar',rx:/\b(?:students|learners|workers|teachers|employees)\s+is\b/gi,
  message:'Chủ ngữ số nhiều cần “are”, không dùng “is”.',replacement:m=>m.replace(/is$/i,'are')},
 {kind:'grammar',rx:/\b(?:a|the)\s+(?:student|teacher)\s+have\b/gi,
  message:'Kiểm tra hòa hợp chủ–vị: chủ ngữ số ít thường đi với “has”.',replacement:m=>m.replace(/have$/i,'has')},
 {kind:'grammar',rx:/\b(?:can|could|may|might|should|would|must|will)\s+(?:helps|allows|enables|provides|results|leads|increases|reduces|improves|creates|decreases|contributes)\b/gi,
  message:'Sau động từ khuyết thiếu cần động từ nguyên mẫu (không thêm -s).',
  replacement:m=>m.replace(/\b(helps|allows|enables|provides|results|leads|increases|reduces|improves|creates|decreases|contributes)\b/i,v=>v.replace(/s$/,''))},
 {kind:'grammar',rx:/\b(?:more better|more worse|most highest|most lowest)\b/gi,
  message:'Không dùng hai hình thức so sánh đồng thời.',replacement:m=>({'more better':'better','more worse':'worse','most highest':'highest','most lowest':'lowest'}[m.toLowerCase()])},
 {kind:'grammar',rx:/\b(?:informations|equipments|advices|knowledges|feedbacks)\b/gi,
  message:'Danh từ này thường không đếm được trong ngữ cảnh học thuật; bỏ -s khi dùng theo nghĩa chung.',replacement:m=>m.replace(/s$/,'')},
 {kind:'grammar',rx:/\b(?:students|teachers|governments|universities)\s+does\b/gi,
  message:'Chủ ngữ số nhiều thường cần “do”, không dùng “does”.',replacement:m=>m.replace(/does$/i,'do')},
 {kind:'grammar',rx:/\b(?:in spite of|despite)\s+(?:it|they|students|people)\s+(?:is|are|have|has|can|may)\b/gi,
  message:'Sau “despite / in spite of” dùng cụm danh từ hoặc V-ing; muốn viết mệnh đề hoàn chỉnh có thể dùng “although”.',
  replacement:null},
 {kind:'collocation',rx:/\b(?:participation|participate)\s+to\b/gi,
  message:'“Participation in” hoặc “participate in” là cách dùng thông dụng.',replacement:m=>m.replace(/\bto$/i,'in')},
 {kind:'collocation',rx:/\breduction\s+on\s+(?:access|employment|participation|opportunities|interaction)\b/gi,
  message:'Danh từ “reduction” thường đi với “in” khi chỉ sự giảm của một đại lượng.',replacement:m=>m.replace(/\bon\b/i,'in')},
 {kind:'collocation',rx:/\b(?:provide|provides)\s+students\s+to\b/gi,
  message:'Có thể dùng “provide students with ...” hoặc “allow students to ...”.',replacement:m=>m.replace(/\bto$/i,'with')},
 {kind:'collocation',rx:/\b(?:have|has|had)\s+difficulty\s+to\s+(?:understand|learn|access|adapt|communicate)\b/gi,
  message:'Cách nói tự nhiên hơn: “have difficulty + V-ing”.',replacement:m=>m.replace(/\bto\s+(understand|learn|access|adapt|communicate)\b/i,(_,v)=>({understand:'understanding',learn:'learning',access:'accessing',adapt:'adapting',communicate:'communicating'}[v.toLowerCase()]))},
 {kind:'collocation',rx:/\b(?:give|gives|gave)\s+a\s+feedback\b/gi,
  message:'“Feedback” thường không đếm được; dùng “give feedback” thay vì “give a feedback”.',replacement:m=>m.replace(/\ba\s+feedback\b/i,'feedback')},
 {kind:'collocation',rx:/\bdepend(?:s|ed|ing)?\s+of\b/gi,
  message:'Giới từ đi với “depend” là “on”, không phải “of”.',replacement:m=>m.replace(/\bof$/i,'on')},
 {kind:'collocation',rx:/\b(?:contribute|contributes|contributed)\s+for\b/gi,
  message:'Dùng “contribute to” để diễn tả sự đóng góp vào một kết quả.',replacement:m=>m.replace(/\bfor$/i,'to')},
 {kind:'collocation',rx:/\b(?:result|results|resulted)\s+to\b/gi,
  message:'“Result in” dẫn đến kết quả; “result from” chỉ nguồn gốc/nguyên nhân.',replacement:m=>m.replace(/\bto$/i,'in')},
 {kind:'collocation',rx:/\b(?:lead|leads|led)\s+in\b/gi,
  message:'Dùng “lead to” khi diễn tả nguyên nhân dẫn đến kết quả.',replacement:m=>m.replace(/\bin$/i,'to')},
 {kind:'collocation',rx:/\b(?:access|accesses)\s+of\s+(?:education|healthcare|information|courses|services)\b/gi,
  message:'Trong ngữ cảnh tiếp cận dịch vụ hoặc giáo dục, dùng “access to”.',replacement:m=>m.replace(/\bof\b/i,'to')},
 {kind:'collocation',rx:/\b(?:focus|focuses|focused|focusing)\s+in\b/gi,
  message:'Giới từ thông dụng với “focus” là “on”.',replacement:m=>m.replace(/\bin$/i,'on')},
 {kind:'collocation',rx:/\b(?:make|makes|made|making)\s+(?:a\s+)?research\b/gi,
  message:'Collocation tự nhiên: “conduct research” hoặc “carry out research”.',replacement:'conduct research'},
 {kind:'collocation',rx:/\b(?:do|does|did|doing)\s+(?:a\s+)?decision\b/gi,
  message:'Dùng “make a decision” hoặc “reach a decision”, không dùng “do a decision”.',replacement:'make a decision'},
 {kind:'collocation',rx:/\b(?:do|does|did|doing)\s+(?:an\s+)?investment\b/gi,
  message:'Collocation tự nhiên: “make an investment” / “invest in”.',replacement:'make an investment'},
 {kind:'collocation',rx:/\bstrong\s+increase\b/gi,
  message:'Trong Writing học thuật, “sharp increase”, “significant increase” hoặc “substantial increase” thường tự nhiên hơn.',replacement:'significant increase'},
 {kind:'collocation',rx:/\b(?:heavy|big)\s+improvement\b/gi,
  message:'Kết hợp từ tự nhiên hơn: “significant / substantial improvement”.',replacement:'significant improvement'},
 {kind:'collocation',rx:/\b(?:bring|brings|brought)\s+benefits?\s+for\b/gi,
  message:'Cấu trúc phổ biến: “bring benefits to” người/nhóm đối tượng.',replacement:m=>m.replace(/\bfor$/i,'to')},
 {kind:'collocation',rx:/\b(?:negative|positive)\s+impact\s+to\b/gi,
  message:'“Have a positive/negative impact on” là cách kết hợp từ phù hợp.',replacement:m=>m.replace(/\bto$/i,'on')},
 {kind:'collocation',rx:/\b(?:a|an)\s+increase\s+of\s+(?:access|opportunities|participation|demand|employment)\b/gi,
  message:'Khi nói mức tăng của một đại lượng, dùng “an increase in” thường phù hợp hơn.',replacement:m=>m.replace(/\bof\b/i,'in')},
 {kind:'naturalness',rx:/\bthe\s+reason\s+is\s+because\b/gi,
  message:'Tránh lặp ý: có thể dùng “the reason is that…” hoặc “because…”.',replacement:'the reason is that'},
 {kind:'naturalness',rx:/\bin\s+order\s+to\s+be\s+able\s+to\b/gi,
  message:'Diễn đạt dài dòng; phần lớn trường hợp chỉ cần “to” hoặc “in order to”.',replacement:'to'},
 {kind:'naturalness',rx:/\bmore\s+and\s+more\s+(?:increasing|rising|growing)\b/gi,
  message:'“More and more” đã chứa nghĩa tăng dần; tránh lặp nghĩa với “increasing”.',replacement:null},
 {kind:'naturalness',rx:/\b(?:nowadays|currently)\s+in\s+(?:the\s+)?(?:modern|present)\s+(?:day|world)\b/gi,
  message:'Tránh lặp trạng ngữ thời gian; chỉ cần “nowadays” hoặc “in the modern world”.',replacement:'nowadays'}
];
const CATEGORY_LABELS={grammar:'Ngữ pháp',spelling:'Chính tả',collocation:'Collocations',naturalness:'Độ tự nhiên'};
const norm=s=>String(s||'').toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();

function incompleteSentenceIssue(text){
 const raw=String(text||'').trim();
 const body=raw.replace(/[\s.!?;:,]+$/g,'').trim();
 if(!body)return null;
 let fragment='',explanation='';
 const clause=body.match(/\b(?:is|are|was|were|means|shows|suggests|indicates|believes|argues|claims|states|fact|claim|reason|concern)\s+(that)$/i);
 if(clause){
  fragment=clause[1];
  explanation='Câu dừng ở “that”, chưa có mệnh đề phía sau. Hãy viết tiếp chủ ngữ và động từ để hoàn thành ý.';
 }
 if(!explanation){
  const subject=body.match(/\b(?:is|are|was|were|means|shows|suggests|indicates|believes|argues|claims|states|because|although|whereas)\s+(that\s+)?((?:the|a|an|some|many|these|those)\s+)?([A-Za-z'-]+)$/i);
  if(subject&&subject[3]&&(subject[1]||/\b(?:because|although|whereas)\s/i.test(subject[0]))){
   fragment=subject[0];
   explanation='Mệnh đề phía sau mới có chủ ngữ, chưa có vị ngữ. Hãy viết tiếp động từ và phần còn thiếu.';
  }
 }
 if(!explanation){
  const last=body.match(/\b(because|although|whereas|unless|whether|if|when|while|which|who|whose|whom|and|or|but|to|of|for|from|in|on|with|by|the|a|an|can|could|may|might|must|should|would|will|has|have|had|is|are|was|were|be|been|being|not)\s*$/i);
  if(last){
   fragment=last[1];
   const w=fragment.toLowerCase();
   if(/^(because|although|whereas|unless|whether|if|when|while|which|who|whose|whom|and|or|but)$/.test(w))
    explanation='Câu kết thúc bằng “'+fragment+'” nhưng thiếu mệnh đề hoặc ý tiếp theo.';
   else if(/^(can|could|may|might|must|should|would|will|has|have|had|is|are|was|were|be|been|being|not)$/.test(w))
    explanation='Câu kết thúc ở “'+fragment+'”, thiếu phần bổ nghĩa hoặc động từ cần thiết.';
   else if(/^(the|a|an)$/.test(w))
    explanation='Câu dừng ở “'+fragment+'”, thiếu danh từ hoặc cụm danh từ theo sau.';
   else explanation='Câu kết thúc bằng “'+fragment+'”, có dấu hiệu thiếu phần tiếp theo. Hãy hoàn chỉnh ý trước khi chấm.';
  }
 }
 if(!explanation)return null;
 const start=Math.max(0,raw.toLowerCase().lastIndexOf(fragment.toLowerCase()));
 return {kind:'grammar',ruleId:'incomplete-sentence',offset:start,length:fragment.length,original:fragment,
  suggestions:[],message:'Câu chưa hoàn chỉnh. '+explanation,source:'Kiểm tra cấu trúc câu'};
}

function localReview(text){
 const issues=[];
 const unfinished=incompleteSentenceIssue(text);
 if(unfinished)issues.push(unfinished);
 for(const m of String(text).matchAll(/\b[A-Za-z][A-Za-z'-]*\b/g)){
  const word=m[0],fixed=SPELLINGS[word.toLowerCase()];
  if(fixed)issues.push({kind:'spelling',offset:m.index,length:word.length,original:word,
   suggestions:[/^[A-Z]/.test(word)?fixed[0].toUpperCase()+fixed.slice(1):fixed],
   message:'Có khả năng sai chính tả. Hãy kiểm tra lại cách viết.',source:'Từ điển lỗi phổ biến'});
 }
 for(const r of RULES){for(const m of String(text).matchAll(r.rx)){
  const fix=typeof r.replacement==='function'?r.replacement(m[0]):r.replacement;
  issues.push({kind:r.kind,offset:m.index,length:m[0].length,original:m[0],
   suggestions:fix?[fix]:[],message:r.message,source:'Quy tắc ngôn ngữ'});
 }}
 return issues;
}
function remoteType(match){
 const cat=(match.rule?.category?.id||'').toUpperCase();
 const typ=(match.rule?.issueType||'').toLowerCase();
 if(cat==='TYPOS'||typ.includes('misspell'))return 'spelling';
 if(/STYLE|COLLOC|CONFUSED_WORDS|WORD_CHOICE|REDUNDANCY|FORMALITY/.test(cat)||/style|word choice|typographical|register/.test(typ))return 'naturalness';
 return 'grammar';
}
async function remoteReview(text,options){
 if(typeof fetch!=='function')return {status:'unavailable',issues:[],message:'Trình duyệt không hỗ trợ kết nối dịch vụ kiểm tra.'};
 const control=new AbortController(),timer=setTimeout(()=>control.abort(),12000);
 try{
  const body=new URLSearchParams({text,language:'en-GB',enabledOnly:'false'});
  const response=await fetch('https://api.languagetool.org/v2/check',{method:'POST',body,signal:control.signal});
  if(!response.ok)throw Error('HTTP '+response.status);
  const data=await response.json();
  const issues=(data.matches||[]).slice(0,30).map(m=>({
   kind:remoteType(m),
   offset:m.offset,length:m.length,original:text.slice(m.offset,m.offset+m.length),
   suggestions:(m.replacements||[]).slice(0,3).map(z=>z.value).filter(Boolean),
   message:m.message||m.shortMessage||'Hãy kiểm tra lại cách diễn đạt.',source:'LanguageTool'
  }));
  return {status:'ok',issues,message:'Đã kiểm tra thêm với LanguageTool.'};
 }catch(e){return {status:'unavailable',issues:[],message:'Không truy cập được LanguageTool; chỉ kiểm tra bằng quy tắc tại chỗ.'};}
 finally{clearTimeout(timer);}
}
function mergeIssues(local,remote){
 const out=[...local];for(const x of remote){
  if(!out.some(y=>Math.abs(y.offset-x.offset)<2&&Math.abs(y.length-x.length)<3&&y.kind===x.kind))out.push(x);
 }
 return out.sort((a,b)=>a.offset-b.offset).slice(0,35);
}
async function review(text){
 const local=localReview(text),remote=await remoteReview(text);
 return {issues:mergeIssues(local,remote.issues),remoteStatus:remote.status,remoteMessage:remote.message};
}
function suggestExample(original,reference,issues){
 const first=issues.find(x=>x.suggestions?.length);
 return first?{before:first.original,after:first.suggestions[0],note:first.message}:null;
}
root.SCNominalisationGrader={localReview,remoteReview,review,suggestExample,incompleteSentenceIssue,CATEGORY_LABELS};
})(window);
