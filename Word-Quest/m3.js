(()=>{'use strict';
const $=id=>document.getElementById(id),screen=$('m3-screen'),content=$('m3-content');
const items=[
{id:'carrot',name:'Hạt cà rốt',emoji:'🥕',price:10,kind:'seed',desc:'60 giây · thu hoạch +18 xu'},
{id:'sunflower',name:'Hạt hướng dương',emoji:'🌻',price:15,kind:'seed',desc:'90 giây · thu hoạch +28 xu'},
{id:'tree',name:'Cây táo',emoji:'🌳',price:35,kind:'decor',desc:'Trang trí khu vườn.'},
{id:'bench',name:'Ghế gỗ',emoji:'🪑',price:25,kind:'decor',desc:'Góc nghỉ dưới tán cây.'},
{id:'lamp',name:'Đèn sân vườn',emoji:'🏮',price:30,kind:'decor',desc:'Thắp sáng khu đất.'},
{id:'shirt',name:'Áo phiêu lưu xanh',emoji:'🥼',price:40,kind:'wear',desc:'Trang phục nhà thám hiểm.'},
{id:'hat',name:'Mũ chiếc lá',emoji:'👒',price:30,kind:'wear',desc:'Phụ kiện thiên nhiên.'},
{id:'house',name:'Nâng cấp ngôi nhà',emoji:'🏡',price:80,kind:'build',desc:'Nâng cấp căn nhà của em.'}
];
const profile=()=>window.WordQuestBackend?.getProfile?.();
const userKey=()=> 'wq_m3_'+(profile()?.id||'guest');
const classKey=()=> 'wq_m3_class_'+(profile()?.class_id||'demo');
const fresh=()=>({coins:120,house:0,plots:Array(24).fill(null),bag:{},owned:[],wear:{shirt:'default',hat:'none'},harvested:0});
let s=fresh(),tab='plot';
function load(){try{s=Object.assign(fresh(),JSON.parse(localStorage.getItem(userKey())||'{}'))}catch{s=fresh()}if(!Array.isArray(s.plots)||s.plots.length!==24)s.plots=Array(24).fill(null);s.bag=s.bag||{};s.owned=s.owned||[];s.wear=s.wear||{shirt:'default',hat:'none'}}
function save(){localStorage.setItem(userKey(),JSON.stringify(s));$('m3-coins').textContent=s.coins}
function note(t){$('m3-note').textContent=t}
function status(p){return Date.now()-p.at>=p.ms?'ready':'growing'}
function card(x,action){return '<article class="m3-card"><div class="emoji">'+x.emoji+'</div><h4>'+x.name+'</h4><p>'+x.desc+'</p>'+action+'</article>'}
function render(){
 $('m3-coins').textContent=s.coins;document.querySelectorAll('.m3-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
 if(tab==='plot'){
 const used=s.plots.filter(Boolean).length,plants=s.plots.filter(x=>x?.type==='plant').length;
 content.innerHTML='<div class="m3-section-title"><div><h3>Mảnh đất 6 × 4</h3><p>Chạm ô trống để trồng cây hoặc đặt đồ vật.</p></div><span class="m3-badge">NHÀ CẤP '+(s.house+1)+'</span></div><div class="m3-stats"><span class="m3-stat">🌱 '+plants+' luống cây</span><span class="m3-stat">📦 '+used+'/24 ô đất</span><span class="m3-stat">🧺 '+s.harvested+' lần thu hoạch</span></div><div class="m3-land">'+s.plots.map((p,i)=>{if(!p)return '<button class="m3-cell" data-cell="'+i+'">＋<small>Ô đất</small></button>';if(p.type==='plant'){let ready=status(p)==='ready';return '<button class="m3-cell plant" data-cell="'+i+'">'+(ready?'✨':p.emoji)+'<small>'+(ready?'Thu hoạch':Math.max(1,Math.ceil((p.ms-(Date.now()-p.at))/1000))+'s')+'</small></button>'}return '<button class="m3-cell '+(p.type==='house'?'house':'')+'" data-cell="'+i+'">'+p.emoji+'<small>'+p.name+'</small></button>'}).join('')+'</div><div class="m3-stats"><button class="m3-action" data-shop="seed">🌱 Mua hạt giống</button><button class="m3-action" data-shop="decor">🪴 Đồ trang trí</button><button class="m3-action" data-shop="build">🏠 Xây nhà</button></div>';
 }else if(tab==='shop'){
 content.innerHTML='<div class="m3-section-title"><div><h3>Cửa hàng vật phẩm</h3><p>Mua hạt giống, vật trang trí và nâng cấp nhà.</p></div><span class="m3-badge">SHOP</span></div><div class="m3-cards">'+items.filter(x=>x.kind!=='wear').map(x=>card(x,'<button data-buy="'+x.id+'" '+(x.kind==='build'&&s.house?'disabled':'')+'>🪙 '+x.price+' xu · Mua</button>')).join('')+'</div>';
 }else if(tab==='wardrobe'){
 content.innerHTML='<div class="m3-section-title"><div><h3>Tủ quần áo nhân vật</h3><p>Mua và chọn trang phục yêu thích.</p></div><span class="m3-badge">WARDROBE</span></div><div class="m3-stats"><span class="m3-stat">👕 Áo: '+(s.wear.shirt==='default'?'Mặc định':items.find(x=>x.id===s.wear.shirt)?.name)+'</span><span class="m3-stat">🎩 Mũ: '+(s.wear.hat==='none'?'Chưa đội':items.find(x=>x.id===s.wear.hat)?.name)+'</span></div><div class="m3-cards">'+items.filter(x=>x.kind==='wear').map(x=>card(x,s.owned.includes(x.id)?'<button data-equip="'+x.id+'">'+(s.wear.shirt===x.id||s.wear.hat===x.id?'Đang mặc':'Mặc trang phục')+'</button>':'<button data-buy="'+x.id+'">🪙 '+x.price+' xu · Mua</button>')).join('')+'</div>';
 }else{
 let c={contributions:0,trees:0,decor:0};try{c=Object.assign(c,JSON.parse(localStorage.getItem(classKey())||'{}'))}catch{}
 content.innerHTML='<div class="m3-section-title"><div><h3>Khu vườn chung của lớp</h3><p>Cùng nhau làm xanh không gian lớp học.</p></div><span class="m3-badge">CLASS GARDEN</span></div><div class="m3-note">Bản hiện tại lưu khu vườn lớp trên cùng trình duyệt/thiết bị. Muốn các bạn ở thiết bị khác nhau cùng nhìn thấy và đóng góp, cần bật đồng bộ Supabase.</div><div class="m3-stats"><span class="m3-stat">🤝 '+c.contributions+' đóng góp</span><span class="m3-stat">🌳 '+c.trees+' cây</span><span class="m3-stat">🪴 '+c.decor+' vật trang trí</span></div><div class="m3-cards">'+card({emoji:'🌱',name:'Góp cây xanh',desc:'Đóng góp 20 xu cho khu vườn lớp.'},'<button data-class="tree">Góp 20 xu</button>')+card({emoji:'🪑',name:'Trang trí sân chung',desc:'Đóng góp 15 xu cho lớp.'},'<button data-class="decor">Góp 15 xu</button>')+'</div>';
 }
}
function buy(id){let x=items.find(v=>v.id===id);if(!x||s.coins<x.price)return note('Chưa đủ xu để mua vật phẩm.');if(x.kind==='build'){s.house=1;if(!s.plots.some(p=>p?.type==='house'))s.plots[0]={type:'house',emoji:'🏡',name:'Nhà của em'}}else if(x.kind==='wear'){if(s.owned.includes(id))return;s.owned.push(id)}else s.bag[id]=(s.bag[id]||0)+1;s.coins-=x.price;save();render();note('Đã mua thành công!')}
function cell(i){let p=s.plots[i];if(p?.type==='plant'){if(status(p)!=='ready')return note('Cây vẫn đang lớn, hãy quay lại sau nhé!');s.coins+=p.reward;s.harvested++;s.plots[i]=null;save();render();return note('Thu hoạch thành công! +'+p.reward+' xu.')}if(p)return note('Ô đất này đã có vật phẩm.');let x=items.find(v=>v.kind==='seed'&&(s.bag[v.id]||0)>0)||items.find(v=>v.kind==='decor'&&(s.bag[v.id]||0)>0);if(!x){tab='shop';render();return note('Túi đồ trống. Hãy mua hạt giống hoặc đồ trang trí trước.')}s.bag[x.id]--;s.plots[i]=x.kind==='seed'?{type:'plant',id:x.id,emoji:x.emoji,at:Date.now(),ms:x.id==='carrot'?60000:90000,reward:x.id==='carrot'?18:28}:{type:'decor',id:x.id,emoji:x.emoji,name:x.name};save();render();note(x.kind==='seed'?'Đã gieo hạt! Cây sẽ lớn sau một lúc.':'Đã đặt vật trang trí!')}
$('m3-open').addEventListener('click',()=>{load();tab='plot';render();screen.hidden=false});
$('m3-close').addEventListener('click',()=>screen.hidden=true);
document.querySelector('.m3-tabs').addEventListener('click',e=>{let b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;render()}});
$('m3-help').addEventListener('click',()=>note('Mua hạt giống ở Cửa hàng, chạm ô đất trống để gieo. Cây phát sáng là đã đến lúc thu hoạch. Xu trong khu đất là xu thử nghiệm riêng.'));
content.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.buy)return buy(b.dataset.buy);if(b.dataset.cell!==undefined)return cell(Number(b.dataset.cell));if(b.dataset.shop){tab='shop';render();return note('Chọn vật phẩm muốn mua trong cửa hàng.')}if(b.dataset.equip){let x=items.find(v=>v.id===b.dataset.equip);s.wear[x.id==='hat'?'hat':'shirt']=x.id;save();render();return note('Đã đổi trang phục.')}if(b.dataset.class){let c={contributions:0,trees:0,decor:0};try{c=Object.assign(c,JSON.parse(localStorage.getItem(classKey())||'{}'))}catch{}let cost=b.dataset.class==='tree'?20:15;if(s.coins<cost)return note('Chưa đủ xu.');s.coins-=cost;c.contributions++;c[b.dataset.class==='tree'?'trees':'decor']++;localStorage.setItem(classKey(),JSON.stringify(c));save();render();note('Cảm ơn em đã đóng góp cho lớp!')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')screen.hidden=true});
})();
