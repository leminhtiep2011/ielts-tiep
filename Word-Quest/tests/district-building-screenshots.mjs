import fs from 'node:fs/promises';
import path from 'node:path';
import {chromium} from 'playwright';

const base=(process.env.WQ_BASE_URL||'http://127.0.0.1:4173/').replace(/\/?$/,'/');
const out=path.join(process.cwd(),'docs','screenshots');
await fs.mkdir(out,{recursive:true});
const map=JSON.parse(await fs.readFile(path.join(process.cwd(),'maps','village.json'),'utf8'));
const catalog=JSON.parse(await fs.readFile(path.join(process.cwd(),'public','config','building-catalog.json'),'utf8'));
const objects=map.layers.find(l=>l.name==='Buildings').objects;
const props=o=>Object.fromEntries((o.properties||[]).map(p=>[p.name,p.value]));
const requests=[
 {key:'hospital_quarter',slug:'hospital-quarter'},
 {key:'harbour_airport',slug:'airport'},
 {key:'market_town',slug:'market-town'},
 {key:'school_district',slug:'school-district'}
];
const sizes=[{width:1920,height:1080},{width:1366,height:768},{width:812,height:375},{width:667,height:375}];
const browser=await chromium.launch({headless:true});
const failures=[];
try{
 const page=await browser.newPage({viewport:sizes[0],deviceScaleFactor:1});
 await page.addInitScript(()=>localStorage.setItem('wq-tutorial-done','1'));
 page.on('pageerror',e=>failures.push('game page error: '+e.message));
 await page.goto(base,{waitUntil:'domcontentloaded',timeout:30000});
 await page.waitForFunction(()=>window.WordQuestGame&&window.WordQuestTest,{timeout:30000});
 const demo=page.locator('#demo-mode');
 if(await demo.isVisible().catch(()=>false)){
  await demo.click();
  await page.waitForFunction(()=>document.getElementById('auth-screen')?.hidden===true,{timeout:10000});
 }
 await page.waitForTimeout(350);
 const reports=[];
 for(const size of sizes){
  await page.setViewportSize(size);
  for(const request of requests){
   const group=objects.filter(o=>props(o).district===request.key);
   if(group.length!==4){failures.push(request.key+': expected 4 buildings, got '+group.length);continue;}
   const records=group.map(o=>{
    const p=props(o),entry=catalog.buildings[String(p.district)+'::'+String(p.purpose)];
    if(!entry)throw new Error('Missing catalog entry for '+p.district+'::'+p.purpose);
    const left=o.x+o.width/2-entry.footprint.width/2;
    const right=left+entry.footprint.width;
    const baseline=o.y+o.height;
    const top=baseline-entry.footprint.height;
    const plateTop=top+entry.sign.plate.y;
    return {o,entry,left,right,top,baseline,plateTop,plateBottom:plateTop+entry.sign.plate.height};
   });
   const worldLeft=Math.min(...records.map(r=>r.left));
   const worldRight=Math.max(...records.map(r=>r.right));
   const worldTop=Math.min(...records.map(r=>r.plateTop));
   const worldBottom=Math.max(...records.map(r=>r.plateBottom));
   const centerX=(worldLeft+worldRight)/2;
   const centerY=(worldTop+worldBottom)/2;
   const playerX=worldRight+26,playerY=centerY+8;
   await page.evaluate(p=>window.WordQuestTest.moveAndCenter(p.px,p.py,p.cx,p.cy),{px:playerX,py:playerY,cx:centerX,cy:centerY});
   await page.waitForTimeout(180);
   const audit=await page.evaluate(district=>{
    const all=window.WordQuestTest.getBuildingDiagnostics();
    const entries=all.filter(b=>b.district===district);
    const labels=window.WordQuestTest.getWorldLabelDiagnostics();
    const player=window.WordQuestTest.getPlayerScreenRect();
    const depth=window.WordQuestTest.getCharacterDepthDiagnostics();
    const doorDepthChecks=window.WordQuestTest.getDoorDepthChecks();
    const characterDepthMismatches=[depth.player,...depth.npcs].flatMap(ch=>depth.buildings.filter(b=>ch.footY>=b.baselineY?ch.depth<=b.baselineDepth:ch.depth>=b.baselineDepth).map(b=>({character:ch.name||'player',building:b.name,footY:ch.footY,baselineY:b.baselineY,depth:ch.depth,buildingDepth:b.baselineDepth})));
    const playerInFrontOfBuilding=depth.buildings.filter(b=>depth.player.footY>b.baselineY).every(b=>depth.player.depth>b.baselineDepth);
    const playerBehindNorthBuildings=depth.buildings.filter(b=>depth.player.footY<b.baselineY).every(b=>depth.player.depth<b.baselineDepth);
    const inside=r=>r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight;
    const intersects=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
    const visible=entries.filter(e=>e.visible);
    const signPlayerOverlaps=visible.filter(e=>intersects(e.plateRect,player)).map(e=>e.name);
    const clipped=visible.filter(e=>!inside(e.plateRect)||!inside(e.textRect)).map(e=>e.name);
    const textOutsidePlate=visible.filter(e=>e.textRect.left<e.plateRect.left||e.textRect.right>e.plateRect.right||e.textRect.top<e.plateRect.top||e.textRect.bottom>e.plateRect.bottom).map(e=>e.name);
    const npcLabels=labels.filter(l=>l.kind==='npc'&&l.visible);
    const npcSignOverlaps=npcLabels.flatMap(n=>visible.filter(e=>intersects(e.plateRect,n.rect)).map(e=>({npc:n.text,building:e.name})));
    return {visibleCount:visible.length,visibleSigns:visible.map(e=>e.name),signPlayerOverlaps,clipped,textOutsidePlate,npcLabels:npcLabels.map(n=>n.text),npcSignOverlaps,player,depth,doorDepthChecks,characterDepthMismatches,playerInFrontOfBuilding,playerBehindNorthBuildings,all:entries.map(e=>({name:e.name,visible:e.visible,textPixels:e.textPixels,signCoversDoor:e.signCoversDoor,plateWidthRatio:e.plateWidthRatio,plateHeightRatio:e.plateHeightRatio,plateRect:e.plateRect,textRect:e.textRect}))};
   },request.key);
   const visible= audit.visibleCount;
   if(visible!==4)failures.push(size.width+'x'+size.height+' '+request.key+': expected all four building signs visible at this district view, got '+visible+' ('+audit.visibleSigns.join(', ')+')');
   if(audit.signPlayerOverlaps.length)failures.push(size.width+'x'+size.height+' '+request.key+': sign covers player: '+audit.signPlayerOverlaps.join(','));
   if(!audit.playerInFrontOfBuilding||!audit.playerBehindNorthBuildings)failures.push(size.width+'x'+size.height+' '+request.key+': player y-sort does not follow foot position relative to building baseline');
   if(audit.characterDepthMismatches.length)failures.push(size.width+'x'+size.height+' '+request.key+': character y-sort mismatch '+JSON.stringify(audit.characterDepthMismatches));
   const badDoorDepth=audit.doorDepthChecks.filter(d=>!d.visibleInFront);
   if(badDoorDepth.length)failures.push(size.width+'x'+size.height+' '+request.key+': player would be hidden at door '+badDoorDepth.map(d=>d.name).join(','));
   if(audit.player.left<0||audit.player.top<0||audit.player.right>size.width||audit.player.bottom>size.height)failures.push(size.width+'x'+size.height+' '+request.key+': player is clipped by viewport '+JSON.stringify(audit.player));
   if(audit.clipped.length)failures.push(size.width+'x'+size.height+' '+request.key+': sign/text clipped: '+audit.clipped.join(','));
   if(audit.textOutsidePlate.length)failures.push(size.width+'x'+size.height+' '+request.key+': text extends outside plate: '+audit.textOutsidePlate.join(','));
   if(audit.npcSignOverlaps.length)failures.push(size.width+'x'+size.height+' '+request.key+': NPC name tag intersects a building plate: '+JSON.stringify(audit.npcSignOverlaps));
   for(const b of audit.all){
    if(b.textPixels<14)failures.push(size.width+'x'+size.height+' '+request.key+' '+b.name+': sign font is below 14 screen px ('+b.textPixels.toFixed(1)+')');
    if(b.signCoversDoor)failures.push(size.width+'x'+size.height+' '+request.key+' '+b.name+': sign covers door');
    if(b.plateWidthRatio>.70+1e-6||b.plateHeightRatio>.15+1e-6)failures.push(size.width+'x'+size.height+' '+request.key+' '+b.name+': plate exceeds size ratio');
   }
   reports.push({viewport:size,district:request.key,visibleSigns:audit.visibleSigns,player:audit.player,failCount:failures.length});
   const name='district-'+request.slug+'-'+size.width+'x'+size.height+'.png';
   await page.screenshot({path:path.join(out,name),animations:'disabled'});
   if(size.width===1366)console.log('CAPTURED '+name+' signs='+visible);
  }
 }
 console.log(JSON.stringify({reports,failures},null,2));
 if(failures.length)throw new Error('DISTRICT_BUILDING_SCREENSHOT_CHECK_FAILED');
}finally{await browser.close();}
