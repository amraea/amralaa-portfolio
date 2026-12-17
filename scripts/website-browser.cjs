/* Compare two built static artifacts over local HTTP. No live writes or sign-in. */
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const widths = [320, 360, 390, 412, 768, 1024, 1440];
const pairs = ['', 'learn/', 'learn/sap-fi-subledgers-and-closing/business-partner/', 'blog/universal-journal-acdoca/', 'build/fi/p01/'];
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.wasm':'application/wasm','.json':'application/json','.pdf':'application/pdf'};
const out = process.env.EVIDENCE_DIR || '/tmp/master-browser-evidence';

async function serve(dir) {
  const base=path.resolve(dir);
  const server=http.createServer(async(req,res)=>{
    try {
      const url=new URL(req.url,'http://localhost');
      const pathname=decodeURIComponent(url.pathname);
      const file=path.resolve(base, '.'+pathname+(pathname.endsWith('/')?'index.html':''));
      if(!file.startsWith(base+path.sep)) throw Error('path');
      const data=await fs.readFile(file);
      res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'}).end(data);
    } catch {res.writeHead(404).end();}
  });
  await new Promise((r,j)=>server.listen(0,'127.0.0.1',r).on('error',j));
  return {server,origin:`http://127.0.0.1:${server.address().port}`};
}

const median=a=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)];
async function main() {
  const [before,after]=await Promise.all([serve(process.argv[2]),serve(process.argv[3])]);
  await fs.mkdir(out,{recursive:true});
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
  const context=await browser.newContext({serviceWorkers:'block'});
  const origins=[before.origin,after.origin];
  await context.route('**/*',route=>origins.includes(new URL(route.request().url()).origin)?route.continue():route.abort());
  const routes=['','ar/'].flatMap(lang=>pairs.map(p=>'/'+lang+p));
  const data=[];
  const pathName=p=>p==='/'?'home':p==='/ar/'?'ar-home':p.replace(/^\/|\/$/g,'').replaceAll('/','-');
  try {
    if (process.env.PERFORMANCE_ONLY !== '1') {
    const page=await context.newPage();
    const height=900;
    for (const [label,origin] of [['before',before.origin],['after',after.origin]]) {
      for (const w of widths) {
        await page.setViewportSize({width:w,height});
        for (const p of routes) {
          const response=await page.goto(origin+p,{waitUntil:'load'});
          assert.equal(response.status(),200,p);
          const layout=await page.evaluate(()=>{
            const bounds=x=>x?.getBoundingClientRect();
            const visible=x=>!!x?.getClientRects().length;
            const node=s=>document.querySelector(s);
            const menu=node('.mobile-nav summary');
            const controls=[...document.querySelectorAll('.mobile-actions > a, .mobile-nav summary, .desktop-nav > a')].filter(visible);
            return {lang:document.documentElement.lang,dir:document.documentElement.dir,
              overflow:document.documentElement.scrollWidth>innerWidth,
              clippedControls:controls.filter(el=>bounds(el).left < -1 || bounds(el).right > innerWidth+1).map(el=>el.getAttribute('aria-label')||el.textContent.trim()),
              minControlWidth:Math.round(Math.min(...controls.map(el=>bounds(el).width))),
              menuWidth:visible(menu)?Math.round(bounds(menu).width):null,
              menuHeight:visible(menu)?Math.round(bounds(menu).height):null,
              h1Y:Math.round(bounds(node('h1'))?.top??0), metricsY:Math.round(bounds(node('.hero-metrics, .bento-stat'))?.top??-1),
              tocY:Math.round(bounds(node('.lesson-toc'))?.top??-1), h1:node('h1')?.textContent.trim()};
          });
          data.push({label,w,p,...layout});
          if ((w===320||w===1440) && ['/', '/ar/'].includes(p) ||
              (w===390 && p.includes('business-partner')) ||
              (w===390 && p==='/ar/build/fi/p01/')) {
            await page.screenshot({path:path.join(out,`${label}-${w}-${pathName(p)}.png`),animations:'disabled'});
          }
        }
      }
    }
    await fs.writeFile(path.join(out,'responsive-matrix.json'),JSON.stringify(data,null,2));
    for (const p of routes) for (const w of widths) {
      const prior=data.find(x=>x.label==='before'&&x.p===p&&x.w===w);
      const next=data.find(x=>x.label==='after'&&x.p===p&&x.w===w);
      assert.equal(next.lang,p.startsWith('/ar/')?'ar':'en',[p,w].join());
      assert.equal(next.dir,p.startsWith('/ar/')?'rtl':'ltr',[p,w].join());
      assert.ok(!next.overflow||prior.overflow,`new overflow ${p} ${w}`);
      assert.equal(next.clippedControls.length,0,`clipped controls ${p} ${w}: ${next.clippedControls}`);
      if(w<=600 && (p==='/'||p==='/ar/')) assert.ok(next.h1Y < next.metricsY,`hero order ${p} ${w}`);
      if(w<=900 && p.includes('business-partner')) assert.ok(next.h1Y < next.tocY,`lesson order ${p} ${w}`);
    }
    console.log(`PASS responsive matrix: ${data.length} observations, five page families, two languages, seven widths, before/after`);
    await page.setViewportSize({width:320,height});
    await page.goto(after.origin+'/');
    const menu=page.locator('.mobile-nav summary'); await menu.focus(); await menu.press('Enter');
    assert.equal(await page.locator('.mobile-nav').evaluate(n=>n.open),true);
    await menu.press('Enter'); assert.equal(await page.locator('.mobile-nav').evaluate(n=>n.open),false);
    await page.locator('.mobile-actions .nav-lang').click(); assert.equal(new URL(page.url()).pathname,'/ar/');
    assert.match(await page.locator('body').innerText(),/55 درس · 18 ساعة و10 دقائق/);
    for(const locale of ['', 'ar/']) {
      await page.goto(after.origin+'/'+locale+'search/');
      assert.match(await page.locator('meta[name=robots]').getAttribute('content'),/noindex/);
      const result=await page.evaluate(async()=>{
        const pf=await import('/pagefind/pagefind.js'); await pf.init();
        const q=await pf.search(document.documentElement.lang==='ar'?'الأستاذ':'ACDOCA');
        return (await Promise.all(q.results.slice(0,8).map(x=>x.data()))).map(x=>x.url);
      });
      assert.ok(result.length, 'Pagefind query has results');
      assert.ok(result.every(url=>!url.includes('/_analytics/')));
    }
    await page.goto(after.origin+'/build/fi/p01/');
    const tick=page.locator('[data-step] input[data-done]').filter({visible:true}).first();
    await tick.check(); await page.reload();
    await page.waitForFunction(()=>[...document.querySelectorAll('[data-done]')].some(x=>x.checked));
    assert.equal(await tick.isChecked(),true);
    const cv=await context.request.get(after.origin+'/assets/cv.pdf');
    assert.equal(cv.status(),200); assert.ok((await cv.body()).slice(0,4).toString()==='%PDF');
    for(const p of ['/account/','/exams/','/practice/','/ar/account/','/ar/exams/','/ar/practice/']) {
      await page.goto(after.origin+p);
      assert.match(await page.locator('meta[name=robots]').getAttribute('content'),/noindex/);
      assert.equal(await page.locator('main').count(),1);
    }
    await page.goto(after.origin+'/blog/universal-journal-acdoca/');
    assert.ok(await page.locator('.share a[href]').count()>0,'share controls exist');
    console.log('PASS keyboard menu, language switch, Arabic grammar, EN/AR Pagefind, guest progress + reload, CV, share links and private route noindex');
    await page.close();
    }
    const perf=[];
    for(const p of ['/','/ar/']) {
      for(let run=1;run<=3;run++){
        const configurations=[['before',before.origin],['after',after.origin]];
        if(run%2===0) configurations.reverse();
        for(const [label,origin] of configurations) {
          const lab=await context.newPage({viewport:{width:390,height:844}});
          await lab.setViewportSize({width:390,height:844});
          await lab.bringToFront();
          const cdp=await context.newCDPSession(lab);
          await cdp.send('Network.enable');
          await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
          await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:100,downloadThroughput:200000,uploadThroughput:93750,connectionType:'cellular4g'});
          await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
          await lab.addInitScript(()=>{
            window.lab={lcp:null,cls:0};
            new PerformanceObserver(l=>{window.lab.lcp=l.getEntries().at(-1)?.startTime??null}).observe({type:'largest-contentful-paint',buffered:true});
            new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.lab.cls+=e.value}).observe({type:'layout-shift',buffered:true});
          });
          await lab.goto(origin+p,{waitUntil:'load'});
          await lab.waitForFunction(()=>window.lab.lcp!==null,undefined,{timeout:4500}).catch(()=>{});
          await lab.waitForTimeout(1200);
          const m=await lab.evaluate(()=>({...window.lab,fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime??null,domContentLoaded:performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd,transfer:performance.getEntriesByType('navigation')[0].transferSize}));
          perf.push({label,p,run,...m}); await lab.close();
        }
      }
    }
    const summary=[];
    for (const p of ['/','/ar/']) for(const label of ['before','after']) {
      const group=perf.filter(r=>r.p===p&&r.label===label);
      summary.push({p,label,medianLcpMs:group.some(r=>r.lcp===null)?null:Math.round(median(group.map(r=>r.lcp))),medianCLS:median(group.map(r=>r.cls))});
    }
    await fs.writeFile(path.join(out,'local-performance.json'),JSON.stringify({method:'Chromium lab; 390x844, 4× CPU slowdown, 100ms latency, ~1.6 Mbps download, cold per-page cache, external resources blocked, 3 runs'.trim(),runs:perf,summary},null,2));
    console.log('Local lab performance: '+JSON.stringify(summary));
  } finally {await browser.close();before.server.close();after.server.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
