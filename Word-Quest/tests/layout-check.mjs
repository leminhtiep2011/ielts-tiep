import {chromium} from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const base=process.env.WQ_BASE_URL||'http://127.0.0.1:4173/';
const sizes=[{width:1920,height:1080},{width:1366,height:768},{width:812,height:375},{width:667,height:375}];
const browser=await chromium.launch({headless:true});
const page=await browser.newPage();
const errors=[];
page.on('pageerror',e=>errors.push('pageerror: '+e.message));
await page.goto(base,{waitUntil:'domcontentloaded',timeout:30000});

await page.waitForFunction(()=>window.WordQuestGame&&window.WordQuestTest,{timeout:30000});
const demoButton=page.locator('#demo-mode');
if(await demoButton.isVisible().catch(()=>false)){
 await demoButton.click();
 await page.waitForFunction(()=>document.getElementById('auth-screen')?.hidden===true,{timeout:5000});
}

const mapResponse=await page.request.get(new URL('maps/village.json',base).toString());
if(!mapResponse.ok()) throw new Error('Could not load map JSON: '+mapResponse.status());
const map=await mapResponse.json();
const layer=name=>map.layers.find(x=>x.name===name)?.objects||[];
const spawn=layer('Spawn')[0];
const districts=layer('Districts');
const center=o=>({x:o.x+(o.width||0)/2,y:o.y+(o.height||0)/2});
const pick=(key)=>districts.find(o=>(o.properties||[]).find(p=>p.name==='key')?.value===key)||districts.find(o=>o.name===key);
const market=pick('market_town')||districts[0],school=pick('school_district')||districts[1],castle=pick('castle_hill')||districts[2],tech=pick('tech_park')||districts[3];
const marketProps=Object.fromEntries((market.properties||[]).map(p=>[p.name,p.value]));
const marketEntrance={x:Number(marketProps.entranceX),y:Number(marketProps.entranceY)};
const mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
const points=[
 {...spawn,id:'spawn'},
 {id:'market-road-halfway',...mid(spawn,marketEntrance)},
 {id:'tech-entrance',...center(tech)},
 {id:'castle-entrance',...center(castle)},
 {id:'between-school-office',...mid(center(school),center(pick('office_row')||school))}
];
const out='docs/screenshots';
await fs.mkdir(out,{recursive:true});
const report=[];
const spotReports=[];
const visibleSelectors=['.back-link','#hud-quest','#player-status','#minimap-panel','#minimap-canvas','.world-tools','#world-map-open','#npc-collection-open'];
function intersects(a,b){return a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;}
for(const size of sizes){
 await page.setViewportSize({width:size.width,height:size.height});
 for(const point of points){
  await page.evaluate(p=>window.WordQuestTest.moveTo(p.x,p.y),point);
  await page.waitForTimeout(220);
  const spotAudit=await page.evaluate(()=>{
   const features=window.WordQuestTest.getVisibleWorldFeatures();
   const mini=document.querySelector('#minimap-panel');
   const s=mini?getComputedStyle(mini):null,r=mini?.getBoundingClientRect();
   const labels=window.WordQuestTest.getWorldLabelDiagnostics?.()||[];
   const visibleLabels=labels.filter(l=>l.visible);
   const ui=['.back-link','#hud-quest','#player-status','#minimap-panel','.world-tools','#tutorial-panel','#interaction-hint','#district-banner'].map(sel=>{const e=document.querySelector(sel);if(!e||getComputedStyle(e).display==='none'||e.hidden)return null;const b=e.getBoundingClientRect();return{left:b.left,top:b.top,right:b.right,bottom:b.bottom,selector:sel};}).filter(Boolean);
   const overlaps=[];for(const l of visibleLabels)for(const u of ui)if(l.rect.left<u.right-1&&l.rect.right>u.left+1&&l.rect.top<u.bottom-1&&l.rect.bottom>u.top+1)overlaps.push({label:l.text,hud:u.selector,rect:l.rect});
   const tutorial=document.querySelector('#tutorial-panel'),tr=tutorial&&!tutorial.hidden?(()=>{const b=tutorial.getBoundingClientRect();return{left:b.left,top:b.top,right:b.right,bottom:b.bottom};})():null;
   const player=window.WordQuestTest.getPlayerScreenRect?.()||null;
   const cameraTiles=window.WordQuestTest.getCameraTileView?.()||null;
   const tutorialCoversPlayer=!!(tr&&player&&tr.left<player.right&&tr.right>player.left&&tr.top<player.bottom&&tr.bottom>player.top);
   const primaryUi=ui.filter(u=>['.back-link','#hud-quest','#player-status','#minimap-panel','.world-tools','#tutorial-panel'].includes(u.selector));
   const uiOverlaps=[];for(let i=0;i<primaryUi.length;i++)for(let j=i+1;j<primaryUi.length;j++){const a=primaryUi[i],b=primaryUi[j];if(a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1)uiOverlaps.push([a.selector,b.selector]);}
   const playerLabelOverlaps=visibleLabels.filter(l=>player&&l.rect.left<player.right&&l.rect.right>player.left&&l.rect.top<player.bottom&&l.rect.bottom>player.top).map(l=>l.text);
   const bottomHud=document.querySelector('.hud-bottom-left'),bottomRect=bottomHud&&getComputedStyle(bottomHud).display!=='none'?(()=>{const b=bottomHud.getBoundingClientRect();return{left:b.left,top:b.top,right:b.right,bottom:b.bottom};})():null;
   const tutorialOverlapsBottomHud=!!(tr&&bottomRect&&tr.left<bottomRect.right&&tr.right>bottomRect.left&&tr.top<bottomRect.bottom&&tr.bottom>bottomRect.top);
   const clippedLabels=visibleLabels.filter(l=>l.rect.left<0||l.rect.top<0||l.rect.right>innerWidth||l.rect.bottom>innerHeight).map(l=>({text:l.text,rect:l.rect}));
   const objective=window.WordQuestTest.getObjectiveDiagnostics?.()||null;
   return{features,minimapVisible:!!r&&r.width>0&&r.height>0&&s?.display!=='none',minimapRect:r?{width:r.width,height:r.height}:null,cameraTiles,uiOverlaps,playerLabelOverlaps,overlaps,labels,visibleLabels:visibleLabels.map(l=>({text:l.text,rect:l.rect})),tutorialRect:tr,playerRect:player,tutorialCoversPlayer,tutorialOverlapsBottomHud,bottomRect,clippedLabels,objective};
  });
  if(!spotAudit.minimapVisible)errors.push(size.width+'x'+size.height+' '+point.id+': minimap not visible');
  const miniTarget=size.width>850?{width:160,height:120}:{width:120,height:90};
  if(!spotAudit.minimapRect||Math.abs(spotAudit.minimapRect.width-miniTarget.width)>1||Math.abs(spotAudit.minimapRect.height-miniTarget.height)>1)errors.push(size.width+'x'+size.height+' '+point.id+': minimap size incorrect '+JSON.stringify(spotAudit.minimapRect));
  const tileTarget=size.width>850?20:14;
  if(!spotAudit.cameraTiles||Math.abs(spotAudit.cameraTiles.width-tileTarget)>.3||spotAudit.cameraTiles.height<(size.width>850?10.5:6))errors.push(size.width+'x'+size.height+' '+point.id+': camera tile view incorrect '+JSON.stringify(spotAudit.cameraTiles));
  const minPlayerHeight=size.width>850?48:40;
  if(!spotAudit.playerRect||spotAudit.playerRect.bottom-spotAudit.playerRect.top<minPlayerHeight)errors.push(size.width+'x'+size.height+' '+point.id+': player sprite below '+minPlayerHeight+'px '+JSON.stringify(spotAudit.playerRect));
  if(spotAudit.uiOverlaps.length)errors.push(size.width+'x'+size.height+' '+point.id+': primary HUD elements overlap '+JSON.stringify(spotAudit.uiOverlaps));
  if(spotAudit.overlaps.length)errors.push(size.width+'x'+size.height+' '+point.id+': world labels overlap HUD '+JSON.stringify(spotAudit.overlaps));
  if(spotAudit.tutorialCoversPlayer)errors.push(size.width+'x'+size.height+' '+point.id+': tutorial covers player '+JSON.stringify({tutorial:spotAudit.tutorialRect,player:spotAudit.playerRect}));
  if(point.id==='market-road-halfway'&&spotAudit.playerLabelOverlaps.length)errors.push(size.width+'x'+size.height+' '+point.id+': a world label covers the player '+JSON.stringify(spotAudit.playerLabelOverlaps));
  if(spotAudit.tutorialOverlapsBottomHud)errors.push(size.width+'x'+size.height+' '+point.id+': tutorial overlaps bottom controls '+JSON.stringify({tutorial:spotAudit.tutorialRect,bottomHud:spotAudit.bottomRect}));
  if(spotAudit.clippedLabels.length)errors.push(size.width+'x'+size.height+' '+point.id+': world label is clipped '+JSON.stringify(spotAudit.clippedLabels));
  if(spotAudit.objective?.targetOnScreen&&spotAudit.objective?.arrowVisible)errors.push(size.width+'x'+size.height+' '+point.id+': objective arrow remains visible while target is on screen');
  if(spotAudit.objective&&spotAudit.objective.distanceTransform!=='none')errors.push(size.width+'x'+size.height+' '+point.id+': objective time label is rotated');
  spotReports.push({viewport:size,spot:point.id,spotAudit});
  await page.screenshot({path:path.join(out,point.id+'-'+size.width+'x'+size.height+'.png')});
 }
 const audit=await page.evaluate((selectors)=>{
  const rect=e=>{const r=e.getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};};
  const visible=e=>{if(!e)return false;const s=getComputedStyle(e),r=e.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width>0&&r.height>0;};
  const elements=Object.fromEntries(selectors.map(s=>[s,document.querySelector(s)]));
  const rects=Object.fromEntries(Object.entries(elements).map(([s,e])=>[s,e&&visible(e)?rect(e):null]));
  const style=e=>e?getComputedStyle(e):null;
  const quest=document.querySelector('.quest-toggle b');
  const mini=document.querySelector('#minimap-panel');
  const tools=document.querySelector('.world-tools');
  const mapBtn=document.querySelector('#world-map-open');
  const collectionBtn=document.querySelector('#npc-collection-open');
  const labels=window.WordQuestTest?.getVisibleWorldLabelRects?.()??null;
  return {
   viewport:{width:innerWidth,height:innerHeight},
   rects,
   brandVisible:visible(document.querySelector('.brand-mark')),
   authVisible:visible(document.querySelector('#auth-screen')),
   topbarBackground:style(document.querySelector('.hud-top'))?.backgroundImage||'',
   quest:{text:quest?.textContent||'',fontSize:quest?parseFloat(style(quest).fontSize):null,textOverflow:quest?style(quest).textOverflow:null,scrollWidth:quest?.scrollWidth||0,clientWidth:quest?.clientWidth||0},
   minimap:{exists:!!mini,visible:visible(mini),rect:mini&&visible(mini)?rect(mini):null,canvas:!!document.querySelector('#minimap-canvas')},
   controls:{map:mapBtn&&visible(mapBtn)?rect(mapBtn):null,collection:collectionBtn&&visible(collectionBtn)?rect(collectionBtn):null,tools:tools&&visible(tools)?rect(tools):null,
    labelOverflow:[mapBtn,collectionBtn].map(e=>{const s=e?.querySelector('span');return !!s&&s.scrollWidth>s.clientWidth+1;})},
   worldLabels:labels
  };
 },visibleSelectors);
 const fail=[];
 if(audit.brandVisible)fail.push('large WORD QUEST / THE FIRST VILLAGE brand must be removed from gameplay');
 if(audit.authVisible)fail.push('auth/demo gate must be dismissed before gameplay screenshots are captured');
 if(audit.topbarBackground&&audit.topbarBackground!=='none')fail.push('top HUD still has a background gradient');
 for(const s of visibleSelectors){if(!audit.rects[s])fail.push('required HUD element missing/hidden: '+s);}
 if(audit.rects['.back-link']&&audit.rects['#hud-quest']&&intersects(audit.rects['.back-link'],audit.rects['#hud-quest']))fail.push('back button overlaps quest chip');
 if(audit.minimap.exists&&!audit.minimap.visible)fail.push('minimap is not visible');
 if(audit.minimap.visible&&audit.rects['#player-status']&&audit.minimap.rect.top<audit.rects['#player-status'].bottom-1)fail.push('minimap overlaps player badge / not below it');
 if(audit.minimap.visible&&audit.controls.tools&&audit.controls.tools.top<audit.minimap.rect.bottom-1)fail.push('Map/Collection row overlaps minimap / not below it');
 if(audit.controls.map&&audit.controls.collection&&intersects(audit.controls.map,audit.controls.collection))fail.push('Map and Collection buttons overlap');
 if(size.width>850&&audit.controls.labelOverflow?.some(Boolean))fail.push('desktop Map/Collection text label is clipped');
 if(audit.quest.textOverflow==='ellipsis'||audit.quest.scrollWidth>audit.quest.clientWidth+2)fail.push('quest text is truncated instead of wrapping/shortening');
 if(audit.quest.fontSize!==null&&audit.quest.fontSize<14)fail.push('quest text is below 14px');
 if(!Array.isArray(audit.worldLabels))fail.push('runtime does not expose world-label rectangles for HUD occlusion testing');
 else for(const label of audit.worldLabels){for(const key of ['.back-link','#hud-quest','#player-status','#minimap-panel','.world-tools']){const r=audit.rects[key];if(r&&intersects(label,r))fail.push('world label overlaps '+key+': '+label.text);}}
 for(const [s,r] of Object.entries(audit.rects)){if(r&&(r.left<0||r.top<0||r.right>size.width+1||r.bottom>size.height+1))fail.push('HUD element clipped outside viewport: '+s);}
 report.push({viewport:size,fail,audit});
}
await fs.writeFile(path.join(out,'layout-report.json'),JSON.stringify({errors,spotReports,report},null,2));
await browser.close();
for(const item of report)for(const message of item.fail)errors.push(item.viewport.width+'x'+item.viewport.height+': '+message);
if(errors.length){console.error('HUD_LAYOUT_FAILURES');for(const e of errors)console.error(' - '+e);console.error('Report: '+path.join(out,'layout-report.json'));process.exit(1);}
console.log(JSON.stringify({status:'passed',viewports:sizes.length,screenshots:points.length*sizes.length,report:path.join(out,'layout-report.json')}));
