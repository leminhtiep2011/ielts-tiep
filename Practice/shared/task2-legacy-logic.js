/* UI bridge for older inline IELTS Task 2 lessons: preserves their native draft and drag/drop handlers. */
(()=>{
'use strict';
if(window.__scWt2LegacyLogicV1)return;
window.__scWt2LegacyLogicV1=true;
document.body.classList.add('sc-wt2-legacy-updated');
document.body.dataset.scProofAfterBodyOnly='1';
const style=document.createElement('style');style.id='sc-wt2-legacy-logic-css';style.textContent="\n.sc-wt2-legacy-logic .logic-start,.sc-wt2-legacy-logic .logic-fixed-node.logic-start{display:none!important}\n.sc-wt2-legacy-logic .logic-palette{position:sticky!important;top:var(--logic-sticky-top,155px)!important;z-index:14!important;max-height:130px!important;overflow:hidden!important;padding:8px 11px!important;margin:7px 0 12px!important;border:1px solid #FCCDC4!important;background:#FEF6F0!important;box-shadow:0 4px 12px #20547f16!important}\n.sc-wt2-legacy-logic .logic-palette.sc-legacy-expanded{max-height:min(250px,43vh)!important}\n.sc-wt2-legacy-logic .logic-palette-top{margin-bottom:6px!important;gap:8px!important}\n.sc-wt2-legacy-logic .logic-palette-top strong{font-size:12px}\n.sc-wt2-legacy-logic .logic-palette-top small{font-size:10px}\n.sc-wt2-legacy-logic .logic-palette-list{gap:4px!important;max-height:76px!important;overflow-y:auto!important;align-content:flex-start!important;scrollbar-width:thin}\n.sc-wt2-legacy-logic .sc-legacy-expanded .logic-palette-list{max-height:min(190px,34vh)!important}\n.sc-wt2-legacy-logic .logic-term{font-size:11px!important;line-height:1.35!important;padding:4px 8px!important;margin:0!important;border-radius:8px!important}\n.sc-wt2-legacy-logic .sc-legacy-palette-toggle{background:#fff;border:1px solid #FBB9AC;border-radius:8px;padding:4px 9px;font-size:11px;font-weight:850;color:#312C6D;cursor:pointer}\n.sc-wt2-legacy-logic .sc-legacy-palette-toggle:hover{background:#FDECE1}\n.sc-wt2-legacy-logic .logic-drop-slot.sc-legacy-dual{display:flex;flex-direction:column;gap:6px;justify-content:center;min-height:105px;padding:12px 15px;background:#FEF6F0;border:2px dashed #F36D66;border-radius:13px}\n.sc-wt2-legacy-logic .sc-legacy-slot-title{text-align:center;color:#312C6D;font-size:12px;font-weight:850}\n.sc-wt2-legacy-logic textarea.sc-legacy-slot-input,.sc-wt2-legacy-logic textarea.sc-legacy-node-editor{display:block;width:100%;min-height:62px;border:1px solid #FBBEB2;background:#fff;color:#29255A;border-radius:9px;padding:10px 12px;font:13px/1.5 Inter,system-ui,Arial,sans-serif;resize:vertical;box-sizing:border-box;outline-offset:1px}\n.sc-wt2-legacy-logic textarea:is(.sc-legacy-slot-input,.sc-legacy-node-editor):focus{border-color:#F14F46;outline:2px solid #FAB1A2}\n.sc-wt2-legacy-logic .sc-legacy-node-label{display:block;color:#312C6D;font-size:11px;font-weight:850;text-align:left;margin-bottom:5px}\n.sc-wt2-legacy-logic .sc-legacy-hint{display:block;color:#F14F47;font-size:11px;font-weight:500;line-height:1.5;text-align:left;margin:4px 0 8px}\nbody.sc-wt2-legacy-updated .logic-note .logic-start{display:none!important}\n@media(max-width:680px){.sc-wt2-legacy-logic .logic-palette{max-height:137px!important;padding:7px 9px!important}.sc-wt2-legacy-logic .logic-palette-top{flex-wrap:wrap}.sc-wt2-legacy-logic .logic-palette-list{max-height:70px!important}}\n";document.head.append(style);
const help='Kéo thả cụm từ từ kho từ vựng hoặc tự viết vào ô trống để xây dựng Logic Chain.';
let queued=false;
function patch(){
 document.querySelectorAll('.logic-chain-workarea').forEach(work=>{
  // New shared-template pages already support typing, so leave them unchanged.
  if(work.querySelector('.palette-toggle,[data-slot-write]'))return;
  work.classList.add('sc-wt2-legacy-logic');
  const palette=work.querySelector('.logic-palette');
  if(palette&&!palette.querySelector('.sc-legacy-palette-toggle')){
   const toggle=document.createElement('button');toggle.type='button';toggle.className='sc-legacy-palette-toggle';
   toggle.textContent='Xem thêm ↓';toggle.setAttribute('aria-expanded','false');
   toggle.addEventListener('click',()=>{
    const expanded=palette.classList.toggle('sc-legacy-expanded');
    toggle.setAttribute('aria-expanded',String(expanded));toggle.textContent=expanded?'Thu gọn ↑':'Xem thêm ↓';
   });
   palette.querySelector('.logic-palette-top')?.append(toggle);
  }
  const start=work.querySelector('.logic-start');
  if(start){
   const arrow=start.nextElementSibling;
   start.remove();
   if(arrow?.classList.contains('chain-arrow'))arrow.remove();
  }
  // Existing nodes remain in state. Replace their read-only display with editable textareas.
  for(const node of work.querySelectorAll('.chain-node')){
   const label=node.querySelector('.logic-mid-text');
   if(!label||label.querySelector('textarea'))continue;
   const strong=label.querySelector('strong');
   if(!strong)continue;
   const text=strong.textContent==='Chọn một cụm từ'?'':strong.textContent;
   const editor=document.createElement('textarea');
   editor.className='sc-legacy-node-editor';
   editor.dataset.chainText=node.dataset.nodeBody;
   editor.dataset.chainIndex=node.dataset.nodeIndex;
   editor.setAttribute('rows','2');editor.setAttribute('draggable','false');
   editor.setAttribute('spellcheck','false');
   editor.placeholder='Tự viết hoặc chỉnh sửa mắt xích...';
   editor.value=text;
   const small=label.querySelector('small');
   if(small){small.textContent='Mắt xích '+(Number(node.dataset.nodeIndex)+1)+' · Tự viết / chỉnh sửa';small.classList.add('sc-legacy-node-label');}
   strong.replaceWith(editor);
  }
  const first=work.querySelector('.chain-node .logic-mid-text');
  if(first){
   const editor=first.querySelector('textarea');
   if(editor&&!first.querySelector('.sc-legacy-hint')){
    const h=document.createElement('span');h.className='sc-legacy-hint';h.textContent=help;
    editor.before(h);
   }
  }
  for(const slot of work.querySelectorAll('.logic-drop-slot')){
   if(slot.querySelector('.sc-legacy-slot-input'))continue;
   const body=slot.closest('[data-drop-body]')?.dataset.dropBody;
   const at=slot.dataset.slotIndex;
   if(!body||at===undefined)continue;
   slot.classList.add('sc-legacy-dual');
   slot.textContent='';
   const title=document.createElement('span');title.className='sc-legacy-slot-title';
   title.textContent='＋ Mắt xích '+(Number(at)+1)+' · Kéo thả hoặc tự viết';
   slot.append(title);
   if(!first){
    const h=document.createElement('span');h.className='sc-legacy-hint';h.textContent=help;slot.append(h);
   }
   const input=document.createElement('textarea');
   input.className='sc-legacy-slot-input';input.rows=2;input.spellcheck=false;input.draggable=false;
   input.dataset.scLegacySlotBody=body;input.dataset.scLegacySlotAt=at;
   input.placeholder='Nhập ý logic của em tại đây...';
   slot.append(input);
  }
  const intro=work.closest('.q')?.previousElementSibling;
  if(intro?.tagName==='P'&&/Đánh giá Logic Chain|Sắp xếp các cụm từ|Chọn tối đa/.test(intro.textContent||''))intro.hidden=true;
  const instruction=work.querySelector('p.small');
  if(instruction&&/Kéo cụm từ|Bấm từ vựng|Chuỗi có tối đa|Mỗi vị trí có ô trống/.test(instruction.textContent||'')){
   instruction.textContent='Sắp xếp mắt xích theo trình tự nguyên nhân → cơ chế tác động → kết quả.';
  }
  const after=work.nextElementSibling;
  if(after?.classList.contains('logic-after-chain')){
   const heading=after.querySelector('h4');if(heading)heading.textContent='Ví dụ minh họa';
   for(const button of after.querySelectorAll('[data-evaluate-logic]')){button.hidden=true;button.style.display='none';}
   const review=after.querySelector('[id^="logicReview"]');if(review)review.hidden=true;
  }
 });
}
const request=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;patch()})};
document.addEventListener('dragstart',e=>{
 if(e.target.closest('textarea.sc-legacy-slot-input,textarea.sc-legacy-node-editor'))e.stopImmediatePropagation();
},true);
function commitSlot(area){
 if(!area?.isConnected||!area.value.trim())return;
 const body=Number(area.dataset.scLegacySlotBody),at=Number(area.dataset.scLegacySlotAt);
 if(![1,2].includes(body)||!Number.isInteger(at))return;
 const entered=area.value,host=area.closest('.logic-chain-workarea');
 if(!host)return;
 const temporary=document.createElement('button');
 temporary.type='button';temporary.hidden=true;temporary.dataset.addNode=String(body);
 host.append(temporary);temporary.click();temporary.remove();
 patch();
 const editor=host.querySelector('.chain-node[data-node-body="'+body+'"][data-node-index="'+at+'"] textarea.sc-legacy-node-editor');
 if(editor){
  editor.value=entered;editor.dispatchEvent(new Event('input',{bubbles:true}));
  editor.focus();editor.setSelectionRange(entered.length,entered.length);
 }
}
document.addEventListener('input',e=>{
 const area=e.target.closest('textarea.sc-legacy-slot-input');
 if(area&&!e.isComposing)commitSlot(area);
});
document.addEventListener('compositionend',e=>{
 const area=e.target.closest('textarea.sc-legacy-slot-input');
 if(area)commitSlot(area);
});
const observer=new MutationObserver(request);
observer.observe(document.body,{childList:true,subtree:true});
request();
})();