/* Lexicon Guardians: standalone visual API. No game state, stats or learning logic.
 * Coordinates use logical pixels; cached artwork is generated at 2x.
 * Asset mode accepts a manifest with image URLs or sprite-sheet frame rectangles.
 */
(function(global){
"use strict";
const P={ink:"#243044",stone:"#71869D",stoneLight:"#C9DBE3",stoneDark:"#42556E",wood:"#AA7146",woodLight:"#EDB77C",woodDark:"#68432F",gold:"#F6C45B",goldLight:"#FFF0AA",goldDark:"#99622F",grass:"#77C66B",grassLight:"#B7E78D",grassDark:"#3E865C",road:"#D7AC76",roadLight:"#F8DCA8",roadDark:"#956746",water:"#3BA9CE",waterLight:"#A6F7E7",waterDark:"#225B91",paper:"#FFF1CD",purple:"#9A65DF",purpleDark:"#50356F"};
const towers={
 quill:{name:"Nỏ Lôi Điện",accent:"#37CFE6",light:"#D5FFFF",dark:"#21647C"},
 spell:{name:"Trụ Tinh Thể",accent:"#AA79F4",light:"#F3DAFF",dark:"#59408E"},
 echo:{name:"Pháo Thiên Lôi",accent:"#66A7F2",light:"#DAF3FF",dark:"#365988"},
 ice:{name:"Tháp Bão Tuyết",accent:"#72E4E9",light:"#F0FFFF",dark:"#347C9F"},
 fire:{name:"Pháo Dung Nham",accent:"#FA784A",light:"#FFF2A2",dark:"#873D42"},
 well:{name:"Lõi Năng Lượng",accent:"#F2C653",light:"#FFF9C7",dark:"#89602D"}
};
const enemies={
 shade:{name:"Tinh Linh Bóng Tối",accent:"#9565CE",light:"#E8BFFF",dark:"#49336D"},
 worm:{name:"Thú Hang",accent:"#81BC4C",light:"#DFF49A",dark:"#3E6A37"},
 bat:{name:"Dơi Săn Đêm",accent:"#7584D5",light:"#D3C7FF",dark:"#3D3D79"},
 spider:{name:"Nhện Khổng Lồ",accent:"#D76B82",light:"#FFC4A9",dark:"#743A58"},
 golem:{name:"Vệ Binh Đá",accent:"#8B9DAB",light:"#E0E7DA",dark:"#4D5A68"},
 boss:{name:"Chúa Tể Hắc Ám",accent:"#9E5BD4",light:"#F4C5FF",dark:"#48305C"}
};
let ART_MODE="procedural",quality="high",manifest={},cache=new Map(),images=new Map();
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function canvas(w,h){const a=document.createElement("canvas");a.width=w*2;a.height=h*2;return a;}
function path(c,pts,fill,stroke=P.ink,width=2.3){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function oval(c,x,y,rx,ry,fill,stroke=null,w=2.2){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function rect(c,x,y,w,h,r,fill,stroke=P.ink){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=2.2;c.stroke()}}
function line(c,pts,col,w=2){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function grad(c,x,y,xx,yy,a,b,d){const g=c.createLinearGradient(x,y,xx,yy);g.addColorStop(0,a);g.addColorStop(.5,b);g.addColorStop(1,d);return g}
function glow(c,x,y,r,col){c.save();c.globalCompositeOperation="lighter";let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+"C0");g.addColorStop(1,col+"00");oval(c,x,y,r,r,g);c.restore()}
function gem(c,x,y,s,a){path(c,[[x,y-s],[x+s*.63,y-s*.13],[x+s*.36,y+s*.64],[x-s*.36,y+s*.64],[x-s*.63,y-s*.13]],a.accent,a.dark);path(c,[[x,y-s],[x,y+s*.64],[x-s*.63,y-s*.13]],a.light,null);path(c,[[x,y-s],[x+s*.63,y-s*.13],[x,y+s*.64]],a.dark,null);line(c,[[x-2,y-s*.7],[x-7,y-s*.22]],"#FFFFFF",2)}
function book(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);rect(c,-10,-6,20,13,2,P.purple,P.purpleDark);rect(c,-7,-3,14,7,1,P.paper,null);line(c,[[-8,-5],[8,-5]],P.gold,2);c.restore()}
function stone(c,x,y,w,h){rect(c,x,y,w,h,4,grad(c,x,y,x+w,y+h,P.stoneLight,P.stone,P.stoneDark),P.stoneDark);line(c,[[x+4,y+4],[x+w-4,y+4]],"#EDF9F6",1.5)}
function shadow(c,x,y,w,h,alpha=.25){c.save();let g=c.createRadialGradient(x,y,0,x,y,w);g.addColorStop(0,"rgba(24,40,50,"+alpha+")");g.addColorStop(1,"rgba(24,40,50,0)");oval(c,x,y,w,h,g);c.restore()}
function rune(c,x,y,s,col){line(c,[[x-s,y],[x,y-s],[x+s,y],[x,y+s],[x-s,y]],col,1.8);line(c,[[x,y-s],[x,y+s]],col,1.3)}
function towerArt(c,id,lvl){const a=towers[id];c.save();c.translate(64,133);c.lineJoin="round";c.lineCap="round";
 const w=26+lvl*3;path(c,[[-w,0],[-w,-13],[-w+9,-21],[w-9,-21],[w,-13],[w,0],[w-8,7],[-w+8,7]],P.stoneDark,P.ink);path(c,[[-w,-13],[-w+9,-21],[w-9,-21],[w,-13],[w-8,-6],[-w+8,-6]],P.stoneLight,P.stoneDark);
 for(let i=-1;i<=1;i++)stone(c,i*15-7,-5,14,9);
 if(lvl>=2){for(const side of [-1,1]){stone(c,side*27-5,-37,10,26);gem(c,side*27,-39,8,a)}}
 if(id==="quill"){
  rect(c,-19,-55,38,36,5,grad(c,-19,-55,20,-20,P.woodLight,P.wood,P.woodDark),P.woodDark);
  for(let x=-12;x<=12;x+=12)line(c,[[x,-51],[x,-24]],P.woodDark,1.6);
  path(c,[[-27,-55],[-19,-63],[19,-63],[27,-55],[20,-47],[-20,-47]],a.dark,P.ink);
  path(c,[[-31,-66],[-37,-78],[-28,-89],[-16,-73],[0,-68],[16,-73],[28,-89],[37,-78],[31,-66],[0,-56]],a.accent,a.dark);
  line(c,[[-29,-81],[0,-59],[29,-81]],P.paper,1.8);
  rect(c,-6,-100,12,43,4,a.dark,P.ink);path(c,[[-10,-94],[0,-114],[10,-94],[0,-98]],a.light,a.dark);
  line(c,[[-2,-94],[-2,-65]],a.accent,3);if(lvl===3){for(const x of [-15,15])path(c,[[x-4,-70],[x,-100],[x+4,-70]],a.light,a.dark)}
 }else if(id==="spell"){
  path(c,[[-24,-20],[-19,-63],[-11,-69],[11,-69],[19,-63],[24,-20]],grad(c,-20,-60,24,-20,P.stoneLight,a.accent,a.dark),a.dark);
  rect(c,-9,-48,18,23,4,a.dark,P.ink);rune(c,0,-36,7,a.light);
  path(c,[[-30,-64],[-19,-83],[-9,-63],[9,-63],[19,-83],[30,-64],[22,-53],[-22,-53]],a.dark,P.ink);
  gem(c,0,-91,25+lvl*3,a);if(lvl===3){gem(c,-32,-76,12,a);gem(c,32,-76,12,a)}
 }else if(id==="echo"){
  rect(c,-24,-47,48,28,4,grad(c,-24,-47,24,-19,P.stoneLight,P.stone,P.stoneDark),a.dark);
  for(const x of [-18,18]){oval(c,x,-21,10,10,P.woodDark,P.ink);oval(c,x,-21,4,4,P.gold,P.goldDark)}
  path(c,[[-27,-46],[-21,-72],[15,-78],[42,-70],[42,-51],[15,-44]],grad(c,-27,-78,42,-44,a.light,a.accent,a.dark),a.dark);
  oval(c,40,-60,10,15,a.dark,P.ink);oval(c,41,-60,5,9,a.light,a.dark);
  rect(c,-13,-78,20,9,3,P.gold,P.goldDark);if(lvl===3){rect(c,-17,-92,46,12,3,a.accent,a.dark);oval(c,29,-86,5,6,a.light,a.dark)}
 }else if(id==="ice"){
  path(c,[[-24,-19],[-17,-73],[0,-92],[17,-73],[24,-19]],grad(c,-22,-85,24,-19,a.light,a.accent,a.dark),a.dark);
  path(c,[[-18,-69],[0,-91],[18,-69],[0,-56]],P.paper,a.dark);rune(c,0,-43,9,a.light);
  for(const x of [-23,23])gem(c,x,-49,18,a);
  path(c,[[0,-116],[15,-90],[9,-77],[-9,-77],[-15,-90]],a.light,a.dark);
  for(let j=0;j<6;j++){let q=j*TAU/6;line(c,[[0,-89],[Math.cos(q)*13,-89+Math.sin(q)*13]],a.dark,1.7)}
  if(lvl===3){gem(c,-33,-82,13,a);gem(c,33,-82,13,a)}
 }else if(id==="fire"){
  path(c,[[-28,-19],[-23,-57],[-15,-64],[15,-64],[23,-57],[28,-19]],grad(c,-28,-64,28,-19,"#D78973","#985449","#643D4A"),a.dark);
  rect(c,-13,-43,26,22,4,a.dark,P.ink);path(c,[[-8,-26],[-10,-36],[-3,-40],[0,-32],[7,-44],[10,-26]],a.light,null);
  path(c,[[-30,-60],[-26,-79],[-11,-85],[30,-78],[40,-66],[30,-53],[-14,-51]],grad(c,-30,-85,40,-53,a.light,a.accent,a.dark),a.dark);
  oval(c,36,-66,9,13,a.dark,P.ink);oval(c,37,-66,5,8,a.light);
  for(const x of [-16,8]){rect(c,x-4,-94,9,19,2,P.stoneDark,P.ink);rect(c,x-5,-97,11,5,1,P.gold,P.goldDark)}
  if(lvl===3){path(c,[[-8,-95],[-10,-111],[0,-104],[7,-124],[16,-105],[12,-95]],a.accent,a.dark);path(c,[[0,-98],[7,-115],[9,-98]],a.light,null)}
 }else{
  path(c,[[-28,-20],[-25,-45],[25,-45],[28,-20]],grad(c,-28,-45,28,-20,P.goldLight,P.gold,P.goldDark),P.goldDark);
  oval(c,0,-46,26,10,a.dark,P.goldDark);oval(c,0,-46,18,6,a.accent);
  for(const x of [-26,26]){stone(c,x-5,-78,10,32);gem(c,x,-82,9,a)}
  path(c,[[-29,-79],[-21,-100],[-9,-104],[9,-104],[21,-100],[29,-79],[19,-83],[13,-92],[-13,-92],[-19,-83]],P.gold,P.goldDark);
  gem(c,0,-73,20+lvl*3,a);if(lvl===3){gem(c,0,-112,10,a);book(c,-23,-14,.8);book(c,22,-14,.8)}
 }
 if(lvl>=2){book(c,-20,-14,.7);if(id!=="well"){path(c,[[24,-48],[24,-20],[36,-25],[24,-31]],a.accent,a.dark)}}
 if(lvl===3){for(const x of [-29,29]){rect(c,x-4,-14,8,13,2,P.gold,P.goldDark)}}
 c.restore();
}
function enemyArt(c,id,frame){let a=enemies[id],f=frame*TAU/8;c.save();c.translate(64,100);c.lineJoin="round";c.lineCap="round";
 const eyes=(x,y,scale=1)=>{for(const side of [-1,1]){oval(c,x+side*7*scale,y,5*scale,6*scale,P.paper,a.dark,1.5);oval(c,x+side*7*scale+2*scale,y+1*scale,2.3*scale,3.3*scale,a.dark)}};
 if(id==="shade"){
  c.beginPath();c.moveTo(-28,-6);c.quadraticCurveTo(-37,-38,-20,-51);c.quadraticCurveTo(0,-75,24,-48);c.quadraticCurveTo(41,-25,25,-3);c.quadraticCurveTo(9,4,15,12);c.quadraticCurveTo(-4,7,-5,-1);c.quadraticCurveTo(-14,8,-28,-6);c.closePath();c.fillStyle=grad(c,-28,-60,28,5,a.light,a.accent,a.dark);c.fill();c.strokeStyle=a.dark;c.lineWidth=2.6;c.stroke();oval(c,0,-35,18,17,a.dark);eyes(0,-35);path(c,[[-25,-24],[-37,-18],[-32,-9],[-17,-15]],a.accent,a.dark);path(c,[[25,-24],[37,-18],[32,-9],[17,-15]],a.accent,a.dark);rune(c,0,-56,6,a.light)
 }else if(id==="worm"){
  for(let i=0;i<4;i++){let x=-27+i*15,y=-10+Math.sin(f+i)*3;oval(c,x,y+8,6,5,a.dark);oval(c,x,y,14,13,grad(c,x-10,y-12,x+11,y+12,a.light,a.accent,a.dark),a.dark);path(c,[[x-10,y-8],[x-6,y-19],[x+8,y-13],[x+10,y-6]],P.gold,P.goldDark)}
  oval(c,28,-18,17,19,a.accent,a.dark);path(c,[[16,-28],[12,-43],[23,-38],[27,-27]],a.light,a.dark);path(c,[[29,-30],[36,-45],[40,-39],[37,-26]],a.light,a.dark);eyes(30,-19,.8);line(c,[[26,-7],[35,-8]],a.dark,2)
 }else if(id==="bat"){
  let flap=Math.sin(f)*13;for(const side of [-1,1])path(c,[[side*9,-29],[side*24,-49-flap],[side*54,-40-flap],[side*40,-6],[side*30,-15],[side*22,0],[side*14,-13]],grad(c,0,-50,side*45,0,a.light,a.accent,a.dark),a.dark);
  oval(c,0,-23,18,23,a.accent,a.dark);path(c,[[-16,-35],[-17,-57],[-4,-41],[4,-41],[17,-57],[16,-35]],a.accent,a.dark);eyes(0,-25);path(c,[[-7,-15],[-4,-7],[-1,-15],[3,-15],[6,-7],[9,-15]],P.paper,a.dark,1.2)
 }else if(id==="spider"){
  for(const side of [-1,1])for(let j=0;j<4;j++){let y=-30+j*8,swing=Math.sin(f+j*1.4)*5;line(c,[[side*13,y],[side*(27+j*2),y-11],[side*(39+j),y+12+swing]],a.dark,7);line(c,[[side*14,y],[side*(27+j*2),y-11]],a.accent,3)}
  oval(c,0,-25,26,23,grad(c,-20,-49,25,-5,a.light,a.accent,a.dark),a.dark);path(c,[[-20,-34],[0,-49],[20,-34],[10,-22],[-10,-22]],a.dark);rune(c,0,-34,8,a.light);oval(c,0,-8,17,14,a.accent,a.dark);eyes(0,-9,.8);for(let s of [-1,1])path(c,[[s*9,-2],[s*15,8],[s*4,3]],P.paper,a.dark,1.5)
 }else if(id==="golem"){
  let stride=Math.sin(f)*4;for(const s of [-1,1]){stone(c,s*14-11,-18+stride*s,22,23);stone(c,s*32-12,-49-stride*s,24,37);stone(c,s*35-12,-21-stride*s,24,17)}
  path(c,[[-28,-50],[-20,-65],[17,-65],[29,-48],[23,-17],[-21,-17]],grad(c,-25,-63,27,-18,a.light,a.accent,a.dark),a.dark);stone(c,-17,-75,34,24);eyes(0,-64,.9);gem(c,0,-38,12,{accent:"#54DFC1",light:"#D7FFF0",dark:"#286C70"});line(c,[[-20,-50],[-12,-39],[-18,-29]],a.dark,2);line(c,[[18,-48],[11,-41],[20,-32]],a.dark,2)
 }else{
  for(const s of [-1,1]){let flap=Math.sin(f)*6;path(c,[[s*13,-47],[s*31,-77-flap],[s*56,-71-flap],[s*48,-36],[s*38,-43],[s*30,-15],[s*18,-26]],grad(c,0,-77,s*56,-20,a.light,a.accent,a.dark),a.dark);line(c,[[s*28,-68-flap],[s*31,-35],[s*47,-63-flap]],a.dark,2)}
  path(c,[[-15,-8],[-38,3],[-49,-9],[-38,-23],[-32,-13],[-15,-20]],a.accent,a.dark);
  oval(c,0,-24,27,27,grad(c,-24,-52,25,1,a.light,a.accent,a.dark),a.dark);path(c,[[-13,-45],[13,-45],[17,-11],[0,0],[-17,-11]],P.gold,P.goldDark);
  for(const s of [-1,1]){oval(c,s*20,-3,13,8,a.dark);path(c,[[s*8,-65],[s*18,-91],[s*25,-85],[s*23,-57]],P.gold,P.goldDark)}
  path(c,[[-23,-61],[-15,-78],[15,-78],[23,-61],[18,-43],[-18,-43]],a.accent,a.dark);eyes(0,-61,1.15);rect(c,-15,-49,30,13,4,a.dark,a.dark);for(let x=-9;x<=9;x+=9)path(c,[[x-3,-47],[x+3,-47],[x,-40]],P.paper,null);gem(c,0,-76,8,{accent:"#F6C45B",light:"#FFF0AA",dark:"#99622F"})
 }c.restore();
}
function sprite(kind,id,level=1,frame=0){
 let key=[kind,id,level,frame].join("/");if(cache.has(key))return cache.get(key);
 const a=canvas(128,kind==="tower"?148:116),c=a.getContext("2d");c.scale(2,2);
 if(kind==="tower")towerArt(c,id,level);else enemyArt(c,id,frame);cache.set(key,a);return a;
}
function asset(c,key,x,y,w,h){if(ART_MODE!=="assets")return false;const spec=manifest[key];if(!spec)return false;const item=typeof spec==="string"?{src:spec}:spec;let im=images.get(item.src);if(!im){im=new Image();im.src=item.src;images.set(item.src,im)}if(!im.complete||!im.naturalWidth)return false;if(item.frame)c.drawImage(im,...item.frame,x,y,w,h);else c.drawImage(im,x,y,w,h);return true}
function tower(c,id,x,y,lvl=1,o={}){if(!towers[id])return;lvl=clamp(Math.round(lvl),1,3);const a=towers[id],t=o.time||0,scale=o.scale||1,attack=clamp(o.attack||0,0,1),build=o.build===undefined?1:clamp(o.build,0,1),sell=clamp(o.sell||0,0,1);
 c.save();c.translate(x,y);c.scale(scale,scale);shadow(c,0,5,43,13);c.globalAlpha=(o.faded?.48:1)*(1-sell);c.scale(1-.12*(1-build),Math.max(.05,build)*(1-.25*sell));c.translate(0,attack*3);
 if(quality==="high")glow(c,0,-81,23+5*Math.sin(t*3),a.accent);
 if(!asset(c,"tower/"+id+"/"+lvl,-64,-133,128,148))c.drawImage(sprite("tower",id,lvl),-64,-133,128,148);
 if(attack&&id!=="well"){let ang=o.aim||0,xx=Math.cos(ang)*29,yy=-67+Math.sin(ang)*15;glow(c,xx,yy,12+attack*14,a.accent);oval(c,xx,yy,3+attack*4,3+attack*4,a.light)}
 if(quality==="high"&&lvl>=2){let k=t*2;for(let i=0;i<lvl;i++)rune(c,Math.cos(k+i*TAU/lvl)*32,-81+Math.sin(k+i*TAU/lvl)*14,3,a.light)}
 rect(c,17,-17,22,19,7,P.gold,P.goldDark);c.fillStyle=P.ink;c.font="900 12px system-ui";c.textAlign="center";c.fillText(String(lvl),28,-4);
 if(o.faded){rect(c,-26,-36,52,17,5,"#57566D",P.ink);c.fillStyle="#FFF";c.font="bold 10px system-ui";c.fillText("MỜ",0,-24)}c.restore()
}
function enemy(c,id,x,y,o={}){if(!enemies[id])return;const a=enemies[id],t=o.time||0,death=clamp(o.death||0,0,1),size=(o.scale||1)*(id==="boss"?1.9:id==="golem"?1.05:id==="shade"?.75:id==="bat"?.82:.9),frame=Math.floor(t*(id==="bat"?12:9))%8,frameIndex=o.freeze?0:Math.max(0,frame),bob=o.freeze?0:Math.sin(t*8)*2.4;
 c.save();c.translate(x,y);shadow(c,0,8,36*size,11*size,.27);c.scale(size,size);c.translate(0,bob-5*death);c.globalAlpha=1-death;c.scale(o.facing===-1?-1:1,1);c.scale(1+.035*Math.sin(t*8)+death*.4,1-.035*Math.sin(t*8)-death*.45);
 let s=sprite("enemy",id,1,frameIndex);if(!asset(c,"enemy/"+id+"/"+frameIndex,-64,-100,128,116))c.drawImage(s,-64,-100,128,116);
 if(o.hit){c.save();c.globalAlpha=.55*o.hit;c.filter="brightness(0) invert(1)";c.drawImage(s,-64,-100,128,116);c.restore()}
 if(o.freeze||o.slow){for(let i=-1;i<=1;i++)gem(c,i*17,-4-Math.abs(i)*6,7,{accent:"#9DEFFF",light:"#F0FFFF",dark:"#498DB7"})}
 if(o.burn){for(let i=-1;i<=1;i++)path(c,[[i*12-5,-11],[i*12-7,-23],[i*12,-34+Math.sin(t*11+i)*5],[i*12+7,-22],[i*12+5,-11]],"#FF9954","#A24545",1.4)}
 if(o.shield){rune(c,0,-20,24,"#FFF0AA")}
 c.restore();if(death){effect(c,"death",x,y,death,a.accent);return}
 const hp=o.hp===undefined?1:clamp(o.hp,0,1);if(hp<1||id==="boss"||o.shield){c.save();let w=id==="boss"?100:42,yy=y-(id==="boss"?166:82*size);rect(c,x-w/2,yy,w,7,3,"#283345",P.ink);if(hp>0)rect(c,x-w/2+1,yy+1,(w-2)*hp,5,2,hp>.55?"#78E589":hp>.25?"#F6C45B":"#F35C6A",null);c.restore()}
}
function projectile(c,id,x,y,angle=0,t=0){if(id==="well"||!towers[id])return;let a=towers[id];c.save();c.translate(x,y);c.rotate(angle);if(quality==="high")glow(c,0,0,18,a.accent);let tail=c.createLinearGradient(-30,0,6,0);tail.addColorStop(0,a.accent+"00");tail.addColorStop(1,a.accent);path(c,[[-32,0],[-7,-5],[3,0],[-7,5]],tail,null);
 if(id==="quill"){line(c,[[-12,0],[5,0]],a.light,3);path(c,[[12,0],[2,-5],[4,0],[2,5]],a.light,a.dark,1)}
 else if(id==="ice"){path(c,[[11,0],[0,-6],[-9,0],[0,6]],a.light,a.dark,1.5)}
 else if(id==="echo"){oval(c,0,0,8,8,a.dark,P.ink);oval(c,2,-2,4,4,a.light);c.strokeStyle=a.accent;c.lineWidth=2;c.beginPath();c.arc(-5,0,11,-1.3,1.3);c.stroke()}
 else if(id==="fire"){path(c,[[-14,0],[-5,-9],[5,-5],[10,0],[4,7],[-6,6]],a.accent,a.dark,1.5);oval(c,2,0,5,5,a.light)}
 else gem(c,0,0,8,a);c.restore()
}
function effect(c,id,x,y,p,col="#F6C45B"){p=clamp(p,0,1);if(p>=1)return;c.save();c.globalAlpha=1-p;const n=quality==="low"?6:14,r=(id==="boss"?65:37)*p;
 if(["impact","critical","boss","build","upgrade","sell","unlock"].includes(id)){c.strokeStyle=col;c.lineWidth=3*(1-p)+1;c.beginPath();c.ellipse(x,y,r+3,(r+3)*.62,0,0,TAU);c.stroke()}
 for(let i=0;i<n;i++){const a=i*TAU/n,rr=r*(.65+(i%3)*.17),xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr-p*10;oval(c,xx,yy,2.8*(1-p)+.7,2.8*(1-p)+.7,col)}
 if(id==="death"||id==="sell"){for(let i=0;i<4;i++)oval(c,x+(i-1.5)*9*p,y-8*p,9*p,5*p,col+"99")}
 if(id==="critical"||id==="death"){c.textAlign="center";c.font="900 14px system-ui";c.strokeStyle=P.ink;c.lineWidth=3;let label=id==="critical"?"CRITICAL!":"+ INK";c.strokeText(label,x,y-20-p*27);c.fillStyle=P.goldLight;c.fillText(label,x,y-20-p*27)}
 c.restore()
}
function pad(c,x,y,o={}){c.save();c.translate(x,y);shadow(c,0,8,35,11);path(c,[[-28,-5],[-16,-16],[16,-16],[28,-5],[28,7],[16,17],[-16,17],[-28,7]],P.stoneDark,P.ink);path(c,[[-28,-5],[-16,-16],[16,-16],[28,-5],[16,5],[-16,5]],P.stoneLight,P.stoneDark);oval(c,0,-5,16,7,o.hover?"#C2FFF2":"#84A9AF");rune(c,0,-5,7,o.hover?"#FFFFFF":"#406A7B");if(o.hover){c.strokeStyle="#B5FFF0";c.lineWidth=2;c.beginPath();c.ellipse(0,0,32,17,0,0,TAU);c.stroke()}c.restore()}
function tree(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);shadow(c,0,6,24,8);rect(c,-5,-30,10,32,3,P.wood,P.woodDark);for(const [xx,yy,r] of [[-12,-38,16],[12,-38,16],[0,-55,19]]){oval(c,xx,yy,r,r*.9,grad(c,xx-r,yy-r,xx+r,yy+r,P.grassLight,P.grass,P.grassDark),P.grassDark);oval(c,xx-5,yy-6,5,3,"#D7F1A0")}c.restore()}
function terrain(c,id,w,h,t=0){let key="terrain/"+id+"/"+w+"/"+h+"/"+quality;let a=cache.get(key);
 if(!a){a=canvas(w,h);let g=a.getContext("2d");g.scale(2,2);let theme=id==="volcano"?["#B46C56","#6E4952","#DE9C75","#6A394A"]:id==="glacier"?["#E1F9FF","#87BBD6","#D0E6F1","#719DB9"]:["#B4E28C","#69B77D",P.roadLight,P.roadDark];g.fillStyle=grad(g,0,0,w,h,theme[0],theme[0],theme[1]);g.fillRect(0,0,w,h);
 let seed=37;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 let route=[[0,h*.63],[w*.30,h*.63],[w*.30,h*.30],[w*.68,h*.30],[w*.68,h*.69],[w,h*.69]];
 const near=(x,y)=>route.slice(1).some((b,i)=>{let a=route[i],dx=b[0]-a[0],dy=b[1]-a[1],u=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(x-a[0]-u*dx,y-a[1]-u*dy)<39});
 for(let i=0;i<(quality==="low"?60:160);i++){let x=rand()*w,y=rand()*h;if(!near(x,y)){oval(g,x,y,3+rand()*6,1+rand()*2,theme[1]+"80");if(id==="forest"&&i%4===0)line(g,[[x-3,y],[x,y-5],[x+1,y],[x+5,y-4]],P.grassDark,1.3)}}
 g.lineJoin="round";g.lineCap="round";line(g,route,theme[3],49);line(g,route,theme[2],41);line(g,route,id==="forest"?"#E4BC85":theme[2],32);
 for(let i=0;i<55;i++){let x=rand()*w,y=rand()*h;if(near(x,y)&&rand()>.7)oval(g,x,y,2,1,theme[3]+"55")}
 // Keep decorative objects away from the sample route and the central pad.
 for(const [x,y,s] of [[w*.1,h*.27,.75],[w*.87,h*.34,.8],[w*.47,h*.89,.55]]){if(near(x,y))continue;if(id==="forest")tree(g,x,y,s);else if(id==="glacier"){gem(g,x,y-8,23*s,{accent:"#80D9F5",light:"#F0FFFF",dark:"#4F9BC5"})}else{path(g,[[x-22,y],[x-9,y-34],[x+7,y-21],[x+19,y]],"#78535C","#4B3444");line(g,[[x-9,y-34],[x+1,y-15],[x+7,y-21]],"#FFA06C",3)}}
 pad(g,w*.48,h*.60);let vg=g.createRadialGradient(w/2,h/2,h*.25,w/2,h/2,w*.65);vg.addColorStop(0,"#00000000");vg.addColorStop(1,"#26324A36");g.fillStyle=vg;g.fillRect(0,0,w,h);cache.set(key,a)}
 c.drawImage(a,0,0,w,h);if(quality==="high"){c.save();for(let i=0;i<5;i++){let x=(i*97+t*8)%w,y=h*.12+Math.sin(t+i)*8;oval(c,x,y,1.6,1.6,id==="volcano"?"#FFDF85":"#FFF9D0")}c.restore()}
}
function configure(o={}){if(o.ART_MODE==="assets"||o.ART_MODE==="procedural")ART_MODE=o.ART_MODE;if(o.manifest)manifest=o.manifest;if(o.quality&&o.quality!==quality){quality=o.quality;for(const k of cache.keys())if(k.startsWith("terrain/"))cache.delete(k)}}
global.LexiconArt=Object.freeze({configure,tower,enemy,projectile,effect,pad,terrain,palette:P,towers,enemies,get ART_MODE(){return ART_MODE},get cacheSize(){return cache.size}});
})(window);
