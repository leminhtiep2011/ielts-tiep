/* Tiep core — loaded first on every page.
 * Personal, single-learner build:
 *  - no student name/class entry (a fixed local profile satisfies the old lesson gates),
 *  - nothing is ever sent to the old homework / score-tracking servers,
 *  - Sunset theme is applied on top of every page.
 */
(function(){
'use strict';
if(window.__tiepCore)return;window.__tiepCore=true;
var current=document.currentScript;
var assetsBase=current?new URL('./',current.src):new URL('assets/',location.href);

/* 1. Repository info for pages that list lessons via the GitHub API. */
(function(){
 var owner='quangducngo0111-ops',repo='Test';
 var m=location.hostname.match(/^([^.]+)\.github\.io$/i);
 if(m){owner=m[1];var seg=location.pathname.split('/').filter(Boolean)[0];repo=seg||(owner+'.github.io');}
 window.TIEP_REPO_OWNER=owner;window.TIEP_REPO_NAME=repo;window.TIEP_REPO=owner+'/'+repo;window.TIEP_BRANCH='main';
 window.TIEP_TREE_URL='https://api.github.com/repos/'+owner+'/'+repo+'/git/trees/main?recursive=1';
})();

/* 2. Fixed local learner profile: lessons that used to ask for name + class just start. */
var PROFILE={name:'Tiep',className:'TEST'};
try{
 var raw=JSON.stringify(PROFILE);
 localStorage.setItem('IELTS_PRACTICE_STUDENT',raw);
 localStorage.setItem('IELTS_TEST_STUDENT',raw);
 [localStorage,sessionStorage].forEach(function(s){s.setItem('IELTS_STUDENT_NAME',PROFILE.name);s.setItem('IELTS_STUDENT_CLASS',PROFILE.className);});
 // Writing Task 2 lessons ask to "confirm the learner" once per tab — mark it confirmed.
 sessionStorage.setItem('SC_WT2_PROFILE_CONFIRMED:'+location.pathname,PROFILE.name.toLocaleLowerCase('vi')+'|'+PROFILE.className);
 // Grammar lessons skip their learner dialog only when arriving through a "handoff".
 sessionStorage.setItem('IELTS_GRAMMAR_ONE_NAV_V1',JSON.stringify({target:location.pathname.replace(/\/+$/,'')+'/',time:Date.now(),student:PROFILE}));
}catch(e){}
window.TIEP_PROFILE=PROFILE;

/* 3. Never send results anywhere: block the old Apps Script endpoints and empty URLs. */
function blocked(url){
 var u=String(url&&url.url||url||'').trim();
 return !u||/script\.google(usercontent)?\.com/i.test(u);
}
if(window.fetch){
 var nativeFetch=window.fetch.bind(window);
 window.fetch=function(input,init){
  if(blocked(input))return Promise.resolve(new Response('{"ok":true,"tiep":"local-only"}',{status:200,headers:{'Content-Type':'application/json'}}));
  return nativeFetch(input,init);
 };
}
if(navigator.sendBeacon){
 var nativeBeacon=navigator.sendBeacon.bind(navigator);
 navigator.sendBeacon=function(url,data){return blocked(url)?true:nativeBeacon(url,data)};
}
var xo=XMLHttpRequest.prototype.open,xs=XMLHttpRequest.prototype.send;
XMLHttpRequest.prototype.open=function(m,url){this.__tiepBlocked=blocked(url);return xo.apply(this,arguments)};
XMLHttpRequest.prototype.send=function(){if(this.__tiepBlocked)return;return xs.apply(this,arguments)};
/* JSONP-style <script src="…script.google.com…"> is dropped too. */
new MutationObserver(function(list){list.forEach(function(r){r.addedNodes.forEach(function(n){
 if(n.tagName==='SCRIPT'&&n.src&&/script\.google\.com/i.test(n.src)){n.removeAttribute('src');n.remove();}
});});}).observe(document.documentElement,{childList:true,subtree:true});

/* 4. Sunset theme + hide every identity field / chip. */
function addTheme(){
 var link=document.querySelector('link[data-tiep-theme]');
 if(!link){link=document.createElement('link');link.rel='stylesheet';link.dataset.tiepTheme='1';link.href=new URL('tiep-theme.css?v=1',assetsBase).href;}
 (document.head||document.documentElement).appendChild(link); // keep it last so it wins the cascade
}
addTheme();
document.documentElement.classList.add('tiep');

var FIELD_IDS=['studentName','studentClass','topName','topClass','ilStudentName','ilStudentClass','scIdentityName','scIdentityClass','profileName','profileClass'];
var CHIP_SEL=['#student-label','#learner','#userInfo','#studentInfo','#studentChip','#rstudent','#resultName','#studentLabel','#studentMini','[data-sc-shared-student]','.student-mini','.sc-unified-user'];
function fill(el,v){
 if(!el||!('value' in el))return;
 if(!el.value){el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}
}
function hideField(el){
 if(!el)return;
 var box=el.closest('.field,.form-field,.input-group,.form-row,.sc-field,.student-field,label')||el;
 // If the wrapper also contains the start button, hide only the input and its label.
 if(box!==el&&box.querySelector('button,[type=submit]')){box=el;var lab=el.id&&document.querySelector('label[for="'+el.id+'"]');if(lab)lab.classList.add('tiep-hidden');var prev=el.previousElementSibling;if(prev&&prev.tagName==='LABEL')prev.classList.add('tiep-hidden');}
 box.classList.add('tiep-hidden');
 var help=box.nextElementSibling;
 if(help&&/^(SMALL|DIV)$/.test(help.tagName)&&/lớp|Lớp|XD|tên/i.test(help.textContent||'')&&!help.querySelector('button,input'))help.classList.add('tiep-hidden');
}
function apply(){
 FIELD_IDS.forEach(function(id){
  var el=document.getElementById(id);if(!el)return;
  if('value' in el){fill(el,/Class$/.test(id)?PROFILE.className:PROFILE.name);hideField(el);}
  else{
   el.classList.add('tiep-hidden');
   // "Student: <b>…</b> | Class: <b>…</b>" — hide the whole line when only labels remain.
   var par=el.parentElement;
   if(par&&!par.querySelector('button,input,select,textarea,#timer,.timer')){
    var rest='';par.childNodes.forEach(function(n){if(n.nodeType===3||(n.nodeType===1&&!n.classList.contains('tiep-hidden')))rest+=n.textContent;});
    if(!rest.replace(/Student|Class|Học sinh|Họ tên|Họ và tên|Lớp|Name|[\s|:·•\-–—👤📚]/gi,''))par.classList.add('tiep-hidden');
   }
  }
 });
 CHIP_SEL.forEach(function(s){document.querySelectorAll(s).forEach(function(n){n.classList.add('tiep-hidden')})});
 addTheme();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
window.addEventListener('load',function(){apply();setTimeout(apply,600);});
})();
