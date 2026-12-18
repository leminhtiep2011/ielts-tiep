import fs from 'node:fs/promises';
import path from 'node:path';
import {chromium} from 'playwright';

const base=(process.env.WQ_BASE_URL||'http://127.0.0.1:4173/').replace(/\/?$/,'/');
const out=path.join(process.cwd(),'docs','screenshots');
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true});
const errors=[];
try{
 const page=await browser.newPage({viewport:{width:1366,height:768},deviceScaleFactor:1});
 page.on('pageerror',e=>errors.push('catalog page error: '+e.message));
 await page.goto(base+'building-catalog.html?dev=1',{waitUntil:'domcontentloaded',timeout:30000});
 await page.waitForFunction(()=>document.documentElement.dataset.catalogReady==='true',{timeout:30000});
 await page.screenshot({path:path.join(out,'building-catalog-1366x768.png')});
 const result=await page.evaluate(()=>{
  const catalog=window.WQBuildingCatalog,art=window.WQBuildingArt;
  const entries=catalog.entries, audits=entries.map(entry=>({entry,audit:art.audit(entry)}));
  let minDistance=128,minPair=null;
  for(let i=0;i<audits.length;i++)for(let j=i+1;j<audits.length;j++){
   const d=art.hamming(audits[i].audit.hash,audits[j].audit.hash);
   if(d<minDistance){minDistance=d;minPair=[audits[i].entry.name,audits[j].entry.name];}
  }
  const zooms={desktop:Math.max(1.35,Math.min(3.2,1366/(32*20))),phone:Math.max(1.35,Math.min(3.2,812/(32*14))),narrowPhone:Math.max(1.35,Math.min(3.2,667/(32*14)))};
  const findings=audits.map(({entry,audit})=>{
   const plate=audit.plate,text=audit.text;
   return {
    name:entry.name,design:entry.design,type:entry.type,key:entry.spriteKey,
    widthRatio:plate.widthRatio,heightRatio:plate.heightRatio,
    plateWithin:plate.within,textWithin:text.within,
    textChars:[...entry.sign.text].length,
    textHeight:text.height,windowRows:audit.windowRows,textWidth:text.width,
    screenTextHeight:{desktop:text.height*zooms.desktop,phone:text.height*zooms.phone,narrowPhone:text.height*zooms.narrowPhone},
    contrast:audit.contrast,signCoversDoor:audit.signCoversDoor,
    door:entry.door,plate
   };
  });
  return {
   count:entries.length,uniqueTypes:new Set(entries.map(e=>e.type)).size,
   mappingMismatches:entries.filter(e=>{const runtime=catalog.catalog.buildings[e.district+'::'+e.name];return !runtime||runtime.type!==e.type||runtime.footprint.width!==e.footprint.width||runtime.footprint.height!==e.footprint.height||runtime.sign.plate.width!==e.sign.plate.width||runtime.sign.plate.height!==e.sign.plate.height||runtime.door.y!==e.door.y;}).map(e=>e.name),
   uniqueKeys:new Set(entries.map(e=>e.spriteKey)).size,
   minDistance,minPair,threshold:catalog.catalog.perceptualHashMinDistance,
   zooms,findings,textIssues:findings.filter(x=>!x.textWithin).map(x=>({name:x.name,textWidth:x.textWidth,textHeight:x.textHeight,screenTextHeight:x.screenTextHeight,textChars:x.textChars,hasIcon:entries.find(e=>e.name===x.name)?.sign.icon}))
  };
 });
 await page.setViewportSize({width:812,height:375});
 await page.screenshot({path:path.join(out,'building-catalog-812x375.png')});
 const keys=result.findings.map(x=>x.key);
 if(result.count!==40)errors.push('expected 40 building entries, got '+result.count);
 if(result.uniqueTypes!==result.count)errors.push('building types are not unique');
 if(result.uniqueKeys!==result.count)errors.push('two types share the same sprite key');
 if(result.mappingMismatches.length)errors.push('runtime buildings dictionary is not synchronized with catalog types: '+result.mappingMismatches.join(', '));
 if(result.minDistance<result.threshold)errors.push('perceptual-hash distance '+result.minDistance+' below threshold '+result.threshold+' for '+JSON.stringify(result.minPair));
 for(const a of result.findings){
  if(!a.plateWithin)errors.push(a.name+': sign plate extends outside sprite bounds');
  if(a.widthRatio>.70+1e-6)errors.push(a.name+': plate wider than 70% of building');
  if(a.heightRatio>.15+1e-6)errors.push(a.name+': plate taller than 15% of building');
  if(!a.textWithin)errors.push(a.name+': sign text is clipped or extends outside its plate');
  if(a.textChars>14)errors.push(a.name+': sign text exceeds 14 characters');
  if(a.screenTextHeight.desktop<14||a.screenTextHeight.phone<14||a.screenTextHeight.narrowPhone<14)errors.push(a.name+': glyph height below 14 screen px '+JSON.stringify(a.screenTextHeight));
  if(a.contrast<7)errors.push(a.name+': sign contrast below 7:1 ('+a.contrast.toFixed(2)+')');
  if(a.name==='Bệnh viện'&&a.windowRows<3)errors.push('Bệnh viện: expected 3 visible floor rows, got '+a.windowRows);
  if(['recruitment-office','career-centre'].includes(a.design)&&a.windowRows<4)errors.push(a.name+': expected at least 4 visible office floors, got '+a.windowRows);
  if(a.signCoversDoor)errors.push(a.name+': sign plate covers the door tile');
 }
 console.log(JSON.stringify({catalog:{count:result.count,uniqueKeys:result.uniqueKeys,uniqueTypes:result.uniqueTypes,mappingMismatches:result.mappingMismatches,minHashDistance:result.minDistance,minHashPair:result.minPair,threshold:result.threshold,zooms:result.zooms},textIssues:result.textIssues,failures:errors},null,2));
 if(errors.length)throw new Error('BUILDING_CATALOG_CHECK_FAILED');
}finally{await browser.close();}
