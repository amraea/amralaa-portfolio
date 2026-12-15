#!/usr/bin/env python3
"""Check only local artifacts. Usage: python scripts/verify-v12-review.py BASE_DIST CANDIDATE_DIST."""
import csv, hashlib, json, re, sys, xml.etree.ElementTree as ET
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

base, dist = (Path(p) for p in sys.argv[1:3])
def load(p): return json.loads(Path(p).read_text())
def read(p): return p.read_text(encoding='utf-8')
def fileset(d): return {p.relative_to(d).as_posix() for p in d.rglob('*.html')}
def urls(root):
    return {n.text for n in ET.parse(root/'sitemap-0.xml').findall('.//{*}loc')}
new = {'learn/fi-study-path/index.html', 'ar/learn/fi-study-path/index.html'}
assert fileset(dist) - fileset(base) == new and fileset(base) <= fileset(dist)
assert (base/'robots.txt').read_bytes() == (dist/'robots.txt').read_bytes()
assert (base/'sitemap-index.xml').read_bytes() == (dist/'sitemap-index.xml').read_bytes()
assert urls(dist)-urls(base)=={'https://amralaa.site/'+p.removesuffix('index.html') for p in new}
assert urls(base) <= urls(dist) and len(urls(dist)) == 226
assert not any('/search/' in u or '/account/' in u or '/admin/' in u for u in urls(dist))
class Page(HTMLParser):
    def __init__(self, s):
        super().__init__()
        self.links = {}
        self.notes = []
        self.ids = Counter()
        self.feed(s)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            self.ids[a['id']] += 1
        if tag == 'link' and a.get('rel') == 'canonical':
            self.links['canonical'] = a.get('href')
        if tag == 'link' and 'hreflang' in a:
            self.links[a['hreflang']] = a.get('href')
        if 'data-learning-status' in a:
            self.notes.append(a['data-learning-status'])
for p in fileset(base):
    assert Page(read(base/p)).links == Page(read(dist/p)).links, p
for p in new:
    actual = Page(read(dist/p)).links
    for l, prefix in [('en',''),('ar','ar/')]:
        assert actual[l]=='https://amralaa.site/'+prefix+'learn/fi-study-path/'
    assert actual['canonical']=='https://amralaa.site/'+p.removesuffix('index.html')
canonical = load('src/data/build-fi.json')
notes = load('src/data/build-fi-learning.json')
assert len(notes)==len(canonical['steps'])==194 and set(notes)=={s['id'] for s in canonical['steps']}
for step, note in notes.items():
    assert set(note)=={'ar','en'} and all(len(items)==3 and all(items) for items in note.values()), step
for phase in canonical['phases']:
    expected = [s['id'] for s in canonical['steps'] if s['phase']==phase['id']]
    for l in ['', 'ar/']:
        rel = l+'build/fi/'+phase['slug']+'/index.html'
        a, b = (read(d/rel) for d in [base,dist])
        assert re.findall('data-step="([^"]+)"', a) == re.findall('data-step="([^"]+)"', b) == expected
        page = Page(b)
        assert page.notes == ['tailored']*len(expected)
        assert all(page.ids[s]==1 for s in expected), rel
media=list(csv.DictReader(Path('docs/blog-visual-matrix.csv').open()))
assert len(media)==72 and len({r['page'] for r in media})==24
assert len({r['asset'] for r in media})==36
for r in media:
    p=dist/Path(r['asset']).relative_to('public')
    assert p.stat().st_size==int(r['new bytes']) and hashlib.sha256(p.read_bytes()).hexdigest()==r['new SHA256'], p
    article=read(dist/r['page'].lstrip('/')/'index.html')
    assert p.relative_to(dist).as_posix() in article and (p.suffix != '.jpg' or 'og:image' in article), p
    assert r['alt en'] and r['alt ar']
old_media = [p for p in (base/'images/blog').rglob('*') if p.is_file()]
for p in old_media:
    assert (dist/p.relative_to(base)).read_bytes()==p.read_bytes(), p
assert not (dist/'tools').exists() and not (dist/'docs').exists()
for p in dist.rglob('*.html'):
    html = read(p)
    assert not any(mark in html for mark in ['G-TST68H0DNK','googletagmanager.com','01_Soka_Master_Execution_Prompt','Instructor_Answer_Key']),p
print(f'PASS: {len(fileset(dist))} HTML routes; {len(urls(dist))} sitemap URLs, all old canonical/hreflang metadata unchanged.')
print('PASS: 194 tailored notes per language across 21 phases; exact existing step IDs and order unchanged.')
print(f'PASS: 24 blog article pages, 36 new images/72 localized role references; {len(old_media)} original blog files byte-for-byte unchanged.')
print('PASS: no new visible GA4 marker, private handoff marker or optimizer route.')
