/* Dolphin Reading — video-backed cinematic reading stage.
 * Four local scene videos are synchronized to reading paragraphs.
 * Other Reading Library articles remain untouched. */
(()=>{
 'use strict';
 const scenes=[
  {video:'scene-1.mp4',title:'Moving together',detail:'A pod coordinates its movement underwater.',caption:'Coordination · movement · group behaviour'},
  {video:'scene-2.mp4',title:'Whistles and clicks',detail:'Clicks help dolphins investigate their surroundings through echolocation.',caption:'Whistles · clicks · echolocation'},
  {video:'scene-3.mp4',title:'Keeping in contact',detail:'Sound helps dolphins remain connected even when visibility is limited.',caption:'Underwater sound · communication'},
  {video:'scene-4.mp4',title:'Human-made noise',detail:'Shipping and other human activities introduce noise into marine habitats.',caption:'Shipping · underwater noise'}
 ];

 // Original, procedural pixel-art scene. No third-party footage or external dependencies.
 function createPodScene(canvas){
  const W=480,H=270;canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext('2d');if(!ctx)return null;
  ctx.imageSmoothingEnabled=false;
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  const b=bg.getContext('2d');
  let seed=4173;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  function poly(g,points,color){g.fillStyle=color;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(Math.round(x),Math.round(y)):g.moveTo(Math.round(x),Math.round(y)));g.closePath();g.fill()}
  // Layered deep ocean with a softly lit surface, sand ridges and distant reef silhouettes.
  for(let y=0;y<H;y+=2){
   const t=y/H;const c=t<.55?[Math.round(17-10*t),Math.round(113-69*t),Math.round(153-58*t)]:[Math.round(13-5*t),Math.round(86-49*t),Math.round(135-68*t)];
   b.fillStyle='rgb('+c.join(',')+')';b.fillRect(0,y,W,2);
  }
  for(let i=0;i<80;i++){const x=rand()*W,y=rand()*36,w=5+rand()*30;b.fillStyle=i%3===0?'#86d7d928':'#c6f4e91d';b.fillRect(x|0,y|0,w|0,1+(i%2));}
  for(let i=0;i<9;i++){const x=20+i*53;poly(b,[[x,0],[x+12,0],[x+108,220],[x+45,220]],'#b4eff508')}
  poly(b,[[0,235],[42,221],[83,233],[132,218],[190,237],[252,228],[319,240],[380,219],[480,231],[480,270],[0,270]],'#1F1C43');
  poly(b,[[0,252],[38,246],[88,258],[147,242],[214,250],[280,244],[350,260],[420,239],[480,250],[480,270],[0,270]],'#1A173A');
  for(let i=0;i<36;i++){let x=rand()*W,y=240+rand()*29;b.fillStyle=i%2?'#2D2964':'#221F4C';b.fillRect(x|0,y|0,(4+rand()*20)|0,2);}
  for(const [x,y,h] of [[12,256,38],[25,259,20],[450,263,32],[465,265,44],[429,263,20]]){
   poly(b,[[x-2,y],[x-7,y-h*.55],[x-5,y-h],[x+1,y-h*.48],[x+5,y-h*.8],[x+6,y-h*.45],[x+2,y]],'#1F6C64');
   b.fillStyle='#2B958A';b.fillRect(x-2,y-h*.4|0,1,h*.4|0);
  }
  const specks=Array.from({length:95},()=>({x:rand()*W,y:rand()*H,s:rand()>.87?2:1,v:1+rand()*4,a:.13+rand()*.32}));
  // A rounded path: lead dolphin turns first, followers reach the turn later.
  const x0=110,x1=370,y0=83,r=49,L=x1-x0,C=Math.PI*r,total=2*L+2*C;
  function route(d){
   d=((d%total)+total)%total;
   if(d<L)return {x:x0+d,y:y0,a:0};
   d-=L;if(d<C){const q=d/r;return {x:x1+r*Math.sin(q),y:y0+r-r*Math.cos(q),a:q}}
   d-=C;if(d<L)return {x:x1-d,y:y0+2*r,a:Math.PI};
   d-=L;const q=d/r;return {x:x0-r*Math.sin(q),y:y0+r+r*Math.cos(q),a:Math.PI+q};
  }
  const pod=[{delay:0,side:0,k:1.05},{delay:45,side:-19,k:.88},{delay:66,side:20,k:.93},{delay:104,side:-33,k:.76},{delay:128,side:30,k:.78}];
  function dolphin(x,y,a,k,t,n){
   ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(a);ctx.scale(k,k);
   const wag=Math.sin(t*8+n*.8)*3;
   // Flippers, dorsal fin and forked flukes are layered behind the streamlined body.
   poly(ctx,[[-7,-3],[-19,-22],[-11,-22],[1,-7]],'#312C6D');
   poly(ctx,[[1,3],[-12,20],[-19,18],[-6,1]],'#46C9BC');
   poly(ctx,[[-27,-3],[-35,-7+wag],[-46,-14+wag],[-43,-5+wag],[-38,0+wag],[-43,7+wag],[-46,14+wag],[-35,7+wag],[-27,3]],'#F14C43');
   poly(ctx,[[-37,-1+wag],[-45,-11+wag],[-42,-4+wag],[-35,0+wag],[-42,10+wag],[-45,13+wag],[-35,4+wag]],'#7DD9D0');
   poly(ctx,[[-33,-3],[-23,-6],[-14,-10],[-2,-11],[10,-10],[17,-7],[22,-3],[29,-2],[33,0],[29,3],[20,4],[15,8],[6,11],[-7,10],[-18,7],[-27,4],[-33,3]],'#2C2862');
   poly(ctx,[[-32,-2],[-22,-5],[-12,-9],[1,-10],[11,-9],[18,-6],[22,-2],[30,-1],[30,2],[20,3],[14,7],[5,10],[-8,9],[-19,6],[-29,3]],'#65D2C7');
   poly(ctx,[[-20,-5],[-9,-9],[3,-9],[12,-7],[18,-4],[10,-5],[-4,-5],[-15,-2]],'#B3E9E4');
   poly(ctx,[[-21,4],[-8,6],[3,6],[14,3],[20,2],[15,7],[5,9],[-8,8]],'#AEE8E2');
   poly(ctx,[[-9,-4],[-12,-17],[-6,-15],[4,-5]],'#312D6C');
   poly(ctx,[[-8,-7],[-10,-14],[-6,-12],[-2,-6]],'#76D7CD');
   ctx.fillStyle='#1F1C45';ctx.fillRect(15,-3,2,2);ctx.fillStyle='#E8F8F7';ctx.fillRect(15,-3,1,1);
   ctx.fillStyle='#332F6A';ctx.fillRect(23,2,6,1);
   ctx.restore();
  }
  function draw(t){
   ctx.clearRect(0,0,W,H);ctx.drawImage(bg,0,0);
   for(const p of specks){ctx.globalAlpha=p.a;ctx.fillStyle='#BCEDE8';ctx.fillRect((p.x+Math.sin(t*.5+p.y)*3)|0,((p.y-t*p.v)%H+H)%H|0,p.s,p.s)}
   ctx.globalAlpha=1;
   const dist=(t*60+35)%total;
   const bodies=pod.map((p,n)=>{const v=route(dist-p.delay);const wobble=Math.sin(t*1.7+n)*2;return {x:v.x-Math.sin(v.a)*(p.side+wobble),y:v.y+Math.cos(v.a)*(p.side+wobble),a:v.a,k:p.k,n}});
   // Soft stylized pulses illustrate communication, not literal visible sound.
   const pulse=t%3.5;
   if(pulse<1.25){
    const lead=bodies[0];const radius=9+pulse*29;ctx.save();ctx.translate(lead.x,lead.y);ctx.rotate(lead.a);
    ctx.strokeStyle='rgba(154,240,236,'+(0.45*(1-pulse/1.25))+')';ctx.lineWidth=1.5;
    for(let j=0;j<2;j++){ctx.beginPath();ctx.arc(30,0,radius+j*8,-.88,.88);ctx.stroke()}ctx.restore();
   }
   for(const v of bodies.slice().sort((a,b)=>a.y-b.y))dolphin(v.x,v.y,v.a,v.k,t,v.n);
   // Sunlit caustics in the upper water; no overlay on animal silhouettes.
   ctx.fillStyle='#bbf2ef18';for(let i=0;i<16;i++){const x=(i*32+Math.sin(t*.6+i)*7)|0;ctx.fillRect(x,18+(i%4)*5,14+(i%3)*4,1)}
  }
  let frame=0,running=false,elapsed=0,last=0;
  function tick(now){if(!running)return;if(last)elapsed+=Math.min((now-last)/1000,.05);last=now;draw(elapsed);frame=requestAnimationFrame(tick)}
  function play(){if(running)return;running=true;last=0;frame=requestAnimationFrame(tick)}
  function pause(){running=false;cancelAnimationFrame(frame);last=0}
  function reset(){pause();elapsed=0;draw(0)}
  reset();return {play,pause,reset,get playing(){return running}};
 }

 const ACTIVE='dolphin-reading-active';
 function mount(host,paragraphs){
  if(!host||!paragraphs?.length)return;
  dispose(host);
  const all=Array.from(paragraphs);
  const reading=all[0].parentElement;
  if(!reading)return;
  host.dataset.dolphinMounted='1';
  host.setAttribute('aria-label','Dolphin video scenes');
  const card=document.createElement('section');card.className='dolphin-scene-card';
  const visual=document.createElement('div');visual.className='dolphin-scene-visual';
  const poster=document.createElement('img');poster.src='./dolphin-scenes/scene-1.webp';poster.alt='Dolphins underwater';poster.decoding='async';poster.draggable=false;
  const video=document.createElement('video');
  video.className='dolphin-scene-video';
  video.muted=true;video.autoplay=true;video.loop=true;video.playsInline=true;
  video.setAttribute('muted','');video.setAttribute('playsinline','');video.setAttribute('aria-hidden','true');
  video.preload='metadata';
  const fallback=document.createElement('div');fallback.className='dolphin-scene-fallback';fallback.hidden=true;
  fallback.textContent='Video tạm thời chưa phát được. Có thể tiếp tục đọc và chọn đoạn.';
  const pixelCanvas=document.createElement('canvas');pixelCanvas.className='dolphin-pixel-canvas';pixelCanvas.hidden=true;pixelCanvas.setAttribute('role','img');pixelCanvas.setAttribute('aria-label','Pixel animation: a dolphin pod follows the leader around a turn, with illustrative sound pulses.');
  const podScene=createPodScene(pixelCanvas);
  visual.append(poster,video,pixelCanvas,fallback);
  const copy=document.createElement('div');copy.className='dolphin-scene-copy';
  const heading=document.createElement('strong'),sub=document.createElement('p'),caption=document.createElement('span');
  copy.append(heading,sub,caption);
  const nav=document.createElement('div');nav.className='dolphin-scene-navigation';
  const prev=document.createElement('button'),next=document.createElement('button');
  prev.type='button';next.type='button';prev.textContent='← Đoạn trước';next.textContent='Đoạn sau →';
  prev.setAttribute('aria-label','Chuyển sang đoạn trước');
  next.setAttribute('aria-label','Chuyển sang đoạn sau');
  const toggle=document.createElement('button');toggle.type='button';toggle.hidden=true;toggle.textContent='Tạm dừng';
  toggle.addEventListener('click',()=>{if(!podScene)return;if(podScene.playing){podScene.pause();toggle.textContent='Phát tiếp'}else{podScene.play();toggle.textContent='Tạm dừng'}});
  nav.append(prev,toggle,next);card.append(visual,copy,nav);host.append(card);
  let current=-1,changing=false,request=0,stockTimer=0,stockAttempt=0,stockActive=false,disposed=false;
  // Direct MP4 renditions of Pexels video 5607986, verified against its API metadata.
  // Pexels license: attribution not required. Keep an offline animation if unavailable.
  const stockSources=[
   'https://videos.pexels.com/video-files/5607986/5607986-hd_1280_720_30fps.mp4',
   'https://videos.pexels.com/video-files/5607986/5607986-sd_960_540_30fps.mp4',
   'https://videos.pexels.com/video-files/5607986/5607986-sd_640_360_30fps.mp4'
  ];
  function clearStockTimer(){window.clearTimeout(stockTimer);stockTimer=0}
  function showPixel(){
   if(!podScene){poster.hidden=false;fallback.hidden=false;return}
   pixelCanvas.hidden=false;poster.hidden=true;toggle.hidden=false;
   if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)podScene.play();
   toggle.textContent=podScene.playing?'Tạm dừng':'Phát tiếp';
   caption.textContent='Pixel animation · Illustrative sound waves';
  }
  function tryStock(token){
   if(disposed||token!==request||current!==0)return;
   clearStockTimer();
   if(stockAttempt>=stockSources.length){
    stockActive=false;video.hidden=true;video.pause();video.removeAttribute('src');video.load();showPixel();return;
   }
   stockActive=true;const source=stockSources[stockAttempt++];
   video.hidden=false;video.style.opacity='0';video.preload='auto';video.src=source;video.load();
   stockTimer=window.setTimeout(()=>{if(token===request&&current===0&&stockActive&&video.style.opacity!=='1')tryStock(token)},12000);
   video.play().catch(()=>{/* The next source or offline scene is used on failure. */});
  }
  function go(index,scroll=false){
   const i=Math.max(0,Math.min(scenes.length-1,index));
   if(i===current){if(scroll)all[i]?.scrollIntoView({behavior:'smooth',block:'nearest'});return}
   current=i;changing=true;const token=++request;clearStockTimer();stockActive=false;
   const scene=scenes[i];
   heading.textContent=(i+1)+' · '+scene.title;sub.textContent=scene.detail;caption.textContent=scene.caption;
   visual.dataset.scene=String(i+1);fallback.hidden=true;video.pause();podScene?.pause();
   pixelCanvas.hidden=true;toggle.hidden=true;video.hidden=true;poster.hidden=false;
   if(i===0){
    stockAttempt=0;video.style.opacity='0';
    if(podScene)podScene.reset();
    showPixel();
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)tryStock(token);
   }else{
    video.hidden=false;video.style.opacity='0';video.src='./dolphin-scenes/'+scene.video;video.load();
    video.play().catch(()=>{if(current===i&&token===request)poster.hidden=false});
   }
   prev.disabled=i===0;next.disabled=i===scenes.length-1;
   all.forEach((p,n)=>{const active=n===i;p.classList.toggle(ACTIVE,active);p.setAttribute('aria-current',active?'true':'false')});
   if(scroll)all[i]?.scrollIntoView({behavior:'smooth',block:'nearest'});
   window.setTimeout(()=>{changing=false},300);
  }
  const onPlaying=()=>{
   if(disposed)return;
   if(current===0){
    if(!stockActive)return;
    clearStockTimer();podScene?.pause();pixelCanvas.hidden=true;toggle.hidden=true;
    caption.textContent='Underwater footage · Coordinated movement';
   }
   video.style.opacity='1';poster.hidden=true;fallback.hidden=true;
  };
  const onError=()=>{
   if(disposed)return;
   if(current===0){if(stockActive)tryStock(request);return}
   video.hidden=true;poster.hidden=false;fallback.hidden=false;
  };
  video.addEventListener('playing',onPlaying);video.addEventListener('error',onError);
  const handlers=all.map((p,i)=>{
   p.classList.add('dolphin-reading-paragraph');
   p.tabIndex=0;
   const click=e=>{if(e.detail>1||window.getSelection()?.toString())return;go(Math.min(i,scenes.length-1))};
   const key=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(Math.min(i,scenes.length-1))}};
   p.addEventListener('click',click);p.addEventListener('keydown',key);
   return()=>{p.removeEventListener('click',click);p.removeEventListener('keydown',key);p.classList.remove('dolphin-reading-paragraph',ACTIVE);p.removeAttribute('aria-current');p.removeAttribute('tabindex')};
  });
  prev.addEventListener('click',()=>go(current-1,true));
  next.addEventListener('click',()=>go(current+1,true));
  // Scroll only the reading overlay; synchronization does not depend on window scroll.
  let scheduled=false;
  const onReadingScroll=()=>{
   if(scheduled||changing)return;
   scheduled=true;
   requestAnimationFrame(()=>{
    scheduled=false;if(changing)return;
    const box=reading.getBoundingClientRect(),anchor=box.top+Math.min(box.height*.34,160);
    const distances=all.map(p=>{const r=p.getBoundingClientRect();return r.top<=anchor&&r.bottom>=anchor?0:Math.min(Math.abs(r.top-anchor),Math.abs(r.bottom-anchor))});
    const nearest=distances.indexOf(Math.min(...distances));
    if(nearest>=0)go(Math.min(nearest,scenes.length-1));
   });
  };
  reading.addEventListener('scroll',onReadingScroll,{passive:true});
  host._disposeDolphin=()=>{
   disposed=true;request++;clearStockTimer();stockActive=false;
   podScene?.pause();
   reading.removeEventListener('scroll',onReadingScroll);
   handlers.forEach(fn=>fn());
   video.removeEventListener('playing',onPlaying);video.removeEventListener('error',onError);
   video.pause();video.removeAttribute('src');video.load();
   host.replaceChildren();delete host.dataset.dolphinMounted;delete host._disposeDolphin;
  };
  go(0);
 }
 function dispose(host){if(!host)return;host._disposeDolphin?.();host.replaceChildren()}
 window.SmartcomDolphinAnimation={mount,dispose};
})();
