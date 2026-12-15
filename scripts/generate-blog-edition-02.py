from pathlib import Path
import hashlib, json, csv, re, tempfile, subprocess
ROOT=Path('public/images/blog/edition-02')
DESIGN=Path('design/blog-covers-edition-02')
MATRIX=Path('docs/blog-visual-edition-02.csv')
ROOT.mkdir(parents=True, exist_ok=True); DESIGN.mkdir(parents=True, exist_ok=True)

def box(x,y,w,h,c,r=0):
 return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"/>'
def ring(x,y,r,c,stroke=None,w=3):
 return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"'+(f' stroke="{stroke}" stroke-width="{w}"' if stroke else '')+'/>'
def line(d,c,w=5,fill='none'):
 return f'<path d="{d}" fill="{fill}" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def dots(points,c,r=6):
 return ''.join(ring(x,y,r,c) for x,y in points)
def group(a,t):
 return f'<g transform="{t}">{a}</g>'
def rule(x,y,c):
 return box(x,y,75,8,c,4)+box(x+88,y,48,8,c,4)
def doc(x,y,c,accent):
 return box(x,y,166,198,c,13)+rule(x+16,y+49,accent)+rule(x+16,y+84,accent)+box(x+16,y+130,82,8,accent,4)

art={}
def put(slug, name,bg,body):
 art[slug]=(name,bg,body)

put('universal-journal-acdoca','Unified line items / offset data slabs','#151640',
 line('M0 630L1200 83V630Z','#201f55',0,'#201f55')+
 dots([(x,y) for x in range(60,1170,35) for y in (53,577)],'#45447b',2)+
 group(''.join(box(0,i*37,734,28,'#6257d6' if i==3 else '#322a77',4)+''.join(box(16+j*121,i*37+10,58,8,'#ede9ff' if i==3 else '#9d91ee',4) for j in range(6)) for i in range(6)), 'translate(235 196) skewX(-18)')+
 line('M134 448h740m-762 36h741m-761 34h740','#7164ed',4)+ring(1020,155,68,'#e2d9ff')+ring(1020,155,27,'#6257d6'))
put('customers-and-vendors-became-business-partners','Single-root role orbits','#eae9ff',
 ring(600,315,272,'#d4d2fb')+ring(600,315,223,'none','#6050af',4)+
 line('M324 315h550M600 87v459','#887ddd',2)+
 ring(600,315,132,'#463792')+ring(600,278,42,'#fff3d9')+box(535,334,130,49,'#fff3d9',24)+
 ring(306,315,76,'#ffbd7f')+ring(894,315,76,'#b9e9d2')+
 line('M271 314l22 22 48-45m521 24l22 22 48-45','#402f65',10)+
 dots([(600,88),(600,539)],'#6555b5',9))
put('leading-and-non-leading-ledgers','Parallel ledgers / diverging ribbons','#143d42',
 line('M0 490H1200V630H0Z','#102f36',0,'#102f36')+
 line('M105 332h228q85 0 143-80t153-82h402l-52-45m52 45-52 45','#91f3ca',18)+
 line('M105 332h228q85 0 143 80t153 82h402l-52-45m52 45-52 45','#edd182',18)+
 ring(105,332,51,'#e7f2de')+
 dots([(684,170),(800,170),(916,170)],'#143d42',9)+
 dots([(684,494),(800,494),(916,494)],'#143d42',9))
put('document-splitting-explained','Segment journal / exploded paper layers','#fff1dd',
 line('M0 0h380L160 630H0Z','#f9d3ae',0,'#f9d3ae')+
 group(doc(0,0,'#173f49','#bee6d1'),'translate(236 195) rotate(-12) scale(1.35)')+
 line('M458 322h80l72-163h167M524 322h253m-249 0 82 164h167','#426565',7)+
 ''.join(box(775,114+i*165,257,86,c,12)+rule(813,151+i*165,'#273b3f') for i,c in enumerate(['#ffb873','#8dd5b6','#b1c8ff']))+
 dots([(538,322),(777,160),(777,322),(777,486)],'#355765',11))
put('gr-ir-clearing','Three-way matching / triangular documents','#192f58',
 line('M156 525l448-405 438 405Z','#78b7f3',4,'#244678')+
 ring(601,378,92,'#f2cc6b')+
 line('M557 378l35 36 57-64','#192f58',14)+
 ''.join(group(doc(0,0,'#e4effa',c),f'translate({x} {y}) scale(.53)') for x,y,c in [(558,64,'#4b85c7'),(117,476,'#569c8b'),(998,476,'#b98a39')])+
 dots([(409,291),(803,291),(399,525),(801,525)],'#78b7f3',10))
put('open-item-management-on-gl-accounts','Open-item workflow / ticket punch card','#edf1ef',
 box(0,130,1200,380,'#c5ded2')+
 ''.join(box(135+i*248,187,189,250,c,28)+ring(230+i*248,187,22,'#c5ded2')+ring(230+i*248,437,22,'#c5ded2') for i,c in enumerate(['#3e6b62','#2e564f','#244742','#183c34']))+
 ''.join(line(f'M{311+i*248} 314h83m-20-19 20 19-20 19','#ebae55',9) for i in range(3))+
 ring(230,312,38,'none','#e7f2dd',8)+box(431,300,90,24,'#e7f2dd',12)+
 ring(726,312,37,'#ebae55')+line('M952 314l18 18 36-42','#e7f2dd',12))
put('month-end-close-checklist','Period close / ring-bound calendar','#f5dfc2',
 ring(891,301,266,'#f7c68e')+ring(891,301,218,'#f9d6aa')+
 group(box(0,0,392,399,'#fff0dc',25)+box(0,0,392,96,'#b5473f',25)+
 ''.join(box(52+i*87,129+j*70,52,45,'#efc8a3' if (i,j)!=(3,2) else '#83ac92',8) for i in range(4) for j in range(3))+
 line('M320 286l13 13 22-24','#234b3c',6)+line('M90 -20v60m213-60v60','#342947',16),'translate(591 114) rotate(-6 196 199)')+
 ''.join(ring(170,209+i*89,20,'#ab5148')+line(f'M162 {208+i*89}l6 7 13-15','#fff0dd',4)+box(209,204+i*89,216-i*28,10,'#ad7e68',4) for i in range(3)))
put('new-asset-accounting','Asset value lifecycle / contour chart','#2b233a',
 ''.join(line(f'M0 {560-i*62} Q320 {380-i*43} 590 {540-i*64}T1200 {443-i*55}','#51405f',2) for i in range(7))+
 line('M130 110v420h930M147 480V183h228v60h190v69h190v58h190v76','#cbb2f3',7)+
 line('M148 183h227v60h190v69h190v58h190v76','#8ae0c8',17)+
 dots([(148,183),(565,312),(945,446)],'#f5c489',14)+ring(147,120,28,'#f5c489')+
 line('M134 120h26m-13-13v26','#432d50',5))
put('sap-gui-vs-fiori-for-finance','Transaction list versus app tile architecture','#f4f5f0',
 line('M634 0h566v630H540Z','#173747',0,'#173747')+
 group(box(0,0,433,342,'#e3eae6',14)+box(0,0,433,66,'#304855',14)+dots([(26,31),(52,31),(78,31)],'#c7e6d6',5)+
 ''.join(box(32,103+i*37,75,9,'#6d9893',4)+box(128,103+i*37,267-i%2*31,9,'#90ada7',4) for i in range(6)), 'translate(89 144)')+
 ''.join(box(668+i*155,170+j*153,130,123,c,19)+ring(698+i*155,202+j*153,9,'#1a3a4d')+box(690+i*155,266+j*153,53,7,'#1a3a4d',3) for (i,j,c) in [(0,0,'#a5c3ff'),(1,0,'#7ac3a6'),(2,0,'#f7be7c'),(0,1,'#d0d3f9'),(1,1,'#f8d5a1'),(2,1,'#83c1d0')]))
put('greenfield-brownfield-selective','Transformation paths / branching landscape','#283d2c',
 line('M0 523l278-248 180 132 173-232 309 301 260-237v391H0Z','#5a7142',0,'#5a7142')+
 line('M0 608l276-207 170 89 255-172 278 212 221-145v245H0Z','#789251',0,'#789251')+
 line('M96 567Q410 518 521 397T990 105','#d4ed88',13)+
 line('M96 567Q338 449 525 408T1091 310','#f3c875',11)+
 line('M96 567Q338 552 530 458T1100 498','#ade3e0',10)+
 dots([(990,105),(1091,310),(1100,498)],'#fff4c8',12))
put('master-data-across-companies','Shared master / radial company map','#1b3952',
 ring(600,318,252,'none','#45728d',2)+ring(600,318,191,'none','#59959f',2)+
 line('M600 318l-174-181m174 181 173-181M600 318 348 319m252-1 252 1m-252-1-174 182m174-182 173 182','#7dc2be',5)+
 ''.join(ring(x,y,50,'#2c5a70','#9be1cc')+box(x-24,y-12,48,8,'#c9f2dd',4)+box(x-19,y+4,38,7,'#8ed0c2',3) for x,y in [(426,137),(773,137),(348,319),(852,319),(426,500),(773,500)])+
 ring(600,318,105,'#9be1cc')+box(537,263,126,110,'#28536a',18)+rule(533,306,'#9be1cc'))
put('accountant-to-sap-fi-consultant','Career transition / architectural steps','#252044',
 ring(949,181,140,'#e8a971')+
 line('M0 521h249V392h219V282h242V162h298v468H0Z','#49376b',0,'#49376b')+
 line('M119 521h130V392h219V282h242V162h298','#f0ca9b',7)+
 dots([(145,521),(360,392),(575,282),(800,162)],'#f2bc89',12)+
 group(doc(0,0,'#a69acf','#3d2f55'),'translate(159 361) scale(.42)')+
 box(744,265,155,91,'#6a588d',12)+line('M775 325l27-34 23 22 40-29','#e8a971',5))

registry=Path('src/lib/blog-tiles.json')
data=json.loads(registry.read_text())
keys={}
for path in data:
 slug=Path(path).stem.removesuffix('-cover').removeprefix('ar-')
 keys.setdefault(slug,[]).append(path)
if set(keys)!=set(art) or any(len(group)!=2 for group in keys.values()):
 raise RuntimeError('Registry no longer has precisely two routes per covered topic')
matrix=[]
digest=lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
with tempfile.TemporaryDirectory(prefix='blog-covers-edition-02-') as d:
 for slug,(brief,bg,body) in art.items():
  src=DESIGN/(slug+'.svg')
  src.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">{box(0,0,1200,630,bg)}{body}</svg>\n')
  png=Path(d)/(slug+'.png')
  subprocess.run(['inkscape',str(src),'--export-filename='+str(png)],check=True,capture_output=True)
  variants={}
  for label,suffix,width,height,quality,budget in [('small','.webp',768,403,82,65_000),('full','-1200.webp',1200,630,84,100_000),('jpeg','.jpg',1200,630,86,145_000)]:
   path=ROOT/(slug+'-cover'+suffix)
   subprocess.run(['convert',str(png),'-strip','-resize',f'{width}x{height}!','-quality',str(quality),str(path)],check=True)
   size=subprocess.check_output(['identify','-format','%wx%h',str(path)],text=True)
   if size!=f'{width}x{height}' or path.stat().st_size>budget:
    raise RuntimeError(f'{path}: invalid dimensions or over budget')
   variants[label]='/'+str(path.relative_to('public'))
   prior=Path('public/images/blog/v12')/path.name
   matrix.append([slug,brief,label,str(path),size,prior.stat().st_size if prior.exists() else '',path.stat().st_size,digest(prior) if prior.exists() else '',digest(path),'Original vector; decorative artwork; accessible labels remain in locale frontmatter'])
  for key in keys[slug]:
   data[key]=variants.copy()
registry.write_text(json.dumps(data,indent=2)+'\n')
with MATRIX.open('w',newline='') as f:
 out=csv.writer(f);out.writerow(['topic','concept','role','path','dimensions','prior_bytes','new_bytes','prior_sha256','new_sha256','provenance']);out.writerows(matrix)
