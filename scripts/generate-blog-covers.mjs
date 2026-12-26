
import {mkdirSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync as run} from 'node:child_process';
import {createHash} from 'node:crypto';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const rect=(x,y,w,h,c,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const path=(d,c='#72e6cf',w=6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const nodes=(arr)=>arr.map(([x,y,c])=>circle(x,y,14,c||T)).join('');
const arrows=(d)=>path(d);
const D='#183651', M='#3c6280', T='#72e6cf', Y='#f8c478', W='#edf7fb', B='#559deb';
const card=(x,y,w,h)=>rect(x,y,w,h,D,17);
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const check=(x,y)=>path(`M${x} ${y}l12 12 24 -26`,T,7);
const list=(x,y,n)=>repeat(n,i=>rect(x,y+i*29,100+i%2*35,6,M,3));
const tx=[
['universal-journal-acdoca','Unified line-item grid','شبكة بنود موحّدة لدفتر اليومية العام',()=>card(75,54,650,280)+repeat(6,i=>rect(102,83+i*38,590,26,i===3?'#224e5b':'#23445e',4)+repeat(6,j=>rect(118+j*96,94+i*38,28+j%3*11,5,i===3?T:B,2)))],
['customers-and-vendors-became-business-partners','One root, two partner roles','Business partner واحد تتفرع منه أدوار العميل والمورّد',()=>arrows('M400 179v37H220v39 M400 216h180v39')+circle(400,117,70,M)+circle(400,104,21,W)+rect(370,136,60,22,W,10)+card(140,255,160,78)+card(500,255,160,78)+rect(179,283,82,18,B)+rect(539,283,82,18,Y)],
['leading-and-non-leading-ledgers','Two ledger tracks from one entry','قيد واحد يتفرّع إلى دفتر رئيسي وآخر غير رئيسي',()=>circle(95,195,26,W)+arrows('M123 195h90V108h465l-24-18 M678 108l-24 18')+path('M213 195v87h465l-24-18 M678 282l-24 18',Y)+repeat(4,i=>circle(282+i*100,108,15,T)+circle(310+i*93,282,15,Y))],
['document-splitting-explained','Journal divided into segments','قيد محاسبي مقسّم إلى قطاعات متوازنة',()=>card(82,83,255,225)+rect(106,111,205,20,B)+rect(106,151,205,35,T)+rect(106,195,205,35,Y)+rect(106,239,205,35,'#bd97fc')+arrows('M357 169h40v-65h62 M357 213h102 M357 256h40v65h62')+repeat(3,i=>card(480,69+i*109,230,70)+rect(503,92+i*109,178,20,[T,Y,'#bd97fc'][i]))],
['gr-ir-clearing','Three-way match around a clearing hub','مطابقة ثلاثية حول حساب تسوية الاستلام والفاتورة',()=>path('M400 70L183 309h434L400 70 M400 70v139m-217 100l217-100 217 100',M,8)+circle(400,209,48,T)+path('M381 208l14 14 26-28',D,8)+[[400,70,Y],[183,309,B],[617,309,W]].map(([x,y,c])=>card(x-38,y-26,76,52)+rect(x-23,y-12,46,24,c,5)).join('')],
['open-item-management-on-gl-accounts','Open items progress to clearing','Open items تنتقل من التسجيل إلى التسوية',()=>arrows('M248 196h90m110 0h90m-214-12 14 12-14 12m200-24 14 12-14 12')+card(77,104,170,184)+card(330,104,170,184)+card(560,104,170,184)+list(100,148,4)+repeat(3,i=>circle(415,155+i*38,10,i===2?T:Y))+circle(645,196,54,M)+check(625,197)],
['month-end-close-checklist','Period-end checklist and calendar','قائمة تحقق وتقويم للإقفال الشهري',()=>card(130,73,310,251)+repeat(4,i=>check(155,116+i*51)+rect(208,105+i*51,194-i*15,11,M,5))+card(501,106,163,187)+rect(521,140,123,27,B,5)+repeat(9,i=>rect(521+i%3*43,187+Math.floor(i/3)*24,33,15,i===8?Y:M,3))+path('M535 93v36m95-36v36',W)],
['new-asset-accounting','Asset acquisition, depreciation and retirement','دورة الأصل من الاقتناء والاستهلاك إلى الاستبعاد',()=>path('M175 270H661M175 270V109',M,5)+path('M207 263v-102h115v26h101v24h101v23h100v31',T,8)+nodes([[207,160,Y],[421,211,B],[624,264,Y]])+path('M207 116V74m-14 15l14-15 14 15M624 297v37m-14-15 14 15 14-15',Y)],
['sap-gui-vs-fiori-for-finance','Transaction list versus role tiles','مقارنة بين قائمة المعاملات وبطاقات المهام حسب الدور',()=>card(78,91,308,217)+card(414,91,308,217)+rect(94,108,276,23,B,5)+rect(430,108,276,23,T,5)+repeat(6,i=>rect(100,148+i*24,55,8,M,3)+rect(171,148+i*24,179,8,i%2?B:M,3))+repeat(6,i=>rect(438+i%3*86,151+Math.floor(i/3)*67,71,55,[M,'#295c6b','#5e5278'][i%3],5))],
['greenfield-brownfield-selective','Three transformation paths diverge','ثلاثة مسارات للتحوّل: جديد وتحويل وانتقائي',()=>circle(118,195,25,W)+path('M145 195h100Q315 195 366 109t214-51',T,8)+path('M145 195h435',Y,8)+path('M145 195h100Q315 195 366 281t214 51',B,8)+nodes([[580,58,T],[580,195,Y],[580,332,B]])+rect(614,37,78,42,T)+rect(614,174,78,42,Y)+rect(614,311,78,42,B)],
['master-data-across-companies','Shared master with local company branches','Master data مشتركة وفروع خاصة بالـ Company codes',()=>card(291,52,218,96)+rect(315,72,170,15,T)+rect(315,106,120,12,M)+path('M400 151v54H184v63m216-63v63m0-63h216v63',T)+repeat(3,i=>card(100+216*i,262,168,81)+rect(123+216*i,282,122,14,[B,T,Y][i])+rect(123+216*i,309,73,8,M))],
['accountant-to-sap-fi-consultant','Journey from accounting to configuration','مسار انتقال المحاسب إلى الاستشارات وتهيئة النظام',()=>path('M96 316h129v-68h140v-70h145v-73h167m-23-23 23 23-23 23',T,9)+nodes([[126,316,Y],[278,248,B],[420,178,Y],[570,105,W]])+card(98,212,85,68)+rect(115,229,49,8,B)+rect(115,249,38,8,M)+card(537,145,80,63)+repeat(3,i=>path(`M554 ${161+i*15}h45`,M,4)+circle(565+i*8,161+i*15,5,Y))]
];
const dir='public/images/blog', source='design/blog-covers', docs='docs/blog-visual-matrix.csv';
mkdirSync(source,{recursive:true});
const digest=(b)=>createHash('sha256').update(b).digest('hex');
const csv=(xs)=>xs.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',');
const rows=[csv(['page','slug','topic','image brief','role','asset','old bytes','new bytes','old SHA256','new SHA256','alt en','alt ar','source/license','QA'])];
const index=JSON.parse(readFileSync('src/lib/blog-tiles.json'));
const scratch=mkdtempSync(join(tmpdir(),'v12-blog-render-'));
try {
for(const [i,[slug,concept,altAr,draw]] of tx.entries()){
 const altEn=concept+'.', ix=String(i+1).padStart(2,'0'), svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><linearGradient id="ink" x2="1" y2="1"><stop stop-color="#142d48"/><stop offset="1" stop-color="#0a1829"/></linearGradient><pattern id="dots" width="25" height="25" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1" fill="#608fb0" opacity=".25"/></pattern></defs><rect width="1200" height="630" fill="url(#ink)"/><rect x="30" y="30" width="1140" height="570" rx="20" fill="url(#dots)" stroke="#2e5170" stroke-width="2"/><path d="M67 104V69h35m996 0h35v35M67 526v35h35m996 0h35v-35" fill="none" stroke="#72e6cf" stroke-width="3"/><g transform="translate(120 75) scale(1.2)">${draw()}</g><path d="M117 552h966" stroke="#365a73" stroke-width="2"/><circle cx="121" cy="574" r="3" fill="#72e6cf"/><text x="138" y="580" fill="#adc4d6" font-family="DejaVu Sans,sans-serif" font-size="16" letter-spacing="3">FINANCE FIELD NOTES</text><text x="1080" y="580" text-anchor="end" fill="#adc4d6" font-family="DejaVu Sans,sans-serif" font-size="16" letter-spacing="3">${ix} / 12</text></svg>`;
 const src=source+'/'+slug+'.svg', png=join(scratch,ix+'.png');
 writeFileSync(src,svg+'\n');
 run('inkscape',[src,'--export-filename='+png],{stdio:'pipe'});
 const outputs=['.jpg','.webp','-1200.webp'].map(suffix=>dir+'/v12/'+slug+'-cover'+suffix);
 const definitions=[['JPEG fallback / OG / JSON-LD',1200,630,86],['768w WebP card',768,403,82],['1200w WebP article and card',1200,630,84]];
 mkdirSync(dir+'/v12',{recursive:true});
 for(const [n,[,w,h,q]] of definitions.entries()){
  run('convert',[png,'-strip','-resize',w+'x'+h+'!','-quality',String(q),outputs[n]]);
 }
 for(const ar of [false,true]){
  const b=(ar?'ar-':'')+slug+'-cover';
  const oldNames=[dir+'/'+b+'.jpg',dir+'/tiles/'+b+'.webp',null];
  const md='src/content/blog/'+(ar?'ar/':'')+slug+'.md';
  const before=readFileSync(md,'utf8');
  if(!/^coverAlt:.*$/m.test(before)) throw Error(md+' missing coverAlt');
  writeFileSync(md,before.replace(/^coverAlt:.*$/m,'coverAlt: '+JSON.stringify(ar?altAr:altEn)));
  index['/'+oldNames[0].slice(7)]= {small:'/'+outputs[1].slice(7),full:'/'+outputs[2].slice(7),jpeg:'/'+outputs[0].slice(7)};
  for(const [n,[role,w,h]] of definitions.entries()){
   const file=outputs[n];
   const old=oldNames[n] ? readFileSync(oldNames[n]) : null;
   const after=readFileSync(file), size=run('identify',['-format','%wx%h',file],{encoding:'utf8'});
   if(size!==w+'x'+h||after.length>180*1024) throw Error(file+' invalid asset '+size);
   rows.push(csv([(ar?'/ar':'')+'/blog/'+slug+'/',slug,concept,'Distinct technical vector composition; shared neutral art with localized alt',role,file,old?.length??0,after.length,old?digest(old):'',digest(after),altEn,altAr,'Original repository-authored SVG; no external assets',size+'; decoded; byte budget passed']));
  }
 }
}
writeFileSync('src/lib/blog-tiles.json',JSON.stringify(index,null,2)+'\n');
writeFileSync(docs,rows.join('\n')+'\n');
} finally { rmSync(scratch,{recursive:true,force:true}); }
