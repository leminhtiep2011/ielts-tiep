(()=>{'use strict';
const $=id=>document.getElementById(id),screen=$('wardrobe-screen'),grid=$('wardrobe-grid'),message=$('wardrobe-message');
let state=null,tab='shop',busy=false;
const labels={outfit:'Trang phục',hair_color:'Màu tóc',glasses_style:'Kiểu kính'};
const icons={outfit:'🧥',hair_color:'💇',glasses_style:'👓'};
function note(s){if(message)message.textContent=s;}
function render(){
 if(!state||!grid)return;
 $('wardrobe-coins').textContent=String(state.coins);
 document.querySelectorAll('[data-wardrobe-tab]').forEach(b=>b.classList.toggle('active',b.dataset.wardrobeTab===tab));
 const items=tab==='shop'?state.items:state.items.filter(x=>state.owned.includes(x.id));
 if(!items.length){grid.innerHTML='<div class="wardrobe-empty">'+(tab==='shop'?'Hiện chưa có vật phẩm nào trong cửa hàng.':'Tủ đồ đang trống. Hãy mua món đầu tiên bằng coin từ Quiz nhé!')+'</div>';return;}
 grid.replaceChildren();
 items.forEach(item=>{
  const owned=state.owned.includes(item.id),equipped=state.avatar?.outfit===item.id||state.avatar?.hair_color===item.metadata?.hair_color||state.avatar?.glasses_style===item.metadata?.glasses_style;
  const card=document.createElement('article');card.className='wardrobe-card';
  const icon=document.createElement('div');icon.className='wardrobe-icon';icon.textContent=icons[item.category]||'🎒';
  const title=document.createElement('h3');title.textContent=item.name;
  const desc=document.createElement('p');desc.textContent=(labels[item.category]||'Vật phẩm')+' · '+(item.metadata?.description||'Món đồ mới cho nhân vật.');
  const button=document.createElement('button');
  if(tab==='shop'&&!owned){button.textContent='🪙 '+item.price+' coins · Mua';button.disabled=busy||state.coins<item.price;button.addEventListener('click',()=>buy(item.id));}
  else if(tab==='shop'&&owned){button.textContent='Đã sở hữu';button.disabled=true;}
  else{button.textContent=equipped?'Đang sử dụng':'Trang bị';button.disabled=busy||equipped;button.addEventListener('click',()=>equip(item.id));}
  card.append(icon,title,desc,button);grid.append(card);
 });
}
async function reload(){const b=window.WordQuestBackend;if(!b?.isReady())throw new Error('Cần tài khoản đã kết nối để dùng cửa hàng. Coin thử không được chấp nhận.');state=await b.getCosmetics();render();}
async function buy(id){if(busy)return;busy=true;render();try{const r=await window.WordQuestBackend.purchaseCosmetic(id);await reload();note(r.already_owned?'Em đã sở hữu vật phẩm này.':'Mua thành công! Coin đã được trừ từ ví Quiz.');}catch(e){note(e.message==='WQ_INSUFFICIENT_COINS'?'Chưa đủ coin. Hãy hoàn thành thêm thử thách Quiz nhé.':'Không thể mua vật phẩm: '+(e.message||String(e)));}finally{busy=false;render();}}
async function equip(id){if(busy)return;busy=true;render();try{state.avatar=await window.WordQuestBackend.equipCosmetic(id);await reload();note('Đã trang bị. Diện mạo nhân vật đã được cập nhật và lưu vào tài khoản.');}catch(e){note('Không thể trang bị: '+(e.message||String(e)));}finally{busy=false;render();}}
$('wardrobe-open')?.addEventListener('click',async()=>{screen.hidden=false;tab='shop';note('Đang tải cửa hàng...');try{await reload();note('Coin trong ví được đồng bộ trực tiếp với phần thưởng Quiz.');}catch(e){grid.innerHTML='<div class="wardrobe-empty">'+e.message+'</div>';note('');}});
$('wardrobe-close')?.addEventListener('click',()=>screen.hidden=true);
document.querySelectorAll('[data-wardrobe-tab]').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.wardrobeTab;render();}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&screen&&!screen.hidden)screen.hidden=true;});
window.addEventListener('wq-backend-ready',()=>{if(screen&&!screen.hidden)reload().catch(e=>note(e.message));});
})();