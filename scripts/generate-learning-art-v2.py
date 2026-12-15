#!/usr/bin/env python3
"""Generate the original decorative V2 learning covers. No network or dependencies."""
import hashlib, json
from pathlib import Path

DATA = {
'accounting-refresher':('balance','balance','liability'),
'asset-accounting-setup':('orbit','asset','gear'),
'asset-acquisition':('cards','invoice','asset'),
'bank-statements':('strata','bank','statement'),
'business-partner':('constellation','person','branch'),
'chart-of-accounts':('mosaic','tree','statement'),
'creating-gl-accounts':('cards','statement','plus'),
'currencies-and-exchange-rates':('orbit','currency','exchange'),
'customer-invoices':('paper','person','invoice'),
'depreciation-and-asset-year-end':('skyline','asset','clock'),
'document-splitting':('constellation','invoice','split'),
'document-types-and-number-ranges':('paper','invoice','series'),
'dunning':('skyline','bell','clock'),
'ecc-to-s4hana-finance-changes':('strata','server','grid'),
'fi-enterprise-structure':('constellation','building','tree'),
'fico-incidents-part-1':('paper','warning','search'),
'fico-incidents-part-2':('orbit','search','warning'),
'fico-one-page-cheat-sheet':('paper','grid','statement'),
'fico-submodule-guides':('mosaic','book','branch'),
'fico-tips-and-tricks':('mosaic','spark','gear'),
'field-status':('mosaic','toggle','lock'),
'first-journal-entry':('paper','plus','statement'),
'fiscal-year-and-posting-periods':('skyline','clock','grid'),
'gl-account-groups':('mosaic','branch','series'),
'house-banks':('cards','bank','building'),
'incoming-payments':('strata','receive','person'),
'journal-entries-cheat-sheet':('balance','statement','book'),
'learn-hub':('constellation','book','spark'),
'ledgers-and-universal-journal':('strata','grid','statement'),
'month-end-close':('skyline','lock','statement'),
'navigating-s4hana':('mosaic','compass','grid'),
'opening-balances':('balance','currency','plus'),
'outgoing-payments':('strata','send','bank'),
'park-and-post':('cards','clock','statement'),
'posting-keys':('balance','key','statement'),
'reconciliation-and-open-items':('balance','search','exchange'),
'recurring-entries':('orbit','repeat','invoice'),
'resources-library':('mosaic','book','grid'),
'reversals':('orbit','reverse','statement'),
'sap-co-controlling':('skyline','building','currency'),
'sap-fi-foundations':('constellation','building','statement'),
'sap-fi-subledgers-and-closing':('balance','statement','lock'),
'sap-joule-ai':('constellation','spark','lock'),
'tolerance-groups':('skyline','toggle','balance'),
'vendor-down-payments':('cards','send','clock'),
'vendor-invoices':('paper','invoice','building'),
'what-is-sap-fi':('constellation','currency','building'),
'year-end-close':('skyline','clock','lock')
}
FAMILIES = {
'mosaic':(1200,450,'#dce9db','#172e27','#377269','#ebbd64'),
'paper':(1200,510,'#f4e7ce','#482026','#a6464c','#efaa65'),
'orbit':(1200,440,'#1a1635','#f9ecdf','#c18de4','#f3b285'),
'skyline':(1200,420,'#122837','#f3efc9','#77c8bd','#e1a371'),
'balance':(1200,460,'#e4edf5','#302d61','#594e91','#d6a44f'),
'strata':(1200,430,'#133935','#e3fcdf','#74c3a3','#ebb361'),
'cards':(1200,480,'#eadff0','#432949','#985e9e','#e9b27a'),
'constellation':(1200,490,'#183057','#f4e9e3','#8fbfe2','#edb27e')
}
GLYPHS = {
'balance':'M10 30h80M50 24v54M28 82h44M22 33 8 61h28zM78 33 64 61h28z','liability':'M16 52h68M60 28l24 24-24 24M20 20h22m-22 65h22',
'asset':'M12 35l38-20 38 20v38L50 91 12 73zM12 35l38 20 38-20M50 55v36','gear':'M41 14h18l3 10 10 4 10-4 7 13-6 8v10l6 8-7 13-10-4-10 4-3 10H41l-3-10-10-4-10 4-7-13 6-8V45l-6-8 7-13 10 4 10-4zM61 50a11 11 0 1 0-22 0 11 11 0 1 0 22 0',
'invoice':'M23 12h43l12 12v64l-8-6-10 6-10-6-10 6-10-6-7 6zM36 37h29M36 52h29M36 68h15','bank':'M12 37h76L50 13zM18 82h64M26 44v28m16-28v28m16-28v28m16-28v28',
'statement':'M19 18h62v64H19zM19 36h62M40 36v46m19-46v46M19 59h62','person':'M65 29a15 15 0 1 1-30 0 15 15 0 1 1 30 0M20 82c0-36 60-36 60 0z',
'branch':'M50 18v64M50 37h22l13-13M50 63H28L15 76M44 18h12m23 6h12M9 76h12','tree':'M37 10h26v23H37zM50 33v19M15 52h70M15 52v20m35-20v20m35-20v20M5 72h20v17H5zM40 72h20v17H40zM75 72h20v17H75z',
'plus':'M50 15v70M15 50h70','currency':'M72 28H38c-22 0-22 22 0 22h24c22 0 22 22 0 22H28M50 15v70','exchange':'M14 34h69M70 20l15 14-15 14M86 66H17m13-14L15 66l15 14',
'clock':'M85 50a35 35 0 1 1-70 0 35 35 0 1 1 70 0M50 28v24l15 9','split':'M16 50h26l28-25h16M42 50l28 25h16m-14-62 14 12-14 12m0 26 14 12-14 12','series':'M15 21h70M15 50h70M15 79h70m-57-66v16m38 13v16m-19 13v16',
'bell':'M27 58c0-45 46-45 46 0l11 12H16zM40 80c5 14 15 14 20 0','grid':'M14 14h72v72H14zM14 38h72M14 62h72M38 14v72M62 14v72',
'server':'M17 18h66v24H17zm0 40h66v24H17zM25 30h8m-8 40h8','building':'M23 84V31l27-18 27 18v53zM40 84V66h20v18M37 37h8m10 0h8m-26 15h8m10 0h8',
'warning':'M50 13 92 84H8zM50 38v21m0 11v2','search':'M65 42a24 24 0 1 1-48 0 24 24 0 1 1 48 0m-6 18 25 25','book':'M50 28Q28 10 12 22v55q23-7 38 5 15-12 38-5V22q-16-12-38 6v54',
'spark':'M50 12q3 33 38 38-35 5-38 38-5-33-38-38 33-5 38-38z','toggle':'M32 27h36q18 0 18 23T68 73H32Q14 73 14 50t18-23zM73 50a12 12 0 1 1-24 0 12 12 0 1 1 24 0',
'lock':'M29 42V32a21 21 0 0 1 42 0v10M21 42h58v44H21zM50 59v10',
'receive':'M50 11v55m-22-20 22 21 22-21M12 66v20h76V66','send':'M50 66V11m-22 21 22-21 22 21M12 66v20h76V66',
'compass':'M86 50a36 36 0 1 1-72 0 36 36 0 1 1 72 0M68 32l-11 25-25 11 11-25z',
'key':'M45 35a17 17 0 1 1-34 0 17 17 0 1 1 34 0m-4 13 43 36m-22-20 10-11m0 20 10-11',
'repeat':'M77 33A31 31 0 0 0 22 40m40-14 17 9 6-18M23 67a31 31 0 0 0 55-7m-40 14-17-9-6 18',
'reverse':'M19 33h45c27 0 27 44 0 44H49M41 12 19 33l22 21'
}

def rect(x,y,w,h,c,r=0):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"/>'
def circle(x,y,r,c):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
def line(x,y,X,Y,c,n=4):
    return f'<path d="M{x} {y}L{X} {Y}" fill="none" stroke="{c}" stroke-width="{n}" stroke-linecap="round"/>'
def path(d,c):
    return f'<path d="{d}" fill="{c}"/>'
def symbol(code,x,y,z,c):
    return f'<svg x="{x}" y="{y}" width="{z}" height="{z}" viewBox="0 0 100 100"><path d="{GLYPHS[code]}" fill="none" stroke="{c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'

def cover(slug,f,a,b):
    w,h,bg,ink,m,x=FAMILIES[f]
    v=int(hashlib.sha256(slug.encode()).hexdigest()[:4],16)
    parts=[rect(0,0,w,h,bg)]
    if f=='mosaic':
        blocks=[(0,0,360,h,m),(375,0,355,190,ink),(375,205,355,h-205,x),(745,0,455,h,bg)]
        if v%2: blocks=[(w-X-W,Y,W,H,C) for X,Y,W,H,C in blocks]
        parts += [rect(X,Y,W,H,C,18) for X,Y,W,H,C in blocks]
        for i in range(3):
            parts += [circle(blocks[3][0]+75+i*145,100+(i%2)*125,38+12*i,x)]
        parts += [symbol(a,blocks[0][0]+65,94,230,bg),symbol(b,blocks[1][0]+110,20,150,bg),symbol(a,blocks[2][0]+210,260,85,ink)]
    elif f=='paper':
        cx=270+(v%3)*145
        parts += [path('M0 360L1200 245V510H0z',m),rect(cx+145,62,470,375,ink,18)]
        parts += [f'<g transform="rotate({-8-v%5} {cx+350} 260)">{rect(cx+80,48,530,412,bg,18)}{rect(cx+100,70,80,28,x,9)}'+''.join(line(cx+116,160+i*58,cx+552-i*25,160+i*58,m,3) for i in range(4))+symbol(a,cx+120,136,280,ink)+'</g>',circle(cx+580,350,108,x),symbol(b,cx+517,287,126,ink)]
    elif f=='orbit':
        cx=420+(v%3)*135
        parts += [f'<ellipse cx="{cx}" cy="220" rx="{r}" ry="{r//2}" transform="rotate({(-23 if v%2 else 23)} {cx} 220)" fill="none" stroke="{m}" stroke-opacity=".53" stroke-width="{4 if r==348 else 2}"/>' for r in (232,348,463,558)]
        parts += [circle(cx,220,143,ink),circle(cx+280,274,72,x),symbol(a,cx-102,118,204,bg),symbol(b,cx+236,230,88,bg),circle(cx-365,238,18,x)]
    elif f=='skyline':
        heights=[52+((v//(i+1)+i*43)%152) for i in range(11)]
        parts += [rect(38+i*104,h-y,84,y,m if i%2 else x,9) for i,y in enumerate(heights)]
        px=100+(v%3)*290
        parts += [rect(px,34,382,198,ink,26),symbol(a,px+25,51,160,bg),symbol(b,px+210,70,125,bg)]
        for i in range(4):
            parts += [circle(660+i*123 if px<400 else 100+i*115,91+(i%2)*32,11,x)]
    elif f=='balance':
        parts += [path(f'M0 0h{450+v%200}L{655+v%175} {h}H0z',ink),line(290,200,920,228,m,12)]
        for i,(X,Y,c,glyph) in enumerate([(301,203,bg,a),(890,225,ink,b)]):
            parts += [line(X,Y,X,Y+128,x,7),circle(X,Y-32,135,x if i==0 else m),symbol(glyph,X-88,Y-120,176,ink if i==0 else bg)]
        parts += [path('M550 423 610 232l60 191z',m),rect(236,338,130,19,m,8),rect(813,358,154,19,x,8)]
    elif f=='strata':
        reverse=v%2
        for i in range(4):
            sx=(i if not reverse else 3-i)*110
            y=62+i*91
            parts += [path(f'M{sx} {y}h{780-sx}l104 60H{sx+95}z',m if i%2 else x)]
            parts += [line(sx+136,y+24,sx+365,y+24,bg,7),line(sx+169,y+42,sx+476,y+42,bg,4)]
        parts += [rect(895,20,290,h-40,ink,25),symbol(a,910,34,248,bg),symbol(b,1000,278,110,bg)]
    elif f=='cards':
        parts += [circle(138,68,184,x),circle(1048,424,263,m),path('M0 160 1200 360v32L0 210z',ink)]
        for i,(X,Y,C,glyph) in enumerate([(221,51,ink,a),(653,93,bg,b)] if v%2 else [(653,51,ink,a),(221,93,bg,b)]):
            parts += [f'<g transform="rotate({8 if i else -9} {X+155} {Y+170})">{rect(X,Y,338,313,C,25)}{rect(X+32,Y+27,86,15,x,6)}{symbol(glyph,X+78,Y+86,190,m if i==0 else ink)}</g>']
    else:
        cx=500+v%225
        for i,(X,Y) in enumerate([(173,102),(222,355),(530,80),(886,128),(1012,332),(723,388)]):
            parts += [line(cx,245,X,Y,m,2 if i%2 else 4),circle(X,Y,35 if i%2 else 24,m)]
        parts += [circle(cx,245,124,ink),symbol(a,cx-89,156,178,bg),circle(175+(v%3)*27,315,92,x),symbol(b,118+(v%3)*27,258,114,bg)]
    return w,h,f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="presentation">{"".join(parts)}</svg>\n'

def main():
    root=Path(__file__).resolve().parent.parent
    index=root/'src/data/learning-art.json'
    base=json.loads(index.read_text())
    assert set(base)==set(DATA), set(base)^set(DATA)
    target=root/'public/images/learning-art-v2'
    target.mkdir(parents=True,exist_ok=True)
    assets={}
    for slug, old in base.items():
        old=old.replace('/learning-art-v2/','/learning-art/')
        w,h,svg=cover(slug,*DATA[slug])
        p=target/(slug+'.svg')
        p.write_text(svg,encoding='utf-8',newline='\n')
        url='/images/learning-art-v2/'+p.name
        base[slug]=url
        assets[url]=[w,h]
        raw=(root/'public'/old.lstrip('/')).read_bytes()
        print(f'{slug},{DATA[slug][0]},{len(raw)},{len(svg.encode())},{hashlib.sha256(raw).hexdigest()},{hashlib.sha256(svg.encode()).hexdigest()}')
    index.write_text(json.dumps(base,indent=2)+'\n')
    index.with_name('learning-art-dimensions.json').write_text(json.dumps(assets,separators=(',',':'))+'\n')

if __name__=='__main__':
    main()
