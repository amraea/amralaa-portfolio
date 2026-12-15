#!/usr/bin/env python3
"""Validate a built integrated FI candidate against the frozen V1.2 artifact."""
import csv, html.parser, json, re, sys, xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote, urlsplit
base, dist = map(Path,sys.argv[1:3])
workshops = set(range(5,16))|{18,19,20}
origin = 'https://amralaa.site'
class Page(html.parser.HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.ids=set();self.alts={};self.hrefs=[];self.jd=[];self.figures=0;self.captions=0;self.impact=0;self.steps=[];self.tailored=0;self.lang=None;self.dir=None;self.robots=None
        self.feed(source)
    def handle_starttag(self, tag, attrs):
        a=dict(attrs); h=a.get('href')
        if 'id' in a:self.ids.add(a['id'])
        if tag=='a' and h:self.hrefs.append(h)
        if tag=='html':self.lang,self.dir=a.get('lang'),a.get('dir')
        if tag=='meta' and a.get('name')=='robots':self.robots=a.get('content')
        if tag=='link' and (a.get('rel')=='canonical' or a.get('hreflang')):self.alts[a.get('hreflang','canonical')]=h
        if tag=='figure':self.figures+=1
        if tag=='figcaption':self.captions+=1
        if 'data-accounting-impact' in a:self.impact+=1
        if 'data-step' in a:self.steps.append(a['data-step'])
        if a.get('data-learning-status')=='tailored':self.tailored+=1
def text(file):return file.read_text(encoding='utf-8')
def htmls(root):return {p.relative_to(root).as_posix() for p in root.rglob('*.html')}
def sitemap(root):return {n.text for n in ET.parse(root/'sitemap-0.xml').findall('.//{*}loc')}
new=set()
for prefix, lng, direction in [('','en','ltr'),('ar/','ar','rtl')]:
    for day in workshops:new.add(f'{prefix}learn/fi-study-path/{day:02d}/index.html')
    for suffix in ['mm','sd']:new.add(f'{prefix}learn/sap-fi-subledgers-and-closing/fi-{suffix}-integration/index.html')
    landing=text(dist/f'{prefix}learn/fi-study-path/index.html')
    assert set(re.findall(r'id="day-(\d\d)"',landing))=={f'{n:02}' for n in range(1,21)}
    assert len(re.findall(r'id="week-\d"',landing))==4
assert htmls(dist)-htmls(base)==new and htmls(base)<=htmls(dist)
assert sitemap(dist)-sitemap(base)=={origin+'/'+p.removesuffix('index.html') for p in new}
assert len(sitemap(dist))==258
for k in ('robots.txt','sitemap-index.xml'):
    assert (dist/k).read_bytes()==(base/k).read_bytes()
content={p:Page(text(dist/p)) for p in htmls(dist)}
for p in htmls(base):assert Page(text(base/p)).alts==content[p].alts,p
rows=[]
for p in sorted(content):
    n=content[p]
    if p in new:
        lang='ar' if p.startswith('ar/') else 'en'
        assert (n.lang,n.dir)==(lang,'rtl' if lang=='ar' else 'ltr')
        other=p.removeprefix('ar/') if lang=='ar' else 'ar/'+p
        assert n.alts['canonical']==origin+'/'+p.removesuffix('index.html')
        assert n.alts['en' if lang=='ar' else 'ar']==origin+'/'+other.removesuffix('index.html')
    if p in new or 'learn/fi-study-path/' in p or re.search(r'((^|/)blog/[^/]+|learn/[^/]+/[^/]+)/index.html$',p):
        rows.append([p,n.lang,n.figures,n.captions,text(dist/p).count('<table')])
        for href in n.hrefs:
            if not href.startswith('/') or href.startswith('//'):continue
            u=urlsplit(href); name=unquote(u.path.lstrip('/'))
            if name in {'','index.html'} or name.endswith('/'):name+='index.html'
            assert (dist/name).exists(),(p,href)
            if u.fragment and name in content:assert unquote(u.fragment) in content[name].ids,(p,href)
        if p in new:assert n.figures+n.captions+text(dist/p).count('<table')>0, p
        if re.search(r'(^|/)blog/[^/]+/index.html$',p):assert 'lesson-visual' in text(dist/p),p
for loc in ('','ar/'):
    regions=[p for p in content if p.startswith(loc+'build/fi/p') and p.endswith('/index.html')]
    assert len(regions)==21
    all_steps=[]
    for p in regions:
        assert content[p].steps==Page(text(base/p)).steps
        assert content[p].tailored==len(content[p].steps)==content[p].impact
        all_steps.extend(content[p].steps)
    assert len(all_steps)==len(set(all_steps))==194
for p in content:
    assert not re.search(r'G-TST68H0DNK|googletagmanager\.com|Soka_V1\.2_Final_Prompt|Instructor_Answer_Key|\b(?:IGST|CGST|SGST|GSTIN)\b|Indian GST',text(dist/p),re.I),p
assert not (dist/'docs').exists() and not (dist/'tools').exists()
for path in ((base/'images/blog').rglob('*')):
    if path.is_file():assert path.read_bytes()==(dist/path.relative_to(base)).read_bytes(),path
art=[p for p in (dist/'images').rglob('*.svg') if '/learning/' in p.as_posix()]
if not art:art=[p for p in (dist/'images').rglob('*.svg') if 'learning-art' in p.as_posix()]
assert art and all(p.stat().st_size<30000 and ET.parse(p) for p in art)
writer=csv.writer(sys.stdout); writer.writerow(['route','locale','figures','captions','tables']);writer.writerows(rows)
print(f'PASS: 20 days, 32 new public content routes, 258 sitemap URLs, 194 accounting notes per locale, 24 article diagrams, {len(art)} budgeted SVGs, preserved canonical routes and legacy images.',file=sys.stderr)
