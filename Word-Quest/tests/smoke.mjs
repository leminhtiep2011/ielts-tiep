import {chromium} from 'playwright';
const base=process.env.WQ_BASE_URL||'http://127.0.0.1:4173/';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1366,height:768}});
 const errors=[],consoleErrors=[],failedRequests=[],responses=[];
 page.on('pageerror',error=>errors.push(error.stack||error.message));
 page.on('console',message=>{if(message.type()==='error')consoleErrors.push(message.text());});
 page.on('requestfailed',request=>failedRequests.push(request.url()+' · '+(request.failure()?.errorText||'request failed')));
 page.on('response',response=>{const url=response.url();if(/phaser|village\.json|game\.js/i.test(url))responses.push({url,status:response.status()});});
 await page.goto(base,{waitUntil:'domcontentloaded',timeout:30000});
 try{
  await page.waitForFunction(()=>Boolean(window.WordQuestTest)&&document.querySelector('#loading-cover')?.classList.contains('done'),null,{timeout:45000});
 }catch(error){
  const state=await page.evaluate(()=>({
   phaserLoaded:Boolean(window.Phaser),
   gameCreated:Boolean(window.WordQuestGame),
   testHooks:Boolean(window.WordQuestTest),
   loadingText:document.querySelector('#loading-cover small')?.textContent||null,
   loadingDone:document.querySelector('#loading-cover')?.classList.contains('done')||false,
   loadingVisible:document.querySelector('#loading-cover')?.getBoundingClientRect().width>0
  }));
  throw new Error('Word Quest startup did not complete. '+JSON.stringify({state,errors,consoleErrors,failedRequests,responses,timeout:error.message}));
 }
 if(errors.length)throw new Error('Browser page errors: '+errors.join(' | '));
 const result=await page.evaluate(()=>({started:Boolean(window.WordQuestGame),testHooks:Boolean(window.WordQuestTest),loadingHidden:document.querySelector('#loading-cover')?.classList.contains('done')}));
 console.log(JSON.stringify(result));
}finally{await browser.close();}
