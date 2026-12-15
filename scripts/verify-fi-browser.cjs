/* Local static artifacts only. Workstation: install Playwright + Chromium out of repo.
   PLAYWRIGHT_MODULE, CHROMIUM_PATH optional. node ... frozen-dist candidate-dist evidence-dir */
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path'),http=require('node:http');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const [a,b,out]=process.argv.slice(2);
const mimes={html:'text/html; charset=utf-8',webp:'image/webp',svg:'image/svg+xml',jpg:'image/jpeg',png:'image/png',css:'text/css',js:'text/javascript',wasm:'application/wasm',json:'application/json'};
const serve=async root=>{
 const dir=path.resolve(root),s=http.createServer(async(req,res)=>{
  try{let p=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);const f=path.resolve(dir,'.'+p+(p.endsWith('/')?'index.html':''));if(!f.startsWith(dir+path.sep))throw Error();
  res.writeHead(200,{'cache-control':'no-store','content-type':mimes[f.split('.').pop()]||'application/octet-stream'}).end(await fs.readFile(f));}
  catch{if(!res.headersSent)res.writeHead(404);res.end();}
 });await new Promise((resolve,reject)=>s.listen(0,'127.0.0.1',resolve).on('error',reject));return [s,'http://127.0.0.1:'+s.address().port];
};
(async()=>{
 const [prior,next]=await Promise.all([serve(a),serve(b)]);let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
  const ctx=await browser.newContext({serviceWorkers:'block',deviceScaleFactor:1});
  await ctx.route('**/*',r=>[prior[1],next[1]].includes(new URL(r.request().url()).origin)?r.continue():r.abort());
  await fs.mkdir(out,{recursive:true});
  const page=await ctx.newPage(), widths=[320,390,1440];
  const days=[5,6,7,8,9,10,11,12,13,14,15,18,19,20].map(n=>String(n).padStart(2,'0'));
  const paths=['learn/fi-study-path/',...days.map(n=>'learn/fi-study-path/'+n+'/'),'learn/sap-fi-subledgers-and-closing/fi-mm-integration/','learn/sap-fi-subledgers-and-closing/fi-sd-integration/'];
  const rows=[];
  for(const loc of ['', 'ar/'])for(const width of widths){
   await page.setViewportSize({width,height:900});
   for(const p of paths){
    const res=await page.goto(next[1]+'/'+loc+p,{waitUntil:'load'});assert.equal(res.status(),200);
    const m=await page.evaluate(()=>({lang:document.documentElement.lang,dir:document.documentElement.dir,overflow:document.documentElement.scrollWidth>innerWidth,figures:document.querySelectorAll('main figure').length,tables:document.querySelectorAll('main table').length}));
    assert.equal(m.dir,loc?'rtl':'ltr');
    assert.equal(m.overflow,false,`page overflow ${loc}${p} at ${width}`);
    if(p.endsWith('fi-study-path/'))assert.equal(await page.locator('main h3').count(),20);
    else assert.ok(m.figures+m.tables>0,`missing teaching visual: ${loc}${p}`);
    rows.push({p,loc,width,...m});
    if(width===390&&/\/0[68]\/$|\/1[26789]\/$|\/20\/$|integration\/$/.test(p))await page.screenshot({path:`${out}/course-${loc?'ar':'en'}-${p.replace(/\W+/g,'-')}.png`,animations:'disabled'});
   }
  }
  for(const loc of ['', 'ar/']){
   await page.goto(next[1]+'/'+loc+'learn/fi-study-path/20/');
   assert.match(await page.locator('link[hreflang="'+(loc?'en':'ar')+'"]').getAttribute('href'),/fi-study-path\/20\/$/);
   await page.goto(next[1]+'/'+loc+'build/fi/p15/');
   const step=page.locator('details#FI-P15-011');await step.locator(':scope > summary').press('Enter');
   assert.ok(await step.locator('[data-accounting-impact]').isVisible());
   assert.ok((await step.locator('.learning-note__links a').count())>0);
  }
  await fs.writeFile(path.join(out,'workshop-viewports.json'),JSON.stringify(rows,null,2));
  console.log('PASS',rows.length,'workshop and course observations; keyboard accounting panels in both languages.');
  for(const loc of ['', 'ar/']){
   await page.goto(next[1]+'/'+loc+'search/');
   const matches=await page.evaluate(async()=>{
     const pf=await import('/pagefind/pagefind.js');await pf.init();
     const r=await pf.search('AuC');
     return (await Promise.all(r.results.slice(0,60).map(row=>row.data()))).map(row=>row.url);
   });
   assert.ok(matches.some(u=>u.includes('/fi-study-path/19/')), loc+' Pagefind can find integrated asset workshop');
   assert.ok(matches.every(u=>!u.includes('/search/')), loc+' utilities not indexed');
  }
  console.log('PASS new asset workshop indexed in English and Arabic Pagefind.');
  if(process.env.SKIP_PERFORMANCE==='1')return;
  const metrics=[];
  for(const loc of ['', 'ar/'])for(const width of [390,1440])for(let run=1;run<=3;run++)for(const index of run%2?[0,1]:[1,0]){
   const url=[prior,next][index][1]+'/'+loc+'learn/sap-fi-foundations/creating-gl-accounts/';
   const x=await ctx.newPage();await x.setViewportSize({width,height:900});
   const cdp=await ctx.newCDPSession(x);await cdp.send('Network.enable');
   await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
   await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:100,downloadThroughput:200000,uploadThroughput:93750,connectionType:'cellular4g'});
   await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
   await x.addInitScript(()=>{window.report={lcp:null,tag:null,cls:0};new PerformanceObserver(l=>{const a=l.getEntries().at(-1);report.lcp=a.startTime;report.tag=a.element?.tagName||null;}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)report.cls+=e.value;}).observe({type:'layout-shift',buffered:true});});
   await x.goto(url,{waitUntil:'load'});await x.waitForTimeout(400);
   const result=await x.evaluate(()=>{const r=performance.getEntriesByType('resource').filter(e=>new URL(e.name).origin===location.origin);return {...window.report, fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime??null, imageBytes:r.filter(x=>x.initiatorType==='img').reduce((t,x)=>t+x.transferSize,0), requests:r.length+1, transfer:performance.getEntriesByType('navigation')[0].transferSize+r.reduce((t,x)=>t+x.transferSize,0)};});
   metrics.push({loc,width,run,candidate:index===1,...result});
   if(run===1&&width===390)await x.screenshot({path:`${out}/before-after-${index}-${loc?'ar':'en'}.png`,animations:'disabled'});
   await x.close();
  }
  await fs.writeFile(path.join(out,'lesson-performance.json'),JSON.stringify(metrics,null,2));
  console.log('PASS',metrics.length,'paired cold local lesson measurements; fonts/backend intentionally blocked.');
 }finally{if(browser)await browser.close();prior[0].close();next[0].close();}
})().catch(e=>{console.error(e);process.exitCode=1});
