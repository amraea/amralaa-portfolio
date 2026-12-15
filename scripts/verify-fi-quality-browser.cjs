/* Local Chromium only, verifies real instructional figures rather than counting <figure>. */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs/promises'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const [older,newer,out]=process.argv.slice(2);
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',json:'application/json',svg:'image/svg+xml',jpg:'image/jpeg',webp:'image/webp',png:'image/png',wasm:'application/wasm'};
async function serve(root){
 const dir=path.resolve(root),s=http.createServer(async(req,res)=>{
  try{
   const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
   const f=path.resolve(dir,'.'+pathname+(pathname.endsWith('/')?'index.html':''));
   if(!f.startsWith(dir+path.sep))throw Error();
   const data=await fs.readFile(f);
   res.writeHead(200,{'content-type':types[f.split('.').pop()]||'application/octet-stream','cache-control':'no-store'}).end(data);
  }catch{res.writeHead(404).end();}
 });
 await new Promise((res,rej)=>s.listen(0,'127.0.0.1',res).on('error',rej));
 return {s,url:'http://127.0.0.1:'+s.address().port};
}
const work=(n)=>`learn/fi-study-path/${n}/`;
const surfaces=[...['05','06','07','08','09','10','11','12','13','14','15','18','19','20'].map(work),
 ...['what-is-sap-fi','fi-enterprise-structure','fiscal-year-and-posting-periods','field-status','creating-gl-accounts'].map(s=>'learn/sap-fi-foundations/'+s+'/'),
 ...['fi-mm-integration','fi-sd-integration','asset-accounting-setup','asset-acquisition','depreciation-and-asset-year-end','month-end-close','year-end-close'].map(s=>'learn/sap-fi-subledgers-and-closing/'+s+'/'),
 'learn/sap-co-controlling/co-allocations/','learn/sap-joule-ai/joule-governance/'];
const selector='main figure img[src^="/images/fi-diagrams/"], main figure img[src^="/images/fi-workshops/week3/"], main figure.learning-flow svg[role="img"]';
(async()=>{
 const [base,after]=await Promise.all([serve(older),serve(newer)]);
 let b;
 try{
  await fs.mkdir(out,{recursive:true});
  b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
  const ctx=await b.newContext({serviceWorkers:'block'});
  await ctx.route('**/*',r=>[base.url,after.url].includes(new URL(r.request().url()).origin)?r.continue():r.abort());
  const page=await ctx.newPage(), obs=[],perf=[];
  for(const locale of ['', 'ar/'])for(const width of [320,390,1440]){
   await page.setViewportSize({width,height:900});
   for(const p of surfaces){
    assert.equal((await page.goto(after.url+'/'+locale+p,{waitUntil:'load'})).status(),200,p);
    const data=await page.evaluate(async selector=>{
     const f=[...document.querySelectorAll(selector)];
     await Promise.all(f.filter(e=>e.localName==='img').map(e=>{e.loading='eager';return e.decode()}));
     return {lang:document.documentElement.lang, overflow:document.documentElement.scrollWidth>innerWidth,
      diagrams:f.map(e=>({name:e.getAttribute('alt')||e.querySelector('title')?.textContent,dimension:e.getBoundingClientRect().width,
       asset:e.getAttribute('src')||'inline',caption:!!e.closest('figure').querySelector('figcaption')}))};
    },selector);
    assert.equal(data.lang,locale?'ar':'en',p);assert.equal(data.overflow,false,[locale,p,width].join(' '));
    assert.ok(data.diagrams.length&&data.diagrams.every(d=>d.name&&d.dimension>140&&d.caption),JSON.stringify([p,data]));
    obs.push({locale:locale||'en',width,p,...data});
    const picks=['06','07','08','09','12','18','19','20'];
    if(width===(locale?390:1440)&&(picks.some(n=>p===work(n))||p.includes('fi-mm-integration')||p.includes('joule-governance'))){
      const first=page.locator(selector).first();
      const fig=first.locator('xpath=ancestor::figure[1]');
      await fig.evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-180,behavior:'instant'}));
      await page.screenshot({path:path.join(out,`${locale?'ar':'en'}-${p.replace(/\/$/,'').replaceAll('/','-')}.png`),animations:'disabled'});
      if(['06','08','19','20'].some(n=>p===work(n)))await fig.screenshot({path:path.join(out,`detail-${locale?'ar':'en'}-${p.replace(/\/$/,'').replaceAll('/','-')}.png`),animations:'disabled'});
    }
   }
  }
  for(const loc of ['', 'ar/']){
   await page.goto(after.url+'/'+loc+'search/');
   const result=await page.evaluate(async()=>{const m=await import('/pagefind/pagefind.js');await m.init();const x=await m.search('WHT');return Promise.all(x.results.slice(0,40).map(r=>r.data().then(y=>y.url)));});
   assert.ok(result.some(p=>p.includes('/fi-study-path/08/')),JSON.stringify(result));
   await page.goto(after.url+'/'+loc+'build/fi/p01/');
   const box=page.locator('[data-step] input[data-done]').first();await box.check();await page.reload();await page.waitForFunction(()=>[...document.querySelectorAll('[data-done]')].some(e=>e.checked));assert.ok(await box.isChecked());
  }
  for(const loc of ['', 'ar/'])for(const width of [390,1440])for(let run=1;run<=3;run++)for(const index of run%2?[0,1]:[1,0]){
   const x=await ctx.newPage();await x.setViewportSize({width,height:900});
   const url=[base,after][index].url+'/'+loc+'blog/universal-journal-acdoca/';
   const c=await ctx.newCDPSession(x);await c.send('Network.enable');await c.send('Network.setCacheDisabled',{cacheDisabled:true});
   await x.goto(url,{waitUntil:'load'});
   const result=await x.evaluate(async()=>{const cover=document.querySelector('img.article__cover');await cover.decode();const r=performance.getEntriesByType('resource').filter(e=>new URL(e.name).origin===location.origin);return {cover:new URL(cover.currentSrc).pathname,coverTransfer:r.find(e=>e.name===cover.currentSrc)?.transferSize??null, imageTransfer:r.filter(e=>e.initiatorType==='img').reduce((t,e)=>t+e.transferSize,0),localRequests:r.length+1};});
   assert.match(result.cover,index?/\/edition-02\//:/\/v12\//);
   perf.push({loc,width,run,final:!!index,...result});await x.close();
  }
  await fs.writeFile(path.join(out,'instructional-browser.json'),JSON.stringify(obs,null,2));
  await fs.writeFile(path.join(out,'blog-transfer.json'),JSON.stringify(perf,null,2));
  console.log(`PASS ${obs.length} rendered instructional route/viewport checks. EN/AR WHT indexed; guest progress retained through reload; ${perf.length} cold responsive image samples.`);
 }finally{if(b)await b.close();base.s.close();after.s.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
