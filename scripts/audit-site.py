#!/usr/bin/env python3
"""Public sitemap/HTML audit or static build audit; no auth, writes or query URLs."""
import argparse, csv, json, re, subprocess, tempfile, time
import xml.etree.ElementTree as ET
from collections import Counter, deque
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ORIGIN = 'https://amralaa.site'
PARSER = argparse.ArgumentParser()
PARSER.add_argument('--dist', type=Path)
PARSER.add_argument('--output', required=True, type=Path)
PARSER.add_argument('--workers', default=4, type=int)
ARGS = PARSER.parse_args()
OUT = ARGS.output
OUT.mkdir(parents=True, exist_ok=True)

def route(url):
    return urlsplit(url).path or '/'

def absolute(value, path='/'):
    return urljoin(ORIGIN + path, value)

def same(value):
    return urlsplit(value).netloc == urlsplit(ORIGIN).netloc

def fetch(path, head=False):
    if ARGS.dist:
        dest = ARGS.dist / unquote(path.lstrip('/'))
        if dest.is_dir(): dest /= 'index.html'
        if not dest.exists() and not Path(path).suffix:
            dest = ARGS.dist / unquote(path.strip('/')) / 'index.html'
        if not dest.is_file(): return {'code': 404, 'to': path, 'headers': {}, 'redirects': 0, 'text': ''}
        return {'code': 200, 'to': path, 'headers': {}, 'redirects': 0, 'text': '' if head else dest.read_text(errors='replace')}
    with tempfile.TemporaryDirectory() as t:
        h, b = Path(t)/'headers', Path(t)/'body'
        cmd = ['curl','-SsL','--proto','=https','--max-redirs','6','--connect-timeout','8','--max-time','20','-D',str(h),'-o',str(b),'-w','%{http_code}\t%{url_effective}\t%{num_redirects}',*(['-I'] if head else []),ORIGIN + path]
        result = subprocess.run(cmd, text=True, capture_output=True)
        parts = result.stdout.strip().split('\t')
        code, target, redirects = parts if len(parts)==3 else ('000', ORIGIN+path, '0')
        headers = {}
        if h.exists():
            for line in h.read_text(errors='replace').splitlines():
                if line.startswith('HTTP/'): headers = {}
                elif ':' in line:
                    k,v = line.split(':',1); headers[k.lower()]=v.strip()
        whitelist = ('content-type','cache-control','server','x-robots-tag','x-content-type-options','strict-transport-security','content-security-policy','referrer-policy','x-frame-options','content-language','content-encoding')
        # Retain only non-secret, audit-relevant response metadata.
        return {'code': int(code), 'to': target, 'redirects': int(redirects), 'headers': {k:headers[k] for k in whitelist if k in headers}, 'error':result.returncode or None, 'text':'' if head or not b.exists() else b.read_text(errors='replace')}

class Parse(HTMLParser):
    def __init__(self):
        super().__init__(); self.heading=''; self.buf=[]; self.title=''; self.meta={}; self.alts={}; self.can=''; self.lang=''; self.dir=''; self.h=[]; self.links=set(); self.imgs=[]; self.sources=set(); self.ids=set(); self.jsonld=[]; self.ld=False
    def handle_starttag(self,t,a):
        d=dict(a)
        if d.get('id'): self.ids.add(d['id'])
        if t=='html': self.lang=d.get('lang',''); self.dir=d.get('dir','')
        if t in ('title','h1','h2','h3','h4','h5','h6'): self.heading=t; self.buf=[]
        if t=='meta':
            k=d.get('name', d.get('property','')).lower()
            if k: self.meta[k]=d.get('content','')
        if t=='a' and d.get('href'): self.links.add(d['href'])
        if t=='link':
            if d.get('rel')=='canonical': self.can=d.get('href','')
            if d.get('rel')=='alternate' and d.get('hreflang'): self.alts[d['hreflang']]=d.get('href','')
            if d.get('rel') in ('stylesheet','icon','modulepreload') and d.get('href'): self.sources.add(d['href'])
        if t=='img': self.imgs.append((d.get('src',''),'alt' in d, 'width' in d and 'height' in d))
        if t=='script':
            if d.get('type')=='application/ld+json': self.ld=True; self.ldbuf=[]
            if d.get('src'): self.sources.add(d['src'])
    def handle_data(self,d):
        if self.heading:self.buf.append(d)
        if self.ld:self.ldbuf.append(d)
    def handle_endtag(self,t):
        if t==self.heading:
            text=' '.join(''.join(self.buf).split())
            if t=='title':self.title=text
            else:self.h.append((t,text))
            self.heading=''
        if t=='script' and self.ld:
            try:self.jsonld.append(json.loads(''.join(self.ldbuf)))
            except ValueError:self.jsonld.append({'@type':'INVALID JSON'})
            self.ld=False

def template(p):
    p=re.sub(r'^/ar(?=/)', '', p); u=p.strip('/').split('/')
    if p=='/':return 'Home'
    label={'learn': ['Courses','Course','Lesson'],'blog':['Blog','Article'],'build':['Practice hub','Practice track','Practice page'],'resources':['Resources','Resource'],'projects':['Projects','Case study']}.get(u[0])
    return label[min(len(u)-1,len(label)-1)] if label else u[0]

def robots_for(m, f):
    return ','.join([m.meta.get('robots',''),f['headers'].get('x-robots-tag','')]).strip(',')

def page(p):
    f=fetch(p); q=Parse()
    if f['text']: q.feed(f['text'])
    del f['text']
    return q,f

def sitemap():
    todo=['/sitemap-index.xml']; visited=set(); paths=set(); errors=[]
    while todo:
        p=todo.pop()
        if p in visited: continue
        visited.add(p)
        res=fetch(p)
        try: root=ET.fromstring(res['text'])
        except ET.ParseError: errors.append([p,res['code'],'Invalid XML']); continue
        locs=[x.text for x in root.findall('.//{*}loc') if x.text and same(x.text)]
        if root.tag.endswith('sitemapindex'): todo.extend(route(x) for x in locs)
        else: paths.update(route(x) for x in locs)
    return paths,errors

def candidate(h, p):
    if h.startswith(('mailto:','tel:','javascript:','data:')):return None
    u=absolute(h,p)
    if not same(u):return None
    r=route(u)
    if r.startswith('/auth/') or Path(r).suffix:return None
    return r

paths,sm_errors=sitemap()
routes=set(paths)
routes.update({'/','/ar/','/exams/','/ar/exams/','/account/','/ar/account/','/practice/','/ar/practice/','/admin/','/ar/admin/','/comments-admin/','/search/','/ar/search/'})
if ARGS.dist:
    routes.update({'/404.html', '/auth/callback/'})
    routes.update('/'+str(f.relative_to(ARGS.dist).parent).strip('.')+('/' if f.relative_to(ARGS.dist).parent != Path('.') else '') for f in ARGS.dist.rglob('index.html'))
results={}
with ThreadPoolExecutor(max_workers=ARGS.workers) as ex:
    for _ in range(4):
        todo=sorted(p for p in routes-results.keys() if p and (ARGS.dist or not p.startswith('/auth/')))
        if not todo:break
        print(f'Auditing {len(todo)} HTML targets...', flush=True)
        for p,res in zip(todo,ex.map(page,todo)):
            results[p]=res
            for h in res[0].links:
                dest=candidate(h,p)
                if dest:routes.add(dest)
edges={p:set() for p in results}; external=Counter(); missing_assets=[]; fragments=[]; links_missing=[]; static_distinct=set()
for p,(q,f) in results.items():
    for h in sorted(q.links):
        u=absolute(h,p); r=route(u); z=urlsplit(u)
        if z.scheme not in ('http','https'): continue
        if not same(u): external[z._replace(fragment='',query='').geturl()]+=1; continue
        if not r.startswith('/auth/') and r in results:
            edges[p].add(r)
            target=results[r]
            if target[1]['code']>=400 or target[1]['code']==0: links_missing.append([p,r,target[1]['code']])
            if z.fragment and unquote(z.fragment).lower() != 'top' and unquote(z.fragment) not in target[0].ids and target[1]['code']==200:fragments.append([p,r,unquote(z.fragment)])
        elif Path(r).suffix: static_distinct.add(r)
    for a in [u for u,_,_ in q.imgs]+list(q.sources):
        if a and same(absolute(a,p)):static_distinct.add(route(absolute(a,p)))
    for a in (q.meta.get('og:image'),q.meta.get('twitter:image')):
        if a and same(absolute(a,p)):static_distinct.add(route(absolute(a,p)))
assets={}
# Static build is exhaustive. On production, check representative and linked files,
# excluding bulk image downloads; production image visibility is sampled separately.
if ARGS.dist: asset_list=sorted(static_distinct)
else:
    basics=sorted(a for a in static_distinct if not a.startswith('/images/'))
    images=sorted(a for a in static_distinct if a.startswith('/images/'))[:30]
    asset_list=list(dict.fromkeys(basics[:70]+images))
with ThreadPoolExecutor(max_workers=ARGS.workers) as ex:
    for p,f in zip(asset_list,ex.map(lambda p:fetch(p,True),asset_list)):
        assets[p]={k:v for k,v in f.items() if k!='text'}
        if f['code']>=400 or f['code']==0:missing_assets.append([p,f['code']])
counts_title=Counter(q.title for p,(q,f) in results.items() if p in paths and q.title)
counts_descr=Counter(q.meta.get('description') for p,(q,f) in results.items() if p in paths and q.meta.get('description'))
levels={'/':0,'/ar/':0}; frontier=deque(levels)
while frontier:
    p=frontier.popleft()
    for k in edges.get(p,[]):
        if k not in levels:levels[k]=levels[p]+1; frontier.append(k)
rows=[]; schema=Counter()
for p,(q,f) in sorted(results.items()):
    issues=[]; included=p in paths; robots=robots_for(q,f)
    idx=f['code']==200 and 'noindex' not in robots.lower()
    expected='ar' if p.startswith('/ar/') else 'en'
    if f['code']!=200:issues.append('HTTP '+str(f['code']))
    if f['redirects']>1:issues.append('Redirect chain')
    if included and not idx:issues.append('Sitemap URL not indexable')
    if included and (not q.can or q.can!=ORIGIN+p):issues.append('Canonical missing or not self')
    if q.lang and q.lang!=expected:issues.append('Unexpected language')
    if q.dir and q.dir!=('rtl' if expected=='ar' else 'ltr'):issues.append('Unexpected direction')
    if not q.title and f['code']==200:issues.append('Missing title')
    if not q.meta.get('description') and included:issues.append('Missing description')
    if counts_title[q.title]>1:issues.append('Duplicate title')
    if counts_descr[q.meta.get('description')]>1:issues.append('Duplicate description')
    if f['code']==200 and sum(k=='h1' for k,t in q.h)!=1:issues.append('H1 count differs from 1')
    if any(not alt for _,alt,_ in q.imgs):issues.append('Image without alt attribute')
    hs=[]
    for lang,link in q.alts.items():
        dest=route(link); row=results.get(dest)
        if not same(link) or not row:hs.append(f'{lang}: target not audited')
        elif row[1]['code']!=200:hs.append(f'{lang}: target HTTP {row[1]["code"]}')
        elif lang in ('en','ar') and (row[0].lang!=lang or row[0].alts.get(q.lang)!=ORIGIN+p):hs.append(f'{lang}: invalid language or reciprocity')
        elif lang=='x-default' and link!=q.alts.get('en'): hs.append('x-default does not match English fallback')
    if q.alts and q.alts.get(q.lang)!=ORIGIN+p:hs.append('missing or wrong self entry')
    if hs:issues.append('Review hreflang')
    if included and p not in levels:issues.append('Unreachable from either home in graph')
    types=[]
    def collect(obj):
        if isinstance(obj,list):
            for entry in obj:collect(entry)
        elif isinstance(obj,dict):
            if '@graph' in obj:collect(obj['@graph'])
            t=obj.get('@type')
            if isinstance(t,list):types.extend(t)
            elif isinstance(t,str):types.append(t)
    collect(q.jsonld)
    schema.update(types)
    if 'INVALID JSON' in types:issues.append('Invalid JSON-LD')
    if p in ('/search/','/ar/search/') and included:issues.append('Internal search included in sitemap: review noindex')
    severity='P0' if included and (f['code']!=200 or not idx) else 'P1' if issues else ''
    action='Verify and correct confirmed public-indexing issue' if severity=='P0' else 'Review listed findings; keep intentional exclusions' if issues else 'Retain'
    rows.append([ORIGIN+p,template(p),q.lang or expected,f['code'],f['redirects'],q.can,'; '.join(hs) or ('OK, linked targets and reciprocal language verified' if q.alts else 'No alternates declared'),'Eligible by observed status/directives' if idx else 'Excluded or unavailable', 'Yes' if included else 'No',q.title,q.meta.get('description',''),q.dir,'; '.join(f'{l}={u}' for l,u in sorted(q.alts.items())),levels.get(p,''),robots,'; '.join(types),'; '.join(issues),severity,action,f['headers'].get('cache-control',''),sum(k=='h1' for k,t in q.h)])
with (OUT/'URL_AUDIT.csv').open('w',encoding='utf-8',newline='') as fp:
    w=csv.writer(fp);w.writerow(['URL','Page template','Language','HTTP status','Redirects','Canonical','Hreflang status','Indexability (not indexed status)','Sitemap inclusion','Title','Description','Direction','Alternates','Click depth','Robots','Structured data types','SEO findings','Severity','Recommended action','Cache control','H1 count']);w.writerows(rows)
for filename,headers,values in [('broken-links.csv',['source','target','status'],links_missing),('fragment-audit.csv',['source','target','fragment'],fragments),('external-references.csv',['URL without query/fragment','internal source count'],sorted(external.items())),('asset-checks.csv',['Path','status','redirects'],[[p,f['code'],f['redirects']] for p,f in sorted(assets.items())])]:
    with (OUT/filename).open('w',encoding='utf-8',newline='') as fp:
        w=csv.writer(fp);w.writerow(headers);w.writerows(values)
summary={'mode':'local' if ARGS.dist else 'public','sitemap_urls':len(paths),'sitemap_languages':Counter('ar' if p.startswith('/ar/') else 'en' for p in paths),'sitemap_errors':sm_errors,'audited_pages':len(results),'statuses':Counter(f['code'] for _,f in results.values()),'pages_with_hreflang':sum(bool(q.alts) for q,f in results.values()),'structured_types':schema,'linked_errors':links_missing,'fragment_count':len(fragments),'missing_assets':missing_assets,'assets_checked':len(assets),'external_inventory_count':len(external),'duplicate_titles':[s for s,c in counts_title.items() if c>1],'duplicate_descriptions':[s for s,c in counts_descr.items() if c>1],'sitemap_robots_or_status_exceptions':[r[0] for r in rows if r[8]=='Yes' and not r[7].startswith('Eligible')],'public_page_headers':{p:results[p][1]['headers'] for p in ('/','/ar/','/learn/','/account/','/exams/','/search/') if p in results}}
(OUT/'summary.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2))
print(json.dumps({k:v for k,v in summary.items() if k not in ('public_page_headers','linked_errors','missing_assets','duplicate_descriptions')},ensure_ascii=False,indent=2))
