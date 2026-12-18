(()=>{'use strict';
if(window.__scReadingBlue)return;window.__scReadingBlue=true;
const src=document.currentScript?.src;if(!src)return;
document.body.classList.add('sc-reading-blue');
const paths={
 book:'<path d="M12 6v15M3 18V4c4-1 7 0 9 3 2-3 5-4 9-3v14c-4-1-7 0-9 3-2-3-5-4-9-3Z"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 check:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m7 12 3 3 7-7"/>',
 headings:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 8h10M7 12h7M7 16h10"/>',
 notes:'<path d="M14 3H5v18h14V8l-5-5ZM14 3v5h5M8 12h8M8 16h5"/>',
 table:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M3 14h18M10 9v11"/>',
 message:'<path d="M20 11a8 8 0 0 1-8 8H5l-2 2v-7a8 8 0 1 1 17-3Z"/><path d="M8 11h8m-8 4h5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 guide:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
 highlight:'<path d="m4 15 9-9 5 5-9 9H4v-5ZM11 8l5 5M3 22h12"/>',
 note:'<path d="M4 3h16v13l-5 5H4V3ZM15 21v-5h5M8 8h8M8 12h5"/>',
 send:'<path d="m3 4 18 8-18 8 4-8-4-8ZM7 12h14"/>'
};
function svg(type){const el=document.createElementNS('http://www.w3.org/2000/svg','svg');el.setAttribute('viewBox','0 0 24 24');el.setAttribute('class','sc-reading-ui-icon');el.setAttribute('aria-hidden','true');el.innerHTML=paths[type]||paths.book;return el}
function decorate(el,type,replace=false){if(!el||el.dataset.scReadingIcon)return;el.dataset.scReadingIcon='1';if(replace)el.replaceChildren(svg(type));else{el.prepend(svg(type),document.createTextNode(' '));}}
function cleanLead(el){const n=[...el.childNodes].find(x=>x.nodeType===3&&x.textContent.trim());if(n)n.textContent=n.textContent.replace(/^\s*(?:📖|📚|📘|📗|📙|🧩|✅|🧠|📝|📊|💬|🖍️?|▤)\s*/u,'');}
function refresh(){
 if(document.body.classList.contains('sc-practice-catalog')){
 document.querySelectorAll('main a.card,main a.tile').forEach(a=>{const icon=a.querySelector('.icon,.symbol,.ico');if(!icon)return;const route=a.getAttribute('href')||'';const type=/TrueFalse/i.test(route)?'check':/Matching/i.test(route)?'headings':/NoteCompletion/i.test(route)?'notes':/TableCompletion/i.test(route)?'table':/ShortAnswer/i.test(route)?'message':/3Passages/i.test(route)?'layers':'book';decorate(icon,type,true)});
 }
 for(const el of document.querySelectorAll('#guide b:first-child,.reading-ux-guide strong:first-child')){if(el.dataset.scReadingIcon)continue;cleanLead(el);decorate(el,'guide')}
 for(const el of document.querySelectorAll('#submit,.bottom .submit')){decorate(el,'send')}
 for(const el of document.querySelectorAll('#selectionMenu [data-action=highlight],#menuHighlight,#selectionMenu [data-action=note],#menuNote')){if(el.dataset.scReadingIcon)continue;cleanLead(el);decorate(el,el.matches('[data-action=note],#menuNote')?'note':'highlight')}
}
let queued=false;const mo=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh()})});mo.observe(document.body,{subtree:true,childList:true});refresh();
})();