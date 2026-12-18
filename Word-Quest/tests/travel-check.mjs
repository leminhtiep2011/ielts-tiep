import {chromium} from 'playwright';
const base=process.env.WQ_BASE_URL||'http://127.0.0.1:4173/';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage();
 await page.goto(base,{waitUntil:'domcontentloaded',timeout:30000});
 
await page.waitForFunction(()=>window.WordQuestGame&&window.WordQuestTest,{timeout:30000});
const demoButton=page.locator('#demo-mode');
if(await demoButton.isVisible().catch(()=>false)){
 await demoButton.click();
 await page.waitForFunction(()=>document.getElementById('auth-screen')?.hidden===true,{timeout:5000});
}

 const results=await page.evaluate(()=>window.WordQuestTest.simulateAutoWalk?.());
 if(!results)throw new Error('WordQuestTest.simulateAutoWalk is missing');
 const ring=results.filter(r=>r.key!=='harbour_airport');
 const nearest=Math.min(...ring.map(r=>r.seconds));
 const farthest=Math.max(...results.map(r=>r.seconds));
 const failures=results.filter(r=>!r.pathFound||r.seconds>20);
 console.log(JSON.stringify({travelTimes:results,nearestSeconds:nearest,farthestSeconds:farthest,limits:{nearest:6,farthest:20}}));
 if(nearest>6)throw new Error('Nearest district takes '+nearest+' seconds; limit is 6');
 if(farthest>20||failures.length)throw new Error('A district exceeds the 20-second limit or has no road path: '+JSON.stringify(failures));
}finally{await browser.close();}
