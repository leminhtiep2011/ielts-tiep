import fs from 'node:fs/promises';
const base=process.env.WQ_BASE_URL||'http://127.0.0.1:4173/';
const res=await fetch(new URL('maps/village.json',base));
if(!res.ok)throw new Error('Map request failed: '+res.status);
const map=await res.json();
const cfgRes=await fetch(new URL('config/world-scale.json',base));
if(!cfgRes.ok)throw new Error('Missing config/world-scale.json');
const config=await cfgRes.json();
const layer=name=>map.layers.find(x=>x.name===name);
const objects=name=>layer(name)?.objects||[];
const ground=layer('Ground');
const roadGids=new Set(config.roadGids||[]);
const data=ground?.data||[];
const w=map.width;
const spawn=objects('Spawn')[0];
const districts=objects('Districts');
const buildings=objects('Buildings'),npcs=objects('NPCs'),landmarks=objects('Landmarks');
const errs=[];
if(map.width!==80||map.height!==60)errs.push('world must be 80x60 tiles; found '+map.width+'x'+map.height);
const blockedGids=new Set([10,11,12,13]);
const borderTypes=new Set();for(let y=0;y<map.height;y++)for(let x=0;x<map.width;x++)if(x<6||x>=map.width-6||y<6||y>=map.height-6)borderTypes.add(data[y*w+x]);
if(![10,11,12].every(gid=>borderTypes.has(gid)))errs.push('outer border must include dense forest (10), water (11), and cliffs (12); found '+JSON.stringify([...borderTypes]));
let badEdge=0;for(let y=0;y<map.height;y++)for(let x=0;x<map.width;x++)if(x<6||x>=map.width-6||y<6||y>=map.height-6){if(!blockedGids.has(data[y*w+x]))badEdge++;}
if(badEdge)errs.push('outer 6-tile border has '+badEdge+' walkable tiles; it must be forest/water/cliff scenery');
if(config.worldWidth!==80||config.worldHeight!==60)errs.push('world-scale config must be 80x60');
if(!spawn)errs.push('missing Spawn');
if(!layer('Roads')||objects('Roads').length<8)errs.push('missing visible road network (Roads layer)');
if(!layer('Landmarks'))errs.push('missing Landmarks object layer');
const center=config.villageCenter||{x:40,y:30};
for(const d of districts){
 const onRing=(d.properties||[]).find(p=>p.name==='onRing')?.value!==false;
 const key=(d.properties||[]).find(p=>p.name==='key')?.value||d.name;
 const cx=(d.x+d.width/2)/32,cy=(d.y+d.height/2)/32;
 const dist=Math.hypot(cx-center.x,cy-center.y);
 if(onRing&&(dist<18||dist>24))errs.push(key+' district center is '+dist.toFixed(1)+' tiles from Village Square; expected 18–24');
 const dc=buildings.filter(b=>(b.properties||[]).some(p=>p.name==='district'&&p.value===key)).length;
 const nc=npcs.filter(n=>(n.properties||[]).some(p=>p.name==='district'&&p.value===key)).length;
 if(dc<4)errs.push(key+' has '+dc+' buildings; requires at least 4');
 if(nc<3)errs.push(key+' has '+nc+' NPCs; requires at least 3');
}
const walkX0=6,walkY0=6,walkX1=map.width-6,walkY1=map.height-6;
const blocks=[];
for(let y=walkY0;y<walkY1;y+=10)for(let x=walkX0;x<walkX1;x+=10){
 const x2=Math.min(x+10,walkX1),y2=Math.min(y+10,walkY1);
 let hasRoad=false;
 for(let ty=y;ty<y2&&!hasRoad;ty++)for(let tx=x;tx<x2;tx++)if(roadGids.has(data[ty*w+tx])){hasRoad=true;break;}
 const hasObj=[...buildings,...npcs,...landmarks].some(o=>{const tx=o.x/32,ty=o.y/32;return tx>=x&&tx<x2&&ty>=y&&ty<y2;});
 if(!hasRoad&&!hasObj)blocks.push({x,y,x2,y2});
}
if(blocks.length)errs.push(blocks.length+' walkable 10x10 blocks have no road, building, NPC, or landmark: '+JSON.stringify(blocks));
console.log(JSON.stringify({world:{width:map.width,height:map.height},spawn:spawn&&{x:spawn.x,y:spawn.y},districts:districts.length,buildings:buildings.length,npcs:npcs.length,landmarks:landmarks.length,emptyBlocks:blocks}));
if(errs.length){console.error('WORLD_DENSITY_FAILURES');for(const e of errs)console.error(' - '+e);process.exit(1);}
