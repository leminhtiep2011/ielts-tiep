import {chromium} from 'playwright';
const base=process.env.WQ_BASE_URL||'http://127.0.0.1:4173/';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1366,height:768}});
 await page.goto(base,{waitUntil:'domcontentloaded',timeout:30000});
 
await page.waitForFunction(()=>window.WordQuestGame&&window.WordQuestTest,{timeout:30000});
const demoButton=page.locator('#demo-mode');
if(await demoButton.isVisible().catch(()=>false)){
 await demoButton.click();
 await page.waitForFunction(()=>document.getElementById('auth-screen')?.hidden===true,{timeout:5000});
}

 const audit=await page.evaluate(()=>{
  const selectors=['.back-link','#player-status','.quest-toggle','#world-map-open','#npc-collection-open','.hud-bottom-left','.interaction-hint'];
  const channels=value=>{const m=value.match(/[0-9.]+/g)?.map(Number)||[];return m.slice(0,3);};
  const alpha=value=>{const m=value.match(/rgba?\\(([^)]+)\\)/);if(!m)return 1;const parts=m[1].split(',').map(Number);return parts.length>3?parts[3]:1;};
  const luminance=value=>{const v=channels(value);if(v.length<3)return 0;const c=v.map(n=>{n/=255;return n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2];};
  const effectiveBackground=e=>{let n=e;while(n&&n!==document.documentElement){const bg=getComputedStyle(n).backgroundColor;if(alpha(bg)>.05&&channels(bg).length===3)return bg;n=n.parentElement;}return getComputedStyle(document.body).backgroundColor;};
  return selectors.map(sel=>{
   const e=document.querySelector(sel);if(!e)return {selector:sel,missing:true};
   const st=getComputedStyle(e),fg=st.color,bg=effectiveBackground(e),L1=luminance(fg),L2=luminance(bg);
   return {selector:sel,fontSize:parseFloat(st.fontSize),color:fg,background:bg,contrast:(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05),visible:st.display!=='none'&&st.visibility!=='hidden'};
  });
 });
 const fails=audit.filter(a=>a.missing||(!a.missing&&a.visible&&(a.fontSize<14||a.contrast<7)));
 console.log(JSON.stringify({audit,failures:fails}));
 if(fails.length)throw new Error('Readable text controls must be visible, >=14px and >=7:1 contrast');
}finally{await browser.close();}
