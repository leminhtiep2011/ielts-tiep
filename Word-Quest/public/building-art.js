(function(){
"use strict";
const WQBuildingArt={};
function color(c){return c||"#ffffff";}
function rect(c,x,y,w,h,fill,stroke,line=2){c.fillStyle=color(fill);c.fillRect(x,y,w,h);if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.strokeRect(x+line/2,y+line/2,w-line,h-line);}}
function line(c,x1,y1,x2,y2,stroke,width=2){c.strokeStyle=stroke;c.lineWidth=width;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
function polygon(c,pts,fill,stroke,lineWidth=2){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lineWidth;c.stroke();}}
function circle(c,x,y,r,fill,stroke,lineWidth=2){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lineWidth;c.stroke();}}
function rounded(c,x,y,w,h,r,fill,stroke,lineWidth=2){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lineWidth;c.stroke();}}
function drawRoof(c,e,b){
 const p=e.palette,parts=e.parts,x=b.x-2,y=b.y-parts.roofHeight,w=b.w+4,h=parts.roofHeight;
 const style=parts.roof;
 if(style.includes("flat")||style==="canopy"||style==="open-canopy"||style==="long-flat"){
  rect(c,x,y,w,h,p.roof,p.outline,2);rect(c,x+4,y+2,w-8,3,p.roofLight);
  if(style==="canopy"||style==="open-canopy"){line(c,x+5,y+h-2,x+w-5,y+h-2,p.accent,3);}
 }else if(style.includes("dome")||style==="ornate"||style==="curved"){
  c.beginPath();c.moveTo(x,y+h);c.quadraticCurveTo(x+w/2,y-5,x+w,y+h);c.closePath();c.fillStyle=p.roof;c.fill();c.strokeStyle=p.outline;c.lineWidth=2;c.stroke();
  line(c,x+8,y+h-2,x+w-8,y+h-2,p.roofLight,3);
 }else if(style.includes("sawtooth")){
  const steps=4,sw=w/steps;for(let i=0;i<steps;i++)polygon(c,[[x+i*sw,y+h],[x+(i+1)*sw,y+h],[x+(i+1)*sw,y+4],[x+i*sw+8,y]],i%2?p.roofLight:p.roof,p.outline,2);
 }else if(style==="greenhouse"||style==="glass"){
  polygon(c,[[x,y+h],[x+10,y+5],[x+w-10,y+5],[x+w,y+h]],p.roof,p.outline,2);
  for(let i=1;i<5;i++)line(c,x+i*w/5,y+h-1,x+10+i*(w-20)/5,y+5,p.trim,1);
 }else if(style==="turrets"||style==="stepped"){
  rect(c,x+8,y+6,w-16,h-6,p.roof,p.outline,2);
  polygon(c,[[x+8,y+7],[x+24,y-3],[x+40,y+7]],p.roofLight,p.outline,2);
  polygon(c,[[x+w-40,y+7],[x+w-24,y-3],[x+w-8,y+7]],p.roofLight,p.outline,2);
 }else if(style.includes("hip")||style==="mansard"||style==="red-hip"){
  polygon(c,[[x,y+h],[x+12,y+4],[x+w-12,y+4],[x+w,y+h]],p.roof,p.outline,2);
  line(c,x+12,y+7,x+w-12,y+7,p.roofLight,2);
 }else{
  polygon(c,[[x,y+h],[x+w/2,y-2],[x+w,y+h]],p.roof,p.outline,2);
  line(c,x+w/2,y+2,x+w/2,y+h-1,p.roofLight,2);
  if(style.includes("tile")){for(let yy=y+h-4;yy>y+4;yy-=4)line(c,x+8,yy,x+w-8,yy,p.roofLight,1);for(let xx=x+15;xx<x+w-8;xx+=12)line(c,xx,y+8,xx,y+h-2,p.roofLight,1);}
 }
 if(e.icon==="cross"&&e.design==="hospital"){rect(c,e.footprint.width/2-5,y-3,10,16,"#c64242",null);rect(c,e.footprint.width/2-8,y+1,16,8,"#fff8e8",null);}
}
function drawIcon(c,icon,x,y,stroke){
 c.save();c.translate(x,y);c.strokeStyle=stroke;c.fillStyle=stroke;c.lineWidth=1.7;c.lineCap="round";c.lineJoin="round";
 switch(icon){
 case "cross":case "hospital":rect(c,-1,-5,3,10,stroke,null);rect(c,-5,-1,10,3,stroke,null);break;
 case "book":case "school":c.beginPath();c.moveTo(-6,-4);c.quadraticCurveTo(-2,-6,0,-3);c.quadraticCurveTo(3,-6,6,-4);c.lineTo(6,5);c.quadraticCurveTo(2,2,0,5);c.quadraticCurveTo(-3,2,-6,5);c.closePath();c.stroke();line(c,0,-3,0,5,stroke,1);break;
 case "plane":polygon(c,[[-7,1],[-1,-1],[1,-6],[3,-6],[2,-1],[7,0],[7,2],[2,2],[1,5],[-1,5],[-2,2],[-7,3]],stroke,null);break;
 case "cart":line(c,-6,-5,-4,2,stroke,2);line(c,-4,2,5,2,stroke,2);line(c,-4,-3,6,-3,stroke,2);line(c,5,-3,4,1,stroke,2);circle(c,-2,5,1.5,stroke);circle(c,4,5,1.5,stroke);break;
 case "leaf":c.beginPath();c.moveTo(-6,4);c.quadraticCurveTo(-6,-6,6,-6);c.quadraticCurveTo(7,5,-6,4);c.stroke();line(c,-5,3,4,-4,stroke,1);break;
 case "mail":rect(c,-6,-4,12,9,"transparent",stroke,1.5);line(c,-6,-4,0,1,stroke,1.5);line(c,6,-4,0,1,stroke,1.5);break;
 case "flask":line(c,-2,-6,-2,-2,stroke,1.5);line(c,2,-6,2,-2,stroke,1.5);line(c,-2,-2,-6,5,stroke,1.5);line(c,2,-2,6,5,stroke,1.5);line(c,-6,5,6,5,stroke,1.5);line(c,-4,1,4,1,stroke,1.3);break;
 case "briefcase":rounded(c,-6,-3,12,8,1,"transparent",stroke,1.5);rounded(c,-3,-6,6,3,1,"transparent",stroke,1.5);line(c,-6,0,6,0,stroke,1);break;
 case "monitor":rect(c,-6,-5,12,8,"transparent",stroke,1.5);line(c,0,3,0,6,stroke,1.5);line(c,-3,6,3,6,stroke,1.5);break;
 case "wrench":line(c,-4,5,4,-3,stroke,2);circle(c,-5,6,2,"transparent",stroke,1.5);line(c,2,-5,6,-1,stroke,2);break;
 case "robot":rect(c,-5,-5,10,9,"transparent",stroke,1.5);circle(c,-2,-1,1,stroke);circle(c,2,-1,1,stroke);line(c,0,-5,0,-7,stroke,1.5);circle(c,0,-8,1,stroke);break;
 case "recycle":c.beginPath();c.moveTo(-5,3);c.lineTo(-2,-5);c.lineTo(1,-4);c.moveTo(1,-4);c.lineTo(4,-5);c.moveTo(4,-5);c.lineTo(6,2);c.lineTo(2,4);c.moveTo(2,4);c.lineTo(-5,3);c.stroke();break;
 case "tree":line(c,0,-4,0,6,stroke,2);polygon(c,[[-6,0],[0,-7],[6,0]],stroke,null);break;
 case "crown":polygon(c,[[-6,4],[-5,-3],[-2,0],[0,-5],[3,0],[6,-3],[6,4]],stroke,null);break;
 case "box":rect(c,-5,-5,10,10,"transparent",stroke,1.5);line(c,-5,-1,5,-1,stroke,1.2);line(c,0,-5,0,5,stroke,1.2);break;
 case "target":circle(c,0,0,6,"transparent",stroke,1.5);circle(c,0,0,3,"transparent",stroke,1.5);line(c,0,-7,0,7,stroke,1);break;
 case "heart":c.beginPath();c.moveTo(0,5);c.bezierCurveTo(-8,0,-6,-6,-2,-4);c.bezierCurveTo(0,-3,0,-1,0,-1);c.bezierCurveTo(3,-6,8,-4,6,1);c.closePath();c.stroke();break;
 case "shirt":polygon(c,[[-3,-5],[-6,-3],[-4,0],[-2,-1],[-2,5],[3,5],[3,-1],[5,0],[7,-3],[3,-5],[1,-3],[-1,-3]],stroke,null);break;
 case "bread":c.beginPath();c.moveTo(-6,4);c.lineTo(-6,-1);c.quadraticCurveTo(-4,-7,0,-4);c.quadraticCurveTo(4,-7,6,-1);c.lineTo(6,4);c.closePath();c.stroke();line(c,-2,-2,-1,1,stroke,1);line(c,2,-2,3,1,stroke,1);break;
 case "train":rect(c,-6,-4,12,8,"transparent",stroke,1.5);circle(c,-3,5,1.4,stroke);circle(c,3,5,1.4,stroke);line(c,-3,-2,3,-2,stroke,1);break;
 case "ticket":rect(c,-6,-4,12,8,"transparent",stroke,1.5);line(c,0,-4,0,4,stroke,1);break;
 case "anchor":line(c,0,-6,0,5,stroke,1.5);circle(c,0,-6,2,"transparent",stroke,1.5);line(c,-5,-1,5,-1,stroke,1.5);c.beginPath();c.arc(0,0,6,0,Math.PI);c.stroke();break;
 case "star":polygon(c,[[0,-6],[2,-2],[7,-2],[3,1],[5,6],[0,3],[-5,6],[-3,1],[-7,-2],[-2,-2]],stroke,null);break;
 case "cup":rounded(c,-5,-4,9,9,2,"transparent",stroke,1.5);c.beginPath();c.arc(5,0,3,-Math.PI/2,Math.PI/2);c.stroke();line(c,-3,-7,-2,-5,stroke,1);break;
 case "people":circle(c,-3,-3,2,"transparent",stroke,1.2);circle(c,4,-3,2,"transparent",stroke,1.2);c.beginPath();c.arc(-3,4,4,Math.PI,Math.PI*2);c.arc(4,4,4,Math.PI,Math.PI*2);c.stroke();break;
 default:circle(c,0,0,5,"transparent",stroke,1.5);line(c,-3,0,3,0,stroke,1);
 }
 c.restore();
}
function drawSignature(c,e,b){
 const p=e.palette,fp=e.footprint,mid=fp.width/2,y=fp.height;
 const roofTop=b.y-e.parts.roofHeight;
 const signature=e.parts.signature;
 if(signature.includes("awning-crates")||signature.includes("food-awning")||signature.includes("veg-crates")){
  const ax=b.x+4,ay=b.y+20,aw=b.w-8,ah=12;rect(c,ax,ay,aw,ah,p.accent,p.outline,2);
  const stripes=7;for(let i=0;i<stripes;i++)rect(c,ax+i*aw/stripes,ay,aw/stripes-1,ah,i%2?p.trim:p.accent,p.outline,1);
  for(let i=0;i<3;i++){rect(c,b.x+5+i*15,y-24,12,13,p.roofLight,p.outline,1);circle(c,b.x+11+i*15,y-28,4,["#d94e42","#e5b84e","#75a85d"][i]);}
 }else if(signature.includes("market-stalls")||signature.includes("produce-stalls")){
  for(let i=0;i<3;i++){const sx=b.x+5+i*35;rect(c,sx,b.y+34,30,27,p.wallShade,p.outline,1);rect(c,sx-2,b.y+29,34,6,[p.accent,p.roofLight,p.glass][i],p.outline,1);for(let k=0;k<3;k++)circle(c,sx+6+k*8,b.y+46,3,["#d94b3d","#e4b94d","#6aab5d"][k]);}
 }else if(signature.includes("carts-parking")){
  rect(c,b.x+7,b.y+10,b.w-14,b.h-12,p.glass,p.outline,1);for(let i=0;i<3;i++){line(c,b.x+13+i*20,b.y+13,b.x+13+i*20,b.y+43,p.trim,1);}
  for(let i=0;i<2;i++){const cx=b.x+16+i*14,cy=y-12;line(c,cx-5,cy-5,cx+4,cy-5,p.outline,1.5);line(c,cx-5,cy-5,cx-3,cy+1,p.outline,1.5);line(c,cx-3,cy+1,cx+4,cy+1,p.outline,1.5);circle(c,cx-2,cy+4,1.5,p.outline);circle(c,cx+3,cy+4,1.5,p.outline);}
  line(c,6,y-3,20,y-3,p.trim,2);line(c,fp.width-20,y-3,fp.width-6,y-3,p.trim,2);
 }else if(signature.includes("chimney-smoke")){
  const chimneyTop=Math.max(2,roofTop-8),chimneyBottom=Math.max(chimneyTop+8,roofTop+15);
  rect(c,b.x+b.w-21,chimneyTop,9,chimneyBottom-chimneyTop,p.roof,p.outline,2);
  circle(c,b.x+b.w-16,Math.max(2,chimneyTop-2),2.5,p.trim);
  // Two compact outdoor tables with umbrella canopies flank the entrance.
  line(c,b.x+8,y-8,b.x+26,y-8,p.outline,2);line(c,b.x+17,y-8,b.x+17,y-2,p.outline,1.5);
  polygon(c,[[b.x+7,y-10],[b.x+26,y-10],[b.x+21,y-16],[b.x+12,y-16]],p.accent,p.outline,1);
  line(c,b.x+b.w-27,y-8,b.x+b.w-7,y-8,p.outline,2);line(c,b.x+b.w-17,y-8,b.x+b.w-17,y-2,p.outline,1.5);
  polygon(c,[[b.x+b.w-28,y-10],[b.x+b.w-7,y-10],[b.x+b.w-12,y-16],[b.x+b.w-23,y-16]],p.roofLight,p.outline,1);
 }else if(signature.includes("hospital-cross-ambulance")){
  for(let row=0;row<3;row++){line(c,b.x+8,b.y+18+row*16,b.x+b.w-8,b.y+18+row*16,p.trim,1);}
  rect(c,b.x+5,y-18,30,13,"#f7f8f1",p.outline,1.5);rect(c,b.x+19,y-15,10,8,p.glass,p.outline,1);rect(c,b.x+8,y-15,7,7,p.accent,null);circle(c,b.x+10,y-3,3,p.outline);circle(c,b.x+29,y-3,3,p.outline);rect(c,b.x+10,y-16,3,7,"#d84c4c",null);rect(c,b.x+8,y-14,7,3,"#d84c4c",null);
 }else if(signature.includes("pharmacy")){
  rect(c,b.x+b.w-22,b.y+8,12,12,"#3d9f65",p.outline,1);rect(c,b.x+b.w-18,b.y+10,4,8,"#f4fff4",null);rect(c,b.x+b.w-20,b.y+12,8,4,"#f4fff4",null);
  circle(c,b.x+16,y-13,7,p.roofLight,p.outline,1.5);line(c,b.x+13,y-18,b.x+20,y-24,p.outline,2);line(c,b.x+10,y-8,b.x+22,y-8,p.trim,1);
 }else if(signature.includes("clocktower")){
  const tx=b.x+b.w/2-13;rect(c,tx,b.y-22,26,37,p.wallShade,p.outline,2);polygon(c,[[tx-3,b.y-22],[tx+13,b.y-36],[tx+29,b.y-22]],p.roof,p.outline,2);circle(c,mid,b.y-10,6,p.trim,p.outline,1);line(c,mid,b.y-10,mid,b.y-14,p.outline,1);line(c,mid,b.y-10,mid+3,b.y-8,p.outline,1);
  line(c,b.x+b.w-8,b.y-18,b.x+b.w-8,b.y+16,p.outline,2);polygon(c,[[b.x+b.w-7,b.y-17],[b.x+b.w+3,b.y-13],[b.x+b.w-7,b.y-8]],"#c94a44",p.outline,1);
  line(c,b.x+12,y-8,b.x+38,y-8,p.roofLight,3);line(c,b.x+19,y-14,b.x+19,y-2,p.roofLight,2);
 }else if(signature.includes("columns-steps-books")){
  for(const xx of [b.x+8,b.x+26,b.x+b.w-34,b.x+b.w-16]){rect(c,xx,b.y+15,7,b.h-17,p.trim,p.outline,1);rect(c,xx-2,b.y+12,11,4,p.wallShade,p.outline,1);}
  for(let i=0;i<2;i++){const stepX=i===0?b.x+7:b.x+b.w-26;rect(c,stepX,y-8,19,4,p.wallShade,p.outline,1);rect(c,stepX+2,y-4,15,3,p.trim,p.outline,1);}
  for(const wx of [b.x+38,b.x+b.w-48]){c.beginPath();c.moveTo(wx,b.y+28);c.lineTo(wx,b.y+17);c.arc(wx+6,b.y+17,6,Math.PI,0);c.lineTo(wx+12,b.y+28);c.closePath();c.fillStyle=p.glassShade;c.fill();c.strokeStyle=p.outline;c.lineWidth=1;c.stroke();}
 }else if(signature.includes("airport-tower")){
  rect(c,b.x+b.w-30,b.y-24,17,40,p.glassShade,p.outline,2);rect(c,b.x+b.w-34,b.y-29,25,8,p.roof,p.outline,2);rect(c,b.x+b.w-32,b.y-20,21,10,p.glass,p.outline,1);
  rect(c,b.x+4,y-34,b.w-10,8,"#56656c",p.outline,1);for(let i=0;i<5;i++)line(c,b.x+8+i*20,y-33,b.x+8+i*20,y-27,"#e8e5d5",1);
  polygon(c,[[b.x+35,y-36],[b.x+51,y-40],[b.x+61,y-36],[b.x+51,y-33]],"#f8f4e9",p.outline,1);line(c,b.x+49,y-39,b.x+49,y-45,p.outline,1.5);
  line(c,b.x+b.w-7,b.y+5,b.x+b.w-7,b.y+24,p.outline,1.5);line(c,b.x+b.w-7,b.y+5,b.x+b.w+1,b.y+10,"#d94b42",2);
 }else if(signature.includes("dock-crane")){
  rect(c,b.x+5,y-13,b.w-10,9,"#9b7449",p.outline,1);for(let i=0;i<6;i++)line(c,b.x+8+i*17,y-12,b.x+8+i*17,y-4,"#e4bd82",1);
  line(c,b.x+20,b.y+12,b.x+20,b.y+50,p.outline,3);line(c,b.x+20,b.y+12,b.x+54,b.y+12,p.outline,3);line(c,b.x+54,b.y+12,b.x+54,b.y+33,p.outline,2);line(c,b.x+20,b.y+12,b.x+9,b.y+30,p.accent,2);
  polygon(c,[[b.x+62,y-14],[b.x+83,y-14],[b.x+78,y-5],[b.x+67,y-5]],"#427b91",p.outline,1);line(c,b.x+72,y-14,b.x+72,y-23,p.trim,2);
  rect(c,b.x+b.w-18,b.y+8,10,31,p.trim,p.outline,1);polygon(c,[[b.x+b.w-20,b.y+8],[b.x+b.w-13,b.y-4],[b.x+b.w-6,b.y+8]],p.accent,p.outline,1);
 }else if(signature.includes("satellite-solar")){
  rect(c,b.x+7,b.y+9,30,14,p.glassShade,p.outline,1);for(let i=0;i<3;i++)line(c,b.x+12+i*9,b.y+10,b.x+12+i*9,b.y+22,p.glass,1);
  circle(c,b.x+b.w-21,b.y+15,9,p.trim,p.outline,1);line(c,b.x+b.w-21,b.y+15,b.x+b.w-5,b.y+3,p.outline,2);circle(c,b.x+b.w-5,b.y+3,3,p.accent);
  line(c,b.x+5,y-12,b.x+b.w-5,y-12,"#56f0dc",2);line(c,b.x+5,y-8,b.x+b.w-5,y-8,"#56f0dc",1);
 }else if(signature.includes("farm-windmill")){
  rect(c,b.x+7,b.y+24,25,b.h-25,"#9ab37b",p.outline,1);line(c,b.x+7,b.y+24,b.x+32,b.y+24,p.trim,2);
  line(c,b.x+b.w-18,b.y+9,b.x+b.w-18,b.y+43,p.outline,2);circle(c,b.x+b.w-18,b.y+9,3,p.trim);for(let a=0;a<4;a++){const ang=a*Math.PI/2;line(c,b.x+b.w-18,b.y+9,b.x+b.w-18+Math.cos(ang)*15,b.y+9+Math.sin(ang)*15,p.trim,2);}
  for(let i=0;i<3;i++){rect(c,b.x+42+i*12,y-14,9,12,["#d8bc63","#6e9f68","#5e9eae"][i],p.outline,1);}
 }else if(signature.includes("office")||signature.includes("canopy")){
  const floors=e.parts.floors;for(let i=0;i<floors;i++)line(c,b.x+5,b.y+10+i*11,b.x+b.w-5,b.y+10+i*11,p.trim,1);
  rect(c,mid-18,y-15,36,5,p.accent,p.outline,1);circle(c,mid,y-5,7,p.glass,p.outline,1);line(c,mid,y-11,mid,y+1,p.trim,1);
 }else if(signature.includes("mailbox")){
  rect(c,b.x+b.w-25,y-22,14,18,"#c74d43",p.outline,1.5);rect(c,b.x+b.w-22,y-17,8,3,p.trim,null);line(c,b.x+b.w-18,y-4,b.x+b.w-18,y,p.outline,2);
 }else if(signature.includes("flask")||signature.includes("lab-vents")){
  for(let i=0;i<3;i++){rect(c,b.x+8+i*25,b.y-8,14,9,p.glassShade,p.outline,1);line(c,b.x+10+i*25,b.y-5,b.x+20+i*25,b.y-5,p.glass,1);}
  circle(c,b.x+b.w-19,y-18,7,p.accent,p.outline,1);line(c,b.x+b.w-19,y-11,b.x+b.w-19,y-5,p.outline,1);
 }else if(signature.includes("robot-arm")){
  line(c,b.x+b.w-22,b.y+17,b.x+b.w-22,b.y+38,p.outline,3);line(c,b.x+b.w-22,b.y+18,b.x+b.w-10,b.y+7,p.accent,4);line(c,b.x+b.w-10,b.y+7,b.x+b.w-5,b.y+20,p.accent,4);circle(c,b.x+b.w-10,b.y+7,4,p.trim,p.outline,1);
 }else if(signature.includes("recycle")){
  for(let i=0;i<3;i++){rect(c,b.x+8+i*23,y-19,19,17,["#3b83a4","#56a65b","#d9b649"][i],p.outline,1);line(c,b.x+12+i*23,y-14,b.x+22+i*23,y-14,"#f8f7eb",1);}
 }else if(signature.includes("castle")){
  for(let i=0;i<4;i++)rect(c,b.x+7+i*28,b.y-7,12,17,p.roof,p.outline,1);line(c,b.x+7,b.y-7,b.x+b.w-7,b.y-7,p.trim,2);
 }else if(signature.includes("crate-stack")){
  for(let i=0;i<4;i++){const xx=b.x+7+(i%2)*22,yy=y-15-Math.floor(i/2)*14;rect(c,xx,yy,18,12,p.roofLight,p.outline,1);line(c,xx+2,yy+2,xx+16,yy+10,p.outline,1);}
 }else if(signature.includes("arena")){
  polygon(c,[[b.x+5,b.y+12],[b.x+b.w/2,b.y-5],[b.x+b.w-5,b.y+12]],p.accent,p.outline,2);line(c,b.x+6,y-8,b.x+b.w-6,y-8,p.trim,2);
 }else if(signature.includes("bread")){
  circle(c,b.x+b.w-20,y-18,8,p.roofLight,p.outline,1);line(c,b.x+b.w-26,y-19,b.x+b.w-14,y-19,p.trim,1);
  rect(c,b.x+6,b.y+16,17,18,p.glass,p.outline,1);line(c,b.x+8,b.y+21,b.x+21,b.y+21,p.trim,1);
 }else if(signature.includes("rail-clock")){
  circle(c,mid,b.y+7,9,p.trim,p.outline,1.5);line(c,mid,b.y+7,mid,b.y+1,p.outline,1.5);line(c,mid,b.y+7,mid+4,b.y+9,p.outline,1.5);
  line(c,b.x+6,y-6,b.x+b.w-6,y-6,p.accent,2);
 }else if(signature.includes("windmill")||signature.includes("plant")){
  for(let i=0;i<4;i++){circle(c,b.x+12+i*25,y-12,5,p.accent,p.outline,1);line(c,b.x+12+i*25,y-8,b.x+12+i*25,y,p.outline,1);}
 }else{
  // A distinct architectural crest and facade marker for secondary civic types.
  const marks=1+(e.parts.detailPattern%4);for(let i=0;i<marks;i++){circle(c,b.x+12+i*18,b.y+10,3+i%2,p.accent,p.outline,1);}
  line(c,b.x+5,y-7,b.x+b.w-5,y-7,p.trim,1);
 }
}
function draw(entry){
 const w=entry.footprint.width,h=entry.footprint.height;
 const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
 const c=canvas.getContext("2d");c.imageSmoothingEnabled=false;
 const p=entry.palette,parts=entry.parts;
 const b={x:parts.bodyX,y:parts.bodyY,w:parts.bodyWidth,h:parts.bodyHeight};
 // Consistent lower-left light, two-pixel outline and a short ground shadow.
 c.fillStyle="rgba(24,43,34,.25)";c.fillRect(7,h-7,w-14,5);
 rect(c,b.x,b.y,b.w,b.h,p.wall,p.outline,2);
 polygon(c,[[b.x,b.y],[b.x+8,b.y+5],[b.x+8,b.y+b.h-2],[b.x,b.y+b.h]],p.wallShade,null);
 rect(c,b.x+8,b.y+6,b.w-16,b.h-8,p.wall,null);
 // Unique silhouette extensions; all remain within this building's own sprite.
 const center=w/2;
 switch(parts.silhouette){
  case "clocktower":case "medical-tower":case "robotics-tower":case "quest-tower":
   rect(c,center-14,Math.max(2,b.y-25),28,34,p.wallShade,p.outline,2);break;
  case "stone":case "academy":case "castle":case "class-castle":
   for(let i=0;i<3;i++)rect(c,b.x+6+i*(b.w-20)/2,b.y-8,10,11,p.wallShade,p.outline,1);break;
  case "airport-terminal":case "rail-terminal":case "food-hall":
   rect(c,b.x+8,b.y-5,b.w-16,7,p.roofLight,p.outline,1);break;
  case "greenhouse":case "farmhouse":case "green-grocer":
   rect(c,b.x+5,b.y+6,b.w-10,b.h-8,p.glass,p.outline,1);break;
  case "glass-office":case "stepped-office":case "neon-glass":
   for(let i=0;i<3;i++)rect(c,b.x+10+i*(b.w-26)/3,b.y-10-i*3,14,12+i*3,p.glassShade,p.outline,1);break;
  case "harbour-pavilion":case "pavilion":case "community-pavilion":
   for(let i=0;i<3;i++)rect(c,b.x+10+i*(b.w-24)/2,b.y+6,6,b.h-8,p.trim,p.outline,1);break;
  case "market-stall":case "wooden-shop":case "ticket-kiosk":
   rect(c,b.x+5,b.y+10,b.w-10,b.h-12,p.wallShade,p.outline,1);break;
  case "warehouse":case "industrial-hall":case "workshop":
   rect(c,b.x+5,b.y+8,b.w-10,b.h-10,p.wallShade,p.outline,1);break;
  default:break;
 }
 drawRoof(c,entry,b);
 const floors=Math.max(1,Math.min(6,parts.floors));
 const doorTop=entry.door.y;
 const hh=parts.silhouette==="stone"?13:9;
 // Reserve a dedicated strip for the sign: window rows must end above the plate.
 const maxWindowY=Math.min(doorTop-hh-3,entry.sign.plate.y-hh-3);
 const firstWindowY=b.y+8;
 const rowSpan=Math.max(0,maxWindowY-firstWindowY);
 const rowCapacity=Math.max(1,Math.floor((rowSpan+hh+3)/(hh+3)));
 const rows=Math.min(floors,5,rowCapacity);
 for(let row=0;row<rows;row++){
  const yy=firstWindowY+(rows<=1?0:row*rowSpan/Math.max(1,rows-1));
  const cols=Math.max(2,Math.min(4,parts.windowColumns));
  for(let col=0;col<cols;col++){
   const rawX=b.x+9+col*((b.w-26)/(cols-1));
   const ww=parts.silhouette.includes("glass")?12:9;
   const xx=Math.abs(rawX+ww/2-(entry.door.x+entry.door.width/2))<ww/2+entry.door.width/2+2
    ?(rawX<b.x+b.w/2?Math.max(b.x+2,entry.door.x-ww-3):Math.min(b.x+b.w-ww-2,entry.door.x+entry.door.width+3))
    :rawX;
   rect(c,xx,yy,ww,hh,p.glassShade,p.outline,1);
   line(c,xx+2,yy+2,xx+ww-2,yy+2,p.glass,1);
   if(row%2===0)line(c,xx+ww/2,yy+1,xx+ww/2,yy+hh-1,p.trim,1);
  }
 }
 // Door stays centered on the lower facade, with the sign fixed above it.
 const d=entry.door;rect(c,d.x,d.y,d.width,d.height,p.door,p.outline,2);
 rect(c,d.x+2,d.y+3,d.width-4,Math.max(7,d.height-5),p.wallShade,null);
 rect(c,d.x+2,d.y+3,d.width-4,Math.max(7,d.height-5),p.door,p.outline,1);
 rect(c,d.x+d.width-4,d.y+d.height/2,2,2,p.trim,null);
 // Individual sills, lamps and facade trim prevent copy-paste walls.
 for(let i=0;i<2+(parts.detailPattern%3);i++){
  const xx=b.x+7+i*17;rect(c,xx,h-11,5,3,p.roofLight,p.outline,1);
 }
 circle(c,b.x+7,b.y+b.h-9,2.2,p.accent,p.outline,1);circle(c,b.x+b.w-7,b.y+b.h-9,2.2,p.accent,p.outline,1);
 drawSignature(c,entry,b);
 // A compact physical signboard baked into this exact sprite.
 const s=entry.sign,plate=s.plate;
 if(s.material==="wood"){
  rect(c,plate.x,plate.y,plate.width,plate.height,"#563b29","#211d18",1.5);
  rect(c,plate.x+2,plate.y+2,plate.width-4,plate.height-4,p.signPlate,"#b88a52",1);
 }else if(s.material==="neon"){
  rect(c,plate.x,plate.y,plate.width,plate.height,p.signPlate,p.accent,2);
  line(c,plate.x+3,plate.y+2,plate.x+plate.width-3,plate.y+2,p.accent,1);
 }else{
  rect(c,plate.x,plate.y,plate.width,plate.height,p.signPlate,"#d3d8cf",1.5);
  for(const [bx,by] of [[plate.x+3,plate.y+3],[plate.x+plate.width-3,plate.y+3],[plate.x+3,plate.y+plate.height-3],[plate.x+plate.width-3,plate.y+plate.height-3]])circle(c,bx,by,.8,"#d8ded4");
 }
 const iconWidth=s.icon?11:0;
 const areaX=plate.x+(s.icon?18:4),areaW=plate.width-(s.icon?22:8);
 if(s.icon)drawIcon(c,s.icon,plate.x+9,plate.y+plate.height/2,p.signText);
 c.font='700 '+s.fontSize+'px "Be Vietnam Pro", sans-serif';
 c.textBaseline="middle";c.textAlign="center";c.fillStyle=p.signText;
 const tx=areaX+areaW/2,ty=plate.y+plate.height/2;
 c.fillText(s.text,tx,ty,areaW);
 // A small district crest is part of the roof, not a floating name tag.
 circle(c,center,b.y-4,3,p.accent,p.outline,1);
 return canvas;
}
function perceptualHash(canvas){
 // 128-bit perceptual difference hash: 64 luminance comparisons plus 64 chroma comparisons.
 // Including chroma means distinct district palettes contribute alongside silhouette and roof geometry.
 const sample=document.createElement("canvas");sample.width=9;sample.height=8;
 const c=sample.getContext("2d",{willReadFrequently:true});c.imageSmoothingEnabled=true;c.drawImage(canvas,0,0,9,8);
 const data=c.getImageData(0,0,9,8).data,luminance=[],chroma=[];
 for(let y=0;y<8;y++)for(let x=0;x<9;x++){
  const i=(y*9+x)*4,alpha=data[i+3]/255;
  const r=data[i]*alpha+255*(1-alpha),g=data[i+1]*alpha+255*(1-alpha),b=data[i+2]*alpha+255*(1-alpha);
  const linear=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);};
  luminance.push(.2126*linear(r)+.7152*linear(g)+.0722*linear(b));
  chroma.push((r-g)*.5+(b-g)*.5);
 }
 let lightBits="",chromaBits="";
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){
  const i=y*9+x;
  lightBits+=luminance[i]>luminance[i+1]?"1":"0";
  chromaBits+=chroma[i]>chroma[i+1]?"1":"0";
 }
 return lightBits+chromaBits;
}
function hamming(a,b){let n=0;for(let i=0;i<Math.min(a.length,b.length);i++)if(a[i]!==b[i])n++;return n;}
function luminance(hex){
 const m=String(hex).match(/[0-9a-f]{2}/ig);if(!m||m.length<3)return 0;
 const v=m.slice(0,3).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4));
 return .2126*v[0]+.7152*v[1]+.0722*v[2];
}
function contrastRatio(fg,bg){const a=luminance(fg),b=luminance(bg);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);}
function audit(entry){
 const canvas=draw(entry),c=canvas.getContext("2d"),s=entry.sign,p=s.plate,d=entry.door;
 c.font='700 '+s.fontSize+'px "Be Vietnam Pro", sans-serif';
 const icon=s.icon?18:4,available=p.width-icon-4,measure=c.measureText(s.text);
 const textWidth=measure.width;
 const textLeft=s.icon?p.x+18:p.x+4,textRight=textLeft+textWidth;
 const textHeight=(measure.actualBoundingBoxAscent||s.fontSize*.8)+(measure.actualBoundingBoxDescent||s.fontSize*.2);
 const textTop=p.y+(p.height-textHeight)/2,textBottom=textTop+textHeight;
 const overlap=!(p.x+p.width<=d.x||p.x>=d.x+d.width||p.y+p.height<=d.y||p.y>=d.y+d.height);
 const windowHeight=entry.parts.silhouette==="stone"?13:9;
 const firstWindowY=entry.parts.bodyY+8;
 const maxWindowY=Math.min(d.y-windowHeight-3,p.y-windowHeight-3);
 const rowSpan=Math.max(0,maxWindowY-firstWindowY);
 const rowCapacity=Math.max(1,Math.floor((rowSpan+windowHeight+3)/(windowHeight+3)));
 const windowRows=Math.min(entry.parts.floors,5,rowCapacity);
 return {
  canvas,hash:perceptualHash(canvas),windowRows,
  sprite:{width:canvas.width,height:canvas.height},
  plate:{...p,within:p.x>=0&&p.y>=0&&p.x+p.width<=canvas.width&&p.y+p.height<=canvas.height,
   widthRatio:p.width/canvas.width,heightRatio:p.height/canvas.height},
  text:{value:s.text,characters:[...s.text].length,width:textWidth,height:textHeight,left:textLeft,right:textRight,top:textTop,bottom:textBottom,
   within:textLeft>=p.x&&textRight<=p.x+p.width&&textTop>=p.y&&textBottom<=p.y+p.height&&textWidth<=available},
  door:{...d},signCoversDoor:overlap,
  contrast:contrastRatio(entry.palette.signText,entry.palette.signPlate)
 };
}
WQBuildingArt.draw=draw;WQBuildingArt.audit=audit;WQBuildingArt.perceptualHash=perceptualHash;WQBuildingArt.hamming=hamming;WQBuildingArt.contrastRatio=contrastRatio;
window.WQBuildingArt=WQBuildingArt;
})();