/* Tiep shared UI: friendly hub visuals + hover/focus/click quick jump.
   Uses script URL as base, so routes work at any GitHub Pages project path. */
(function(){
'use strict';
if(document.getElementById('sc-top-quick-nav')||document.getElementById('sc-quick-shell'))return;
const current=document.currentScript;
if(!current)return;
const root=new URL('../../',current.src);

/* Reading Practice: scoped homepage-inspired blue UI, without modifying exam engines. */
if(/\/Practice\/Reading(?:\/|$)/i.test(location.pathname)){
 document.body.classList.add('sc-reading-blue');
 if(!document.querySelector('link[data-sc-reading-blue]')){
 const link=document.createElement('link');link.rel='stylesheet';link.dataset.scReadingBlue='1';link.href=new URL('Practice/Reading/reading-blue-ui.css?v=20261204-blue03',root).href;document.head.append(link);
 }
 if(!document.querySelector('script[data-sc-reading-blue]')){
 const script=document.createElement('script');script.dataset.scReadingBlue='1';script.src=new URL('Practice/Reading/reading-blue-ui.js?v=20261204-blue02',root).href;document.body.append(script);
 }
}


/* Task 2 uses its own feedback at the finished Body stage, not inside Logic Chain.
   Older inline lessons load a small UI bridge; new template lessons already implement it. */
if(/\/Practice\/WritingTask2\/(?:OpinionEssay|DiscussionEssay|AdvantagesDisadvantages|ProblemSolution|TwoPartQuestions)\/Practice\d{2}\/?/i.test(location.pathname)){
 document.body.dataset.scProofAfterBodyOnly='1';
 if(!document.querySelector('script[data-sc-legacy-wt2-logic]')){
  const bridge=document.createElement('script');
  bridge.dataset.scLegacyWt2Logic='1';
  bridge.src=new URL('task2-legacy-logic.js?v=20261203-unified01',current.src).href;
  document.body.append(bridge);
 }
}

/* The primary-area header reads the same signed-in student as the home portal. */
const unifiedStudent=document.querySelector('[data-sc-shared-student]');
if(unifiedStudent){
 try{
  const p=JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null');
  unifiedStudent.textContent=p?.name&&p?.className?p.name+' · '+p.className:'Chưa chọn học sinh';
 }catch(_){unifiedStudent.textContent='Chưa chọn học sinh'}
}

if(!/\/Practice\/WritingTask2\//i.test(location.pathname) && !document.querySelector('script[data-sc-area-loader]')){const t=document.createElement('script');t.dataset.scAreaLoader='1';t.src=new URL('assets/area-theme-loader.js?v=20261119-portal-category03',root).href;document.head.append(t);}
if(!document.querySelector('script[data-sc-outline-icons]')){const iconScript=document.createElement('script');iconScript.dataset.scOutlineIcons='1';iconScript.src=new URL('assets/smartcom-outline-icons.js?v=20261118-icons01',root).href;document.head.append(iconScript);} // .../Test/ from .../Test/Practice/shared/
// Electric Blue is the default theme for the Practice area.
// Resolve relative to this script so GitHub Pages subpaths also work.
const routeParts=decodeURIComponent(location.pathname).split('/').filter(Boolean);
const isFoundationRoute=routeParts.some(p=>/^(Foundations|Vocabulary-Notebook|GuidedListening|Grammar|Vocabulary|Intensive Listening|Topic-based-Listening|Pre-IELTS)$/i.test(p));
if(routeParts.includes('Practice')&&!isFoundationRoute&&!/\/Practice\/WritingTask2\//i.test(location.pathname)){
 document.body.classList.add('sc-electric-blue');
 if(!document.querySelector('link[data-sc-electric-theme]')){
  const theme=document.createElement('link');
  theme.rel='stylesheet';
  theme.dataset.scElectricTheme='1';
  theme.href=new URL('../Listening/electric-blue-theme.css?v=20261118-01',current.src).href;
  document.head.append(theme);
 }
}

/* Critical navigation layout: installed synchronously before dynamically created SVGs.
   Prevents full-screen icons if the shared CSS arrives late or fails. */
if(!document.querySelector('style[data-sc-critical-nav]')){
 const critical=document.createElement('style');
 critical.dataset.scCriticalNav='1';
 critical.textContent=`
 html body header.sc-lesson-navigation-ready .sc-lesson-toolbar{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;min-height:56px;padding:6px 14px;gap:8px}
 html body header.sc-lesson-navigation-ready .sc-lesson-nav-controls{display:flex;align-items:center;justify-content:center;gap:10px}
 html body header.sc-lesson-navigation-ready a.sc-lesson-nav-button{display:grid;place-items:center;flex:none;width:42px;height:42px;padding:7px;border:0;border-radius:50%;background:transparent;color:#CDFFFA}
 html body header.sc-lesson-navigation-ready a.sc-lesson-nav-button svg{display:block;width:23px;height:23px;max-width:23px;max-height:23px;fill:none;stroke:currentColor;flex:none}
 #sc-quick-shell.sc-capsule{position:fixed;right:18px;bottom:18px;width:66px;height:66px;z-index:2147483000;pointer-events:auto}
 #sc-quick-shell.sc-capsule .sc-capsule-frame{position:relative;display:flex;align-items:center;justify-content:flex-end;flex-direction:column;width:66px;height:66px;border-radius:999px;background:#312C6D;overflow:hidden}
 #sc-quick-shell.sc-capsule .sc-capsule-trigger{display:grid;place-items:center;flex:none;width:62px;height:62px;max-width:62px;max-height:62px;border:0;border-radius:50%;background:transparent;color:#fff}
 #sc-quick-shell.sc-capsule .sc-capsule-trigger svg{display:block;width:27px;height:27px;max-width:27px;max-height:27px;fill:none;stroke:currentColor;stroke-width:2.2}
 #sc-quick-shell.sc-capsule:not(.sc-open) .sc-capsule-list,#sc-quick-shell.sc-capsule:not(.sc-open) .sc-quick-backdrop{display:none}
 `;
 document.head.append(critical);
}
const asset=new URL('./smartcom-ui.css?v=20261203-interior-all01',current.src);
if(!document.querySelector('link[data-sc-quick-theme]')){const link=document.createElement('link');link.rel='stylesheet';link.dataset.scQuickTheme='1';link.href=asset.href;document.head.append(link);}
const url=path=>new URL(path,root).href;
if(!window.SmartcomHistory&&!document.querySelector('script[data-sc-attempt-history]')){
 const historyScript=document.createElement('script');
 historyScript.dataset.scAttemptHistory='1';
 historyScript.src=url('Practice/shared/attempt-history.js?v=20261218-cloudhistory01');
 document.head.append(historyScript);
}

const pathname=location.pathname;
const hubPaths=[
 '/Practice/','/Practice/Speaking/','/Practice/Speaking/Part1/','/Practice/Speaking/Part2/',
 '/Practice/Speaking/Part3/','/Practice/Listening/','/Practice/Listening/FullTest/',
 '/Practice/Listening/Part1/','/Practice/Listening/Part2/','/Practice/Listening/Part3/',
 '/Practice/Listening/Part4/','/Practice/Reading/ReadingPractice3Passages/',
 '/Practice/Grammar/','/Practice/Writing/','/Practice/WritingTask1/','/Practice/WritingTask2/','/Practice/Vocabulary/'
];
const nestedHub=(
 /\/Practice\/Reading\/(?:ReadingPassage[123]|TrueFalseNotGiven|NoteCompletion|TableCompletion|ShortAnswerQuestions|Matching%20Headings)\/?$/i.test(pathname)||
 /\/Practice\/WritingTask1\/(?:DynamicDatasets|StaticDatasets|Maps|Process)\/?$/i.test(pathname)||
 /\/Practice\/WritingTask2\/(?:OpinionEssay|DiscussionEssay|AdvantagesDisadvantages|ProblemSolution|TwoPartQuestions)\/?$/i.test(pathname)||
 /\/Practice\/Grammar\/Topic\d\d\/?$/i.test(pathname)
);
if(pathname===root.pathname||nestedHub||hubPaths.some(p=>pathname.endsWith(p)||pathname.endsWith(p.slice(0,-1))))document.body.classList.add('sc-hub-refresh');
// Universal exit for individual exercises: one reliable escape even on fullscreen tasks.
const relativePage=decodeURIComponent(location.pathname.slice(root.pathname.length));

/* Use a single, versioned interior theme throughout the repo tree.
   Never apply exercise styles to the landing page. */
const interiorRoute=relativePage!==''&&!/^index\.html$/i.test(relativePage);
if(interiorRoute){
 document.body.classList.add('sc-interior-redesign');
 if(!document.querySelector('link[data-sc-interior-theme]')){
  const ui=document.createElement('link');
  ui.rel='stylesheet';ui.dataset.scInteriorTheme='1';
  ui.href=url('assets/portal-interior-v1.css?v=20261203-dock02');
  document.head.append(ui);
 }
}

const exercisePage=/^(?:Wri\d+|Read?\d+|Lis\d+|Spe\d+|WritingTests)(?:\/|$)/i.test(relativePage) ||
 /^(?:Practice|Foundations)\/.+\/index\.html$/i.test(relativePage);
function safeBackTarget(){
 // Nominalisation uses four separate pages: topic list -> essay list -> two modes -> individual exercise.
 const nominalBase='Foundations/Writing/Task2/Nominalisation/';
 const nom=new URLSearchParams(location.search);
 const selectedTopic=nom.get('topic');
 const selectedEssay=nom.get('essay');
 if(/^Foundations\/Writing\/Task2\/Nominalisation\/topic\.html$/i.test(relativePage))return url(nominalBase);
 if(/^Foundations\/Writing\/Task2\/Nominalisation\/essay\.html$/i.test(relativePage))
   return url(nominalBase+'topic.html'+(selectedTopic?'?topic='+encodeURIComponent(selectedTopic):''));
 if(/^Foundations\/Writing\/Task2\/Nominalisation\/practice\.html$/i.test(relativePage))
   return url(nominalBase+'essay.html'+(selectedTopic?'?topic='+encodeURIComponent(selectedTopic)+(selectedEssay?'&essay='+encodeURIComponent(selectedEssay):''):''));
 // Translation Practice is taught under supplementary Task 2, even though its legacy URL lives in Practice.
 if(/^Practice\/WritingTask2\/TranslationPractice(?:\/|$)/i.test(relativePage))return url('Foundations/Writing/Task2/');
 if(/^Practice\/Speaking\/mock-test\//i.test(relativePage))return url('Tests/?skill=speaking');
 if(/^Practice\/Speaking\/english-abroad\//i.test(relativePage))return url('Foundations/Speaking/');
 // Logical test hierarchy differs from physical folder hierarchy.
 if(/^(?:Wri\d+|WritingTests)(?:\/|$)/i.test(relativePage))return url('Tests/?skill=writing');
 if(/^Read?\d+(?:\/|$)/i.test(relativePage))return url('Tests/?skill=reading');
 if(/^Lis\d+(?:\/|$)/i.test(relativePage))return url('Tests/?skill=listening');
 if(/^Spe\d+(?:\/|$)/i.test(relativePage))return url('Tests/?skill=speaking');
 if(/^Tests(?:\/index\.html|\/)?$/i.test(relativePage))return nom.has('skill')?url('Tests/'):url('');
 const segments=relativePage.replace(/\/index\.html$/i,'').replace(/\/$/,'').split('/');
 segments.pop();
 return url(segments.length?segments.join('/')+'/':'');
}
const backDestination=safeBackTarget();
/* Consistent nested-page navigation: immediate parent and homepage, centered on a sticky bar.
   Keep legacy header nodes in the DOM for existing page event handlers, but visually replace their presentation. */
(function mountLessonNavigation(){
 const route=relativePage.replace(/\\/g,'/');
 const isHome=!route||route==='index.html';
 if(isHome)return;
 const oldHeader=document.body.querySelector('header');
 if(!oldHeader||oldHeader.classList.contains('sc-lesson-navigation-ready'))return;
 const strip=document.createElement('div');
 strip.className='sc-lesson-toolbar';
 strip.setAttribute('role','navigation');
 strip.setAttribute('aria-label','Điều hướng bài học');
 let parent=backDestination;
 if(/^Tests\/?(?:index\.html)?$/i.test(route) && new URLSearchParams(location.search).has('skill'))parent=url('Tests/');
 if(/^Tests\/?(?:index\.html)?$/i.test(route) && !new URLSearchParams(location.search).has('skill'))parent=url('');
 const currentHref=location.href.split('#')[0];
 if(parent===currentHref||parent===currentHref.split('?')[0])parent=url('');
 const makeLink=(href,label,svg,role)=>{
  const link=document.createElement('a');link.className='sc-lesson-nav-button sc-nav-'+role;
  link.href=href;link.title=label;link.setAttribute('aria-label',label);
  link.innerHTML=svg;return link;
 };
 const backSvg='<svg viewBox="0 0 24 24" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="sc-nav-back-grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0" stop-color="#73FFF1"/><stop offset="1" stop-color="#FBD6BA"/></linearGradient></defs><path d="M10 5 3 12l7 7"/><path d="M3 12h11c4 0 7-2 7-6"/></svg>';
 const homeSvg='<svg viewBox="0 0 24 24" fill="none" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="sc-nav-home-grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0" stop-color="#FFE59C"/><stop offset="1" stop-color="#B4FFD2"/></linearGradient></defs><path d="m3 10 9-7 9 7v11H3z"/><path d="M9 21v-8h6v8"/></svg>';
 const controls=document.createElement('div');controls.className='sc-lesson-nav-controls';
 controls.append(makeLink(parent,'Quay lại cấp trước',backSvg,'back'),makeLink(url(''),'Trang chủ',homeSvg,'home'));
 const left=document.createElement('span');left.className='sc-lesson-nav-spacer';
 const user=document.createElement('div');user.className='sc-lesson-nav-user';
 try{
  const p=JSON.parse(localStorage.getItem('IELTS_PRACTICE_STUDENT')||'null');
  if(p?.name&&p?.className){
    const name=document.createElement('span');name.className='sc-lesson-nav-student';
    name.textContent=p.name+' · '+p.className;user.append(name);
  }
 }catch(_){}
 // Keep the original Reading Practice timer visible inside the new toolbar.
 // Move the real #timer node, so the existing exercise interval still updates it.
 if(/^Practice\/Reading\//i.test(route)||/^Foundations\/Reading-Library(?:\/|$)/i.test(route)){
  const timer=oldHeader.querySelector('#timer');
  if(timer){
   timer.classList.add('sc-lesson-nav-timer');
   timer.setAttribute('role','timer');
   timer.setAttribute('aria-label','Thời gian làm bài');
   timer.title='Thời gian làm bài';
   user.prepend(timer);
  }
 }
 strip.append(left,controls,user);
 oldHeader.classList.add('sc-lesson-navigation-ready');
 oldHeader.append(strip);
})();

if(exercisePage && !document.querySelector('.sc-universal-back')){
 const back=document.createElement('a');back.className='sc-universal-back';
 back.href=backDestination;back.textContent='Quay lại';back.title='Thoát bài và quay lại danh sách';
 back.setAttribute('aria-label','Quay lại danh sách bài học');
 document.body.append(back);
}
// One coherent coloured icon set; group hues match the four large portal folders.
const quickIconPaths={
 '🎧':'<path d="M3 14v-3a9 9 0 0 1 18 0v3"/><rect x="2" y="13" width="4" height="8" rx="2"/><rect x="18" y="13" width="4" height="8" rx="2"/>',
 '📖':'<path d="M12 7v14M3 18V4c4-1 7 0 9 3 2-3 5-4 9-3v14c-4-1-7 0-9 3-2-3-5-4-9-3Z"/>',
 '✍️':'<path d="m4 20 4.7-1L20 7.5a2 2 0 0 0-3-3L5.7 16 4 20Zm10.5-12.5 3 3"/>',
 '🎙️':'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5m-4 0h8"/>',
 '💬':'<path d="M20 11a8 8 0 0 1-8 8H5l-2 2v-7a8 8 0 1 1 17-3Z"/><path d="M8 11h8"/>',
 '🧩':'<path d="M8 3h3a2 2 0 0 0 4 0h3v5a2 2 0 1 1 0 4v8h-6a2 2 0 1 0-4 0H3v-7a2 2 0 1 0 0-4V3h5Z"/>',
 '🌍':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-6 5-6 13 0 18m0-18c6 5 6 13 0 18"/>',
 '📰':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h5v5H7zM15 8h3M15 12h3M7 16h11"/>',
 '📗':'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v18"/>',
 '🧠':'<path d="M12 5a4 4 0 0 0-7 2 4 4 0 0 0-1 7 4 4 0 0 0 5 6h3V5Zm0 0a4 4 0 0 1 7 2 4 4 0 0 1 1 7 4 4 0 0 1-5 6h-3V5Z"/>',
 '📒':'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v18M4 7h3M4 12h3M4 17h3"/>',
 '⏰':'<circle cx="12" cy="13" r="8"/><path d="M12 8v5l3 2M5 2 2 5m17-3 3 3"/>',
 '↩️':'<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',
 '🏠':'<path d="m3 11 9-8 9 8v10H3V11Z"/><path d="M9 21v-7h6v7"/>',
 '📊':'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 17v-5m5 5V8m5 9v-7"/>',
 '🎯':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
};
const groups=[
 {heading:'Mock Tests',links:[
  ['🎯','Thi thử IELTS','Tests/',[
   ['🎧','Listening','Tests/?skill=listening'],
   ['📖','Reading','Tests/?skill=reading'],
   ['✍️','Writing','Tests/?skill=writing'],
   ['🎙️','Speaking','Tests/?skill=speaking']
  ]]
 ]},
 {heading:'Skill Practice',links:[
  ['🎧','Listening','Practice/Listening/'],
  ['📖','Reading','Practice/Reading/'],
  ['✍️','Writing','Practice/Writing/',[
   ['📖','Tổng quan Writing','Practice/Writing/'],
   ['✍️','Writing Task 1','Practice/WritingTask1/'],
   ['📝','Writing Task 2','Practice/WritingTask2/']
  ]],
  ['💬','Speaking','Practice/Speaking/']
 ]},
 {heading:'Foundations',links:[
  ['🧩','Kiến thức bổ trợ','Foundations/'],
  ['🎙️','Luyện nghe Pre-IELTS','Practice/Listening/Intensive%20Listening/'],
  ['🌍','Nghe chép chính tả theo chủ đề','Foundations/Topic-based-Listening/'],
  ['📰','Thư viện đọc','Foundations/Reading-Library/'],
  ['📗','Ngữ pháp','Practice/Grammar/'],
  ['🧠','Từ vựng','Practice/Vocabulary/'],
  ['✍️','Luyện viết','Foundations/Writing/',[
   ['📖','Tổng quan luyện viết','Foundations/Writing/'],
   ['✍️','Writing Task 1','Foundations/Writing/Task1/'],
   ['📝','Writing Task 2','Foundations/Writing/Task2/',[
    ['📖','Tổng quan Task 2','Foundations/Writing/Task2/'],
    ['🌍','Luyện dịch thông thường','Practice/WritingTask2/TranslationPractice/'],
    ['✍️','Danh từ hóa (Nominalisation)','Foundations/Writing/Task2/Nominalisation/']
   ]]
  ]],
  ['💬','Luyện nói','Foundations/Speaking/',[
   ['🌍','English Abroad','Practice/Speaking/english-abroad/']
  ]]
 ]},
 {heading:'Study Tools',links:[
  ['📒','Sổ tay từ vựng','Vocabulary-Notebook/'],
  ['⏰','Nhắc từ vựng','Vocabulary-Notebook/#vocabReminder']
 ]}
]
/* Match the main portal sections and keep study tools outside Foundations. */
const categoryTitles={'Mock Tests':'Thi thử IELTS','Skill Practice':'Luyện tập kỹ năng','Foundations':'Kiến thức bổ trợ','Study Tools':'Công cụ học tập','Progress':'Tiến độ học tập'};
const categoryIcons={'Mock Tests':'🎯','Skill Practice':'📖','Foundations':'🧩','Study Tools':'📒','Progress':'📊'};
const categoryColors={
 'Mock Tests':['#FFD26B','#FF6485'],
 'Skill Practice':['#67F5E7','#F3625A'],
 'Foundations':['#FBCFAE','#FAB2A4'],
 'Study Tools':['#FFB66B','#FFF58D'],
 'Progress':['#A6FFB8','#2DE4D2'],
 'Back':['#6AFFF0','#FBD8BD'],
 'Home':['#FFE596','#A0FFF6']
};
function quickSvg(icon,category){
 const path=quickIconPaths[icon]||quickIconPaths['🎯'];
 if(!category)return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';
 const stops=categoryColors[category]||categoryColors['Mock Tests'];
 const id='sc-grad-'+category.replace(/[^A-Za-z]/g,'');
 return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="'+id+'" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0" stop-color="'+stops[0]+'"/><stop offset="1" stop-color="'+stops[1]+'"/></linearGradient></defs><g stroke="url(#'+id+')">'+path+'</g></svg>';
}
const quickBar=document.createElement('nav');
quickBar.id='sc-top-quick-nav';
quickBar.className='sc-top-quick-inline sc-home-dock';
quickBar.setAttribute('aria-label','Truy cập nhanh');
const quickRow=document.createElement('div');
quickRow.className='sc-top-quick-scroll';
quickBar.append(quickRow);
const headerControls=document.querySelector('header.sc-lesson-navigation-ready .sc-lesson-nav-controls');
const portalControls=document.querySelector('body.sc-portal-redesign header.sc-unified-header .sc-unified-inner');
{
 // Overlay Back, Home and shortcuts inside the top blue header, not below it.
 const makeFallbackLink=(href,label,icon,category)=>{
  const link=document.createElement('a');
  link.className='sc-top-quick-link sc-top-quick-core';
  link.href=href;link.title=label;link.setAttribute('aria-label',label);
  const glyph=document.createElement('span');
  glyph.className='sc-top-quick-icon';
  glyph.innerHTML=quickSvg(icon,category);
  glyph.setAttribute('aria-hidden','true');
  link.append(glyph);
  {
   const caption=document.createElement('span');
   caption.className='sc-top-quick-label';
   caption.textContent=label;
   link.append(caption);
  }
  return link;
 };
 const back=makeFallbackLink(headerControls?.querySelector('.sc-nav-back')?.href||backDestination||url(''),'Quay lại','↩️','Back');
 const home=makeFallbackLink(url(''),'Trang chủ','🏠','Home');
 back.dataset.scLogicalBack='1';
 quickRow.prepend(back,home);
 if(headerControls){
  headerControls.querySelectorAll('.sc-lesson-nav-button').forEach(node=>node.remove());
  headerControls.append(quickBar);
 }else if(portalControls){
  quickBar.classList.add('sc-home-dock');
  const user=portalControls.querySelector('.sc-unified-user');
  portalControls.insertBefore(quickBar,user||null);
 }else{
  document.body.classList.add('sc-no-header-nav');
  const fallback=document.createElement('div');
  fallback.className='sc-top-quick-fallback';
  fallback.setAttribute('role','navigation');
  fallback.setAttribute('aria-label','Thanh điều hướng nhanh');
  fallback.append(quickBar);
  document.body.prepend(fallback);
 }
}
const flyout=document.createElement('section');
flyout.id='sc-top-quick-panel';
flyout.hidden=true;
flyout.setAttribute('aria-label','Liên kết truy cập nhanh');
const flyHead=document.createElement('div');
flyHead.className='sc-top-quick-panel-head';
const flyBack=document.createElement('button');
flyBack.type='button';flyBack.className='sc-top-quick-back';
flyBack.textContent='← Trở về';
flyBack.hidden=true;
flyBack.setAttribute('aria-label','Trở về cấp menu trước');
const flyTitle=document.createElement('strong');
flyTitle.className='sc-top-quick-panel-title';
const flyClose=document.createElement('button');
flyClose.type='button';flyClose.className='sc-top-quick-close';
flyClose.textContent='×';flyClose.setAttribute('aria-label','Đóng truy cập nhanh');
flyHead.append(flyBack,flyTitle,flyClose);
const flyItems=document.createElement('div');
flyItems.className='sc-top-quick-items';
flyout.append(flyHead,flyItems);
document.body.append(flyout);

const quickButtons=new Map();
const quickGroups=new Map(groups.map(g=>[g.heading,g]));
const quickLevels=[];
let currentQuickGroup=null, currentQuickButton=null, closingQuickTimer=null;
function quickItemsFromLinks(links){
 return links.map(([icon,label,path,children])=>({icon,label,path,children:Array.isArray(children)?quickItemsFromLinks(children):null}));
}
function cancelQuickClose(){
 if(closingQuickTimer!==null){clearTimeout(closingQuickTimer);closingQuickTimer=null;}
}
function closeQuickMenu(){
 cancelQuickClose();
 flyout.hidden=true;
 quickBar.classList.remove('sc-top-quick-expanded');
 for(const [heading,button] of quickButtons){
  button.classList.remove('sc-top-quick-active');
  button.setAttribute('aria-expanded','false');
 }
 currentQuickGroup=null;currentQuickButton=null;quickLevels.length=0;
}
function scheduleQuickClose(){
 cancelQuickClose();
 closingQuickTimer=setTimeout(closeQuickMenu,190);
}
function positionQuickPanel(){
 if(flyout.hidden||!currentQuickButton)return;
 const r=currentQuickButton.getBoundingClientRect();
 const bar=(quickBar.closest('header.sc-lesson-navigation-ready,.sc-top-quick-fallback')||quickBar).getBoundingClientRect();
 const width=Math.min(440,Math.max(260,window.innerWidth-24));
 const desiredLeft=r.left+r.width/2-width/2;
 const left=Math.max(12,Math.min(window.innerWidth-width-12,desiredLeft));
 const top=Math.max(8,Math.round(bar.bottom+7));
 flyout.style.left=Math.round(left)+'px';
 flyout.style.top=top+'px';
 flyout.style.maxHeight=Math.max(140,window.innerHeight-top-12)+'px';
}
function renderQuickPanel(){
 const level=quickLevels[quickLevels.length-1];
 if(!level)return;
 flyTitle.textContent=level.title;
 flyBack.hidden=quickLevels.length===1;
 flyItems.replaceChildren();
 for(const item of level.items){
  const nested=Array.isArray(item.children)&&item.children.length>0;
  const element=document.createElement(nested?'button':'a');
  element.className='sc-top-quick-item';
  if(nested){element.type='button';element.setAttribute('aria-expanded','false');}
  else element.href=url(item.path);
  const glyph=document.createElement('span');
  glyph.className='sc-top-quick-item-icon';
  glyph.innerHTML=quickSvg(item.icon);
  glyph.setAttribute('aria-hidden','true');
  const text=document.createElement('span');
  text.className='sc-top-quick-item-label';text.textContent=item.label;
  element.append(glyph,text);
  if(nested){
   const more=document.createElement('span');more.className='sc-top-quick-more';more.textContent='›';more.setAttribute('aria-hidden','true');
   element.append(more);
   element.addEventListener('click',()=>{
    quickLevels.push({title:item.label,items:item.children});
    renderQuickPanel();
   });
  }
  flyItems.append(element);
 }
 positionQuickPanel();
 flyItems.scrollTop=0;
}
function openQuickGroup(group,button){
 if(!group?.links?.length)return;
 cancelQuickClose();
 if(!flyout.hidden&&currentQuickGroup===group.heading){positionQuickPanel();return;}
 currentQuickGroup=group.heading;
 currentQuickButton=button;
 quickLevels.length=0;
 quickLevels.push({title:categoryTitles[group.heading],items:quickItemsFromLinks(group.links)});
 flyout.hidden=false;
 quickBar.classList.add('sc-top-quick-expanded');
 for(const [heading,btn] of quickButtons){
  const active=heading===group.heading;
  btn.classList.toggle('sc-top-quick-active',active);
  btn.setAttribute('aria-expanded',String(active));
 }
 renderQuickPanel();
}
for(const group of groups){
 const topItem=document.createElement('button');
 topItem.className='sc-top-quick-link sc-quick-'+group.heading.replace(/[^A-Za-z]/g,'').toLowerCase();
 topItem.type='button';
 topItem.setAttribute('aria-haspopup','true');
 topItem.setAttribute('aria-expanded','false');
 topItem.setAttribute('aria-controls','sc-top-quick-panel');
 topItem.setAttribute('aria-label',categoryTitles[group.heading]);
 topItem.title=categoryTitles[group.heading];
 const icon=document.createElement('span');
 icon.className='sc-top-quick-icon';
 icon.innerHTML=quickSvg(categoryIcons[group.heading],group.heading);
 icon.setAttribute('aria-hidden','true');
 topItem.append(icon);
 {
  const caption=document.createElement('span');
  caption.className='sc-top-quick-label';
  caption.textContent=categoryTitles[group.heading];
  topItem.append(caption);
 }
 topItem.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')openQuickGroup(group,topItem);});
 topItem.addEventListener('focus',()=>{if(!topItem.dataset.scSkipQuickFocus)openQuickGroup(group,topItem);});
 topItem.addEventListener('click',()=>openQuickGroup(group,topItem));
 quickRow.append(topItem);
 quickButtons.set(group.heading,topItem);
}
quickRow.querySelectorAll('.sc-top-quick-core').forEach(link=>{
 link.addEventListener('pointerenter',closeQuickMenu);
 link.addEventListener('focus',closeQuickMenu);
});
flyBack.addEventListener('click',()=>{
 if(quickLevels.length>1){quickLevels.pop();renderQuickPanel();}
});
flyClose.addEventListener('click',closeQuickMenu);
flyout.addEventListener('pointerenter',cancelQuickClose);
flyout.addEventListener('pointerleave',scheduleQuickClose);
quickBar.addEventListener('pointerenter',cancelQuickClose);
quickBar.addEventListener('pointerleave',scheduleQuickClose);
document.addEventListener('pointerdown',e=>{
 if(!quickBar.contains(e.target)&&!flyout.contains(e.target))closeQuickMenu();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!flyout.hidden){
  const focus=currentQuickButton;
  closeQuickMenu();
  if(focus){focus.dataset.scSkipQuickFocus='1';focus.focus();delete focus.dataset.scSkipQuickFocus;}
 }
});
window.addEventListener('resize',positionQuickPanel,{passive:true});
window.addEventListener('scroll',positionQuickPanel,{passive:true});
/* The panel is fixed to the viewport, so menu links stay accessible even while
   the lesson page contains independent scrolling or clipped cards. */

/* Student context: preserve Portal navigation, never require name/class again
   for students who arrived from the homepage. Direct standalone links keep
   their own identity form. No identity data is put in new URLs. */
(function(){
  const PROFILE_KEY='IELTS_PRACTICE_STUDENT';
  const params=new URLSearchParams(location.search);
  let profile=null;
  try{
    const candidate=JSON.parse(localStorage.getItem(PROFILE_KEY)||'null');
    if(candidate && typeof candidate.name==='string' && candidate.name.trim() &&
       typeof candidate.className==='string' && candidate.className.trim())
      profile={name:candidate.name.trim(),className:candidate.className.trim()};
  }catch(e){}
  // currentScript is null in nested callbacks; reuse the captured script URL.
  const portalRoot=root;
  const fromPortal=!!profile && (params.get('fromPortal')==='1' || location.pathname===portalRoot.pathname || location.pathname===portalRoot.pathname+'index.html');
  if(!fromPortal)return;
  // Propagate the portal flow through all same-project internal links,
  // including the quick-navigation menu and dynamically inserted cards.
  document.addEventListener('click',function(event){
    const anchor=event.target.closest?.('a[href]');
    if(!anchor || event.defaultPrevented || event.button!==0 ||
       event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
       (anchor.target && anchor.target!=='_self') || anchor.hasAttribute('download'))return;
    const destination=new URL(anchor.href,location.href);
    if(destination.origin!==location.origin || !destination.pathname.startsWith(portalRoot.pathname))return;
    destination.searchParams.set('fromPortal','1');
    anchor.href=destination.href;
  },true);
  // Scripts on standalone pages have already initialized by the time
  // the shared UI script runs. Reuse the validated Portal profile.
  const name=document.getElementById('studentName');
  const cls=document.getElementById('studentClass');
  if(name && cls && name.tagName==='INPUT' && cls.tagName==='INPUT'){
    name.value=profile.name;
    cls.value=profile.className;
    [name,cls].forEach(input=>{
      const wrapper=input.closest('.field')||input.closest('label');
      if(wrapper && !wrapper.contains(document.querySelector('#startBtn')))wrapper.style.display='none';
    });
    const message=document.createElement('p');
    message.className='sc-student-identified';
    message.textContent='Học sinh: '+profile.name+' · Lớp '+profile.className;
    message.style.cssText='font-size:14px;font-weight:700;color:#312C6D;margin:8px 0 14px';
    const start=document.getElementById('startBtn') || document.querySelector('button[onclick*="startExam"]');
    if(start && !document.querySelector('.sc-student-identified'))start.parentNode.insertBefore(message,start);
  }
})();
/* Hide non-functional arrow ornaments across all Tiep navigation surfaces.
   Preserve meaningful controls: their text and click handlers remain intact.
   Runs again for dynamically generated exercise cards. */
(function removeDecorativeArrows(){
 const style=document.createElement('style');
 style.textContent='.card .arrow,.card .chevron,.card .arrow-icon,.portal-category .arrow-icon{display:none!important}';
 document.head.append(style);
 const glyphs=/[\s\u00a0]*[→←↗➜➔⟶➝➞➟⇢⇠][\s\u00a0]*/g;
 function scrub(scope){
  const nodes=[];
  if(scope.matches?.('a,button,[role="button"],.go,.portal-action'))nodes.push(scope);
  if(scope.querySelectorAll)nodes.push(...scope.querySelectorAll('a,button,[role="button"],.go,.portal-action'));
  for(const parent of nodes){
   if(parent.matches?.('.arrow,.chevron,.arrow-icon') && /^[\s→←↗➜➔⟶➝➞➟⇢⇠]*$/.test(parent.textContent||'')){parent.remove();continue}
   const walker=document.createTreeWalker(parent,NodeFilter.SHOW_TEXT);
   const texts=[];let n;
   while((n=walker.nextNode()))if(!n.parentElement?.closest('script,style,textarea,code,pre'))texts.push(n);
   for(const t of texts){
    const value=t.nodeValue;
    if(/[→←↗➜➔⟶➝➞➟⇢⇠]/.test(value)){
      const cleaned=value.replace(glyphs,' ').replace(/\s{2,}/g,' ');
      if(cleaned!==value)t.nodeValue=cleaned;
    }
   }
  }
 }
 scrub(document.body);
 const observer=new MutationObserver(records=>{
  const toScan=new Set();
  for(const record of records){
   if(record.type==='characterData'){const node=record.target.parentElement;if(node?.closest('a,button,[role="button"],.go,.portal-action'))toScan.add(node.closest('a,button,[role="button"],.go,.portal-action'))}
   else for(const node of record.addedNodes)if(node.nodeType===1)toScan.add(node);
  }
  for(const node of toScan)scrub(node);
 });
 observer.observe(document.body,{childList:true,subtree:true,characterData:true});
})();

// Shared writing assistant for every Writing Task 1 / Task 2 lesson.
if(/\/Practice\/WritingTask[12]\//.test(location.pathname)){
 if(!document.querySelector('script[data-sc-writing-assistant], script[src*="/shared/writing-assistant.js"]')){
  const waCss=document.createElement('link');
  waCss.rel='stylesheet';
  waCss.href=url('Practice/shared/writing-assistant.css?v=20261118-01');
  document.head.append(waCss);
  const waScript=document.createElement('script');
  waScript.dataset.scWritingAssistant='1';
  waScript.src=url('Practice/shared/writing-assistant.js?v=20261127-process-analysis-no-history01');
  document.body.append(waScript);
 }
}

// Attach the shared proofreading control to all Writing Task 1/2 exercise pages.
if(/\/WritingTask[12]\//i.test(location.pathname)||/\/Vocabulary\/writing-task-2\//i.test(location.pathname)){
 if(!document.querySelector('script[data-sc-proofreader]')){
  const proof=document.createElement('script');proof.dataset.scProofreader='1';
  proof.src=url('Practice/shared/writing-proofreader.js?v=20261127-process-analysis-no-history01');
  document.body.append(proof);
 }
}
// Load vocabulary selection/dictionary on learning pages and the main portal.
if(!document.querySelector('script[data-sc-word-tools]')){
 const vocabScript=document.createElement('script');
 vocabScript.dataset.scWordTools='1';
 vocabScript.src=url('Practice/shared/word-tools.js?v=20261127-reading-silk-unified01');
 document.body.append(vocabScript);
}
if(!document.querySelector('script[data-sc-vocab-reminders]')){
 const reminderScript=document.createElement('script');reminderScript.dataset.scVocabReminders='1';
 reminderScript.src=url('Practice/shared/vocab-reminders.js?v=20261116-reminders01');
 document.body.append(reminderScript);
}
})();
