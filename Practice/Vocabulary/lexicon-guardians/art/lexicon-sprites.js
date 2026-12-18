/* Static sprite atlas renderer. Reads assets.json; does not own gameplay state.
 * All state passed into this API is read-only. Visual transitions use private maps.
 */
(function(){
"use strict";
const script=document.currentScript,root=new URL("./",script.src),fallback=window.LexiconArt;
let manifest={},images=new Map(),ready=false,quality="high",ART_MODE="assets";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2;
const clock=()=>performance.now()/1000;
const imageFor=src=>{let url=new URL(src,root).href;if(!images.has(url)){const im=new Image();im.src=url;images.set(url,im)}return images.get(url)};
const loading=fetch(new URL("assets.json?v=4",root)).then(r=>{if(!r.ok)throw Error("Asset manifest "+r.status);return r.json()}).then(m=>{manifest=m.assets||{};ART_MODE=m.ART_MODE||"assets";for(const v of Object.values(manifest))imageFor(v.src);ready=true;return m}).catch(e=>{console.warn("Lexicon assets unavailable; using local art",e);ART_MODE="procedural";return null});
function get(id){let s=manifest[id];if(ART_MODE!=="assets"||!s)return null;let im=imageFor(s.src);return im.complete&&im.naturalWidth?{s,im}:null}
function paint(c,a,x,y,scale=1){const {s,im}=a,[sx,sy,w,h]=s.frame,[ax,ay]=s.anchor;c.drawImage(im,sx,sy,w,h,x-ax*scale,y-ay*scale,w*scale,h*scale)}
function oval(c,x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);c.fillStyle=col;c.fill()}
function shadow(c,x,y,w,h){oval(c,x,y,w,h,"#182D4050");oval(c,x,y,w*.66,h*.72,"#182D402A")}
function glow(c,x,y,r,col,alpha=.8){if(quality==="low")return;c.save();c.globalAlpha=alpha;c.globalCompositeOperation="lighter";let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+"A0");g.addColorStop(1,col+"00");oval(c,x,y,r,r,g);c.restore()}
function text(c,s,x,y,col="#FFF0AA",size=12){c.save();c.font="900 "+size+"px Nunito,system-ui";c.textAlign="center";c.lineJoin="round";c.strokeStyle="#253044";c.lineWidth=3;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y);c.restore()}
const states=new Map(),enemies=new Map(),remnants=[],lastRealm={id:null};
function reset(realm){states.clear();enemies.clear();remnants.length=0;lastRealm.id=realm}
function effect(c,id,x,y,p,col){if(p>=1)return;fallback?.effect(c,id,x,y,p,col)}
function track(towers,current,realm,t,paused=false){
 if(lastRealm.id!==realm)reset(realm);
 const livePads=new Set(towers.map(q=>q.pad)),liveEnemies=new Set(current.map(q=>q.id));
 for(const [pad,v] of states)if(!livePads.has(pad)){if(!paused)remnants.push({kind:"sell",data:v.data,start:t});states.delete(pad)}
 for(const q of towers){let v=states.get(q.pad);if(!v||v.type!==q.type){v={type:q.type,level:q.level,start:t,upgrade:false,data:{...q}};states.set(q.pad,v)}else if(v.level!==q.level){v.level=q.level;v.start=t;v.upgrade=true}v.data={...q}}
 for(const [id,v] of enemies)if(!liveEnemies.has(id)){if(v.ref.hp<=0&&!v.ref.escaped&&!paused)remnants.push({kind:"death",data:v.data,realm,start:t});enemies.delete(id)}
 for(const e of current){let v=enemies.get(e.id);if(!v||v.ref!==e){v={x:e.x,facing:1,ref:e,start:t};enemies.set(e.id,v)}if(e.x<v.x-.01)v.facing=-1;else if(e.x>v.x+.01)v.facing=1;v.x=e.x;v.data={...e,facing:v.facing};}
 for(let i=remnants.length-1;i>=0;i--)if(t-remnants[i].start>.8)remnants.splice(i,1);
 if(remnants.length>36)remnants.splice(0,remnants.length-36);
}
function tower(c,q,x,y,t,options={}){
 const a=get("tower/"+q.type+"/"+q.level),col=fallback?.towers[q.type]?.accent||"#E6CC8A",state=states.get(q.pad),p=state?clamp((t-state.start)/.4,0,1):1,attack=clamp(q.glow||0,0,1),sell=options.sell||0;
 if(!a){fallback?.tower(c,q.type,x,y,q.level,{time:t,scale:.77,attack,aim:q.aim,faded:q.faded,build:state?.upgrade?1:p,sell});return}
 const k=.79,anim=state?.upgrade?1+.13*Math.sin(p*Math.PI):.45+.55*(1-Math.pow(1-p,3));
 shadow(c,x,y+3,31,9);c.save();c.translate(x,y);c.globalAlpha=(q.faded?.52:1)*(1-sell);c.scale(k*anim*(1-.15*sell),k*anim*(1-.3*sell));c.translate(0,attack*3);glow(c,0,-80,21+3*Math.sin(t*3),col,.28);paint(c,a,0,0);if(attack&&q.type!=="well"){let angle=q.aim||0,px=Math.cos(angle)*26,py=-91+Math.sin(angle)*10;glow(c,px,py,14+12*attack,col,.7);oval(c,px,py,3+attack*3,3+attack*3,"#FFF8D0")}c.restore();
 text(c,""+q.level,x+20,y-5,"#FFF0AA",12);if(q.faded)text(c,"MỜ",x,y-30,"#FFFFFF",11);if(p<1)effect(c,state?.upgrade?"upgrade":"build",x,y,p,col)
}
function enemy(c,e,realm,t,options={}){
 const a=get("enemy/"+realm+"/"+e.type),v=enemies.get(e.id),facing=options.facing||v?.facing||e.facing||1,p=options.death||0,scale=realm==="forest"?({shade:.67,worm:.66,bat:.67,spider:.65,golem:.76,boss:1.02}[e.type]||.68):e.type==="boss"?1.22:e.type==="golem"?.82:e.type==="bat"?.64:e.type==="shade"?.61:.72,col=fallback?.enemies[e.type]?.accent||"#DBDBFF";
 if(!a){fallback?.enemy(c,e.type,e.x,e.y,{time:t,scale:.67,facing,hit:e.hit,slow:e.slow,freeze:e.freeze,burn:e.burn,shield:!!e.word,hp:e.hp/e.maxHp,death:p});return}
 const walk=e.freeze||e.stun?0:Math.sin(t*(e.type==="bat"?10:9)+e.seed),bob=e.type==="bat"?-12+walk*4:walk*2.2;
 shadow(c,e.x,e.y+5,32*scale,9*scale);c.save();c.translate(e.x,e.y+bob-p*8);c.globalAlpha=1-p;c.scale(facing*scale*(1+walk*.045+p*.22),scale*(1-walk*.045-p*.3));paint(c,a,0,0);
 if(e.hit>0&&!p){c.save();c.globalAlpha=clamp(e.hit*.65,0,.7);c.filter="brightness(0) invert(1)";paint(c,a,0,0);c.restore()}
 if(e.freeze||e.slow){c.strokeStyle="#B5F5FF";c.lineWidth=2;c.beginPath();c.ellipse(0,-4,28,8,0,0,TAU);c.stroke();for(let j=-1;j<=1;j++){c.beginPath();c.moveTo(j*17,-7);c.lineTo(j*17+5,-19);c.lineTo(j*17+10,-7);c.closePath();c.fillStyle="#B6F4FF";c.fill()}}
 if(e.burn){for(let j=-1;j<=1;j++){let yy=-10+Math.sin(t*12+j)*4;c.beginPath();c.moveTo(j*14-5,0);c.lineTo(j*14,yy-10);c.lineTo(j*14+6,0);c.closePath();c.fillStyle="#FF9E49";c.fill()}}
 c.restore();
 if(p){effect(c,"death",e.x,e.y,p,col);return}
 if(e.word){c.save();c.strokeStyle="#F6C45B";c.lineWidth=2;c.setLineDash([4,3]);c.beginPath();c.ellipse(e.x,e.y-14,29,22,0,0,TAU);c.stroke();c.restore();text(c,"◆",e.x,e.y-38,"#F6C45B",13)}
 const hp=clamp(e.hp/e.maxHp,0,1);if(hp<1||e.boss){let w=e.type==="boss"?78:37,y=e.y-(realm==="forest"?({shade:65,worm:50,bat:76,spider:61,golem:103,boss:165}[e.type]||65):e.type==="boss"?128:e.type==="golem"?79:e.type==="bat"?65:55);c.fillStyle="#253044";c.beginPath();c.roundRect(e.x-w/2,y,w,6,3);c.fill();if(hp>0){c.fillStyle=hp>.55?"#7DDD85":hp>.25?"#F6C45B":"#F56B68";c.beginPath();c.roundRect(e.x-w/2+1,y+1,(w-2)*hp,4,2);c.fill()}}
}
function projectile(c,b,t){let a=get("projectile/"+b.type),angle=Math.atan2(b.target.y-b.y,b.target.x-b.x),col=fallback?.towers[b.type]?.accent||"#E8F8FF";if(!a){fallback?.projectile(c,b.type,b.x,b.y,angle,t);return}c.save();c.translate(b.x,b.y);c.rotate(angle);glow(c,0,0,15,col,.6);let g=c.createLinearGradient(-24,0,0,0);g.addColorStop(0,col+"00");g.addColorStop(1,col+"C0");c.fillStyle=g;c.beginPath();c.moveTo(-24,0);c.lineTo(0,-3);c.lineTo(0,3);c.closePath();c.fill();paint(c,a,0,0,.55);c.restore()}
function aftermath(c,t){for(const r of remnants){const p=clamp((t-r.start)/.7,0,1);if(r.kind==="death")enemy(c,r.data,r.realm,t,{death:p,facing:r.data.facing});else{tower(c,r.data,r.data.x,r.data.y-15,t,{sell:p});effect(c,"sell",r.data.x,r.data.y,p,"#F6C45B")}}}
function configure(o={}){if(o.quality)quality=o.quality;if(o.ART_MODE)ART_MODE=o.ART_MODE;fallback?.configure({quality});}
window.LexiconSprites=Object.freeze({loading,track,tower,enemy,projectile,aftermath,configure,reset,get ready(){return ready},get ART_MODE(){return ART_MODE}});
})();
