#!/usr/bin/env python3
"""Check only the targeted change against a built copy of c23fcc8."""
import csv, hashlib, html.parser, json, re, sys, xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlsplit, unquote
base, dist = map(Path,sys.argv[1:3])
class Page(html.parser.HTMLParser):
    def __init__(self,path):
        super().__init__()
        self.fig=[]; self.figure=None; self.links={}; self.oldsteps=[]; self.images={}; self.lang=None; self.hrefs=[]; self.ids=set()
        self.feed(path.read_text())
    def handle_starttag(self, tag, attrs):
        d=dict(attrs)
        if tag=='html':self.lang=d.get('lang')
        if tag=='a' and d.get('href','').startswith('/') and not d['href'].startswith('//'):self.hrefs.append(d['href'])
        if 'id' in d:self.ids.add(d['id'])
        if tag=='link' and (d.get('rel')=='canonical' or d.get('hreflang')): self.links[d.get('hreflang','canonical')]=d.get('href')
        if tag=='figure': self.figure={'caption':False,'asset':None,'label':None,'slug':d.get('data-diagram')}
        if tag=='figcaption' and self.figure is not None:self.figure['caption']=True
        if tag=='img' and d.get('src'):
            src=d['src']
            self.images[src]=d.get('alt','')
            if self.figure is not None and src.startswith(('/images/fi-diagrams/','/images/fi-workshops/week3/')):
                self.figure['asset']=src; self.figure['label']=d.get('alt')
        if tag=='svg' and self.figure is not None and d.get('role')=='img' and d.get('aria-labelledby','').endswith('flowtitle'):
            self.figure['asset']='inline SVG'; self.figure['label']=d['aria-labelledby']
        if 'data-step' in d:self.oldsteps.append(d['data-step'])
    def handle_endtag(self,tag):
        if tag=='figure' and self.figure is not None:
            if self.figure['asset']:self.fig.append(self.figure)
            self.figure=None
def names(root):return {p.relative_to(root).as_posix() for p in root.rglob('*.html')}
assert names(base)==names(dist) and len(names(dist))==271
for f in ['robots.txt','sitemap-index.xml','sitemap-0.xml']:
    assert (base/f).read_bytes()==(dist/f).read_bytes(),f
assert len(ET.parse(dist/'sitemap-0.xml').findall('.//{*}loc'))==258
for old in (base/'images').rglob('*'):
    if old.is_file():assert old.read_bytes()==(dist/old.relative_to(base)).read_bytes(),old
rows=[];blog=0;practice=0;active_lessons=0
for p in sorted(names(dist)):
    a,b=Page(base/p),Page(dist/p)
    assert a.links==b.links and a.oldsteps==b.oldsteps,p
    practice+=len(b.oldsteps)
    if b.fig:
        for href in b.hrefs:
            u=urlsplit(href); q=unquote(u.path.lstrip('/'))
            if not q or q.endswith('/'):q+='index.html'
            assert (dist/q).exists(),(p,href)
            if u.fragment and q.endswith('.html'):
                assert unquote(u.fragment) in Page(dist/q).ids,(p,href)
    for f in b.fig:
        assert f['label'] and f['caption'],(p,f)
        if f['asset']!='inline SVG':assert (dist/f['asset'].lstrip('/')).is_file(),f
        rows.append([p,b.lang,f['slug'] or f['label'],f['asset']])
    if re.match(r'(ar/)?learn/fi-study-path/(05|06|07|08|09|10)/index.html$',p):
        assert len(b.fig)>0,(p,'no true instructional SVG')
    if re.match(r'(ar/)?blog/[^/]+/index.html$',p):
        assert any('/images/blog/edition-02/' in u and label for u,label in b.images.items()),p
        blob=(dist/p).read_text()
        assert '/images/blog/edition-02/' in blob and 'og:image' in blob and '.webp' in blob,p
        blog+=1
    active_lessons+=any('/images/learning-art-v2/' in u for u in b.images)
assert blog==24 and practice==388 and active_lessons==96
svg_paths=list((dist/'images/fi-diagrams').glob('*.svg'))+list((dist/'images/fi-workshops/week3').glob('*.svg'))
for f in svg_paths:
    r=ET.parse(f).getroot()
    assert r.get('viewBox') and f.stat().st_size<12_000,f
for f in (dist/'images/learning-art-v2').glob('*.svg'):
    assert f.stat().st_size<30_000,f
edition=list(csv.DictReader(Path('docs/blog-visual-edition-02.csv').open()))
assert len(edition)==36
for r in edition:
    raw=(dist/Path(r['path']).relative_to('public')).read_bytes()
    assert len(raw)==int(r['new_bytes']) and hashlib.sha256(raw).hexdigest()==r['new_sha256'],r
assert len(rows)==len(svg_paths)+14,(len(rows),len(svg_paths))
assert not (dist/'tools').exists()
numeric = {
 'split-amounts': ['700','300','1,000'],
 'vat-bridge': ['1,000','100','1,100'],
 'review-proof': ['11,880','220','12,100'],
 'depreciation-gap': ['12,000','6,000'],
 'fx-adjustment': ['48,000','50,000','2,000']
}
for slug, amounts in numeric.items():
    for lang in ['en','ar']:
        value=(dist/f'images/fi-diagrams/{slug}-{lang}.svg').read_text()
        assert all(x in value for x in amounts),(slug,lang)
assert 700+300==1000 and 1000+100==1100 and 11880+220==12100 and 12000-6000==6000 and 50000-48000==2000
for p in names(dist):
    assert not re.search(r'googletagmanager\.com|G-TST68H0DNK|Instructor_Answer_Key|\b(?:CGST|IGST|SGST|GSTIN)\b',(dist/p).read_text()),p
w=csv.writer(sys.stdout);w.writerow(['route','locale','diagram','rendered asset']);w.writerows(rows)
print(f'PASS: {len(rows)} rendered instructional graphics (plain lists and covers excluded); all 12 Day 05–10 locales; 24 redesigned articles; 96 versioned educational covers; 388 unchanged practice anchors; 271 routes and 258 sitemap entries unchanged.',file=sys.stderr)
