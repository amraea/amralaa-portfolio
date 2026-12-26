import {mkdirSync,writeFileSync} from 'node:fs';
const root='public/images/fi-diagrams';
mkdirSync(root,{recursive:true});
const ink='#142c43', quiet='#435873', line='#486680', ok='#07695e', teal='#e3f5ef', warn='#fee9cb', blue='#e7effa', paper='#fff', rose='#f8e4e7';
const esc=x=>String(x).replace(/[&<>"]/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[v]));
const rect=(x,y,w,h,fill=paper,stroke=line,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const p=(d,c=line,arrow=true,dash=false)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round" ${dash?'stroke-dasharray="6 4"':''} ${arrow?'marker-end="url(#tip)"':''}/>`;
const txt=(x,y,lines,o={})=>(Array.isArray(lines)?lines:[lines]).map((s,i)=>`<text x="${x}" y="${y+i*(o.leading??21)}" font-size="${o.size??17}" fill="${o.fill??ink}" font-weight="${o.weight??600}" text-anchor="${o.anchor??'middle'}" ${o.rtl?'direction="rtl" unicode-bidi="plaintext"':''}>${esc(s)}</text>`).join('');
const block=(x,y,w,h,labels,fill=paper)=>rect(x,y,w,h,fill)+txt(x+w/2,y+h/2-(labels.length-1)*10+6,labels);
const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const diamond=(x,y,w,h,labels)=>`<path d="M${x},${y-h/2}l${w/2},${h/2}l${-w/2},${h/2}l${-w/2},${-h/2}Z" fill="${warn}" stroke="${line}" stroke-width="1.5"/>`+txt(x,y-(labels.length-1)*10+6,labels);
const board=(title,desc,h,content)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 ${h}" width="520" height="${h}" role="img" aria-labelledby="title desc" font-family="Segoe UI,Noto Sans Arabic,Arial,sans-serif"><title id="title">${esc(title)}</title><desc id="desc">${esc(desc)}</desc><defs><marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${line}"/></marker></defs>${rect(1,1,518,h-2,'#f8fafc','#8da4b7',16)}<rect x="16" y="17" width="488" height="45" rx="8" fill="${ink}"/>${txt(260,45,title,{size:20,fill:paper,weight:700})}${content}</svg>\n`;
const b=(a,x,y,w,h,en,ar,c)=>block(x,y,w,h,a?ar:en,c);
const tt=(a,x,y,en,ar,o)=>txt(x,y,a?ar:en,o);
const head=(a,en,ar)=>a?ar:en;
const designs={
 'organization':(a)=>[head(a,'Organization: the books and operating units','الهيكل: الدفاتر والوحدات التشغيلية'),320,
   p('M260 122V153')+p('M101 185H168',line,true,true)+p('M419 185H352',line,true,true)+p('M260 214V255')+
   b(a,170,78,180,44,['Company NIS'],['Company: NIS'],blue)+
   b(a,169,153,182,61,['Company code NIS1','Legal books'],['الـ Company code NIS1','الدفاتر القانونية'],teal)+
   b(a,14,151,86,67,['NICA','Chart'],['NICA','Chart of accounts'],paper)+b(a,420,151,86,67,['CO','Area'],['نطاق CO'],paper)+
   b(a,173,255,174,45,['Plant NP01'],['المصنع NP01'],paper)+tt(a,260,238,'Plant assignment','ربط المصنع',{size:14})],
 'posting-period':(a)=>[head(a,'One date, two different checks','تاريخ واحد وفحصين مختلفين'),368,
   p('M260 115V142')+p('M260 190V215')+p('M200 265H106V302')+p('M320 265H420V302')+
   b(a,158,77,204,38,['Posting date: 31 March'],['الـ Posting date: ٣١ مارس'],blue)+b(a,152,142,216,48,['Calendar FYV: period 3'],['سنة تقويمية: الفترة ٣'],teal)+
   diamond(260,249,240,68,a?['الفترة ٣ مفتوحة','للـ Account type؟']:['Period 3 open for','this account type?'])+
   tt(a,111,286,'No','لأ',{size:13})+tt(a,405,283,'Yes','أيوه',{size:13})+
   b(a,36,302,140,44,['Stop and check'],['وقّف وراجع'],rose)+b(a,347,302,146,44,['Other FI/CO gates'],['باقي ضوابط FI/CO'],teal)],
 'field-controls':(a)=>[head(a,'How a posting field becomes usable','إزاي حقل الترحيل يبقى متاح'),338,
   p('M124 138V167H260V192')+p('M396 138V167H260',line,false)+p('M260 244V277')+
   b(a,25,82,200,56,['Posting key','Debit/credit + type'],['Posting Key','مدين/دائن + نوع'],blue)+
   b(a,295,82,200,56,['G/L field status group','Required / optional / hidden'],['مجموعة حقول G/L','مطلوب / اختياري / مخفي'],teal)+
   b(a,138,192,244,52,['Combine applicable controls'],['اجمع الضوابط المنطبقة'],warn)+
   b(a,65,277,390,43,['Conflict? Review the intended field and both sources.'],['تعارض؟ راجع الحقل المقصود والإعدادين.'],paper)],
 'readiness':(a)=>[head(a,'A complete journal can still be blocked','القيد المتوازن ممكن يترفض'),268,
   p('M124 121H391')+p('M392 149V196H256')+p('M125 149V196H253')+
   b(a,33,91,181,57,['Accounting','8,000 Dr = 8,000 Cr'],['المحاسبة','مدين ٨٬٠٠٠ = دائن ٨٬٠٠٠'],teal)+
   b(a,304,91,181,57,['SAP controls','Period and assignments'],['ضوابط SAP','الفترة والتوزيعات'],blue)+
   b(a,102,190,316,52,['Both pass → simulate → record evidence'],['نجاح الفحصين ← محاكاة ← سجّل الدليل'],warn)],

};
// Decorated tabular cards share typography without forcing every diagram into a flowchart.
const journal=(x,y,w,rows,fill)=>rect(x,y,w,162,fill)+rows.map((r,i)=>txt(x+w/2,y+25+i*31,r,{size:i===3?14:16,weight:i===3?400:600})).join('')+
 `<path d="M${x+10} ${y+108}H${x+w-10}" stroke="${line}" stroke-dasharray="4 3"/>`;
designs['split-amounts']=(a)=>[head(a,'Document splitting: follow the 1,000','الـ Document splitting: تتبّع مبلغ ١٬٠٠٠'),345,
 b(a,18,82,145,40,['Entry view'],['Entry view'],blue)+b(a,196,82,145,40,['G/L: PC-A'],['عرض G/L: PC-A'],teal)+b(a,361,82,145,40,['G/L: PC-B'],['عرض G/L: PC-B'],warn)+
 journal(18,134,145,a?['مصروف A: 700','مصروف B: 300','مورد دائن: 1,000','صافي القيد = 0']:['Dr exp. A 700','Dr exp. B 300','Cr supplier 1,000','Net 0'],paper)+
 journal(196,134,145,a?['مصروف مدين 700','مورد دائن 700','','صافي A = 0']:['Dr expense 700','Cr supplier 700','','A net 0'],teal)+
 journal(361,134,145,a?['مصروف مدين 300','مورد دائن 300','','صافي B = 0']:['Dr expense 300','Cr supplier 300','','B net 0'],warn)+
 p('M165 210H194')+tt(a,260,325,'Illustrative split only if rule and characteristic apply.','تقسيم توضيحي بشرط انطباق القاعدة والبُعد.',{size:15})];
designs['validation-substitution']=(a)=>[head(a,'Derive a value or reject an entry?','نشتق قيمة ولا نرفض قيد؟'),320,
 p('M260 116V144M260 169H134V207M260 169H386V207')+
 b(a,157,77,206,39,['Eligible journal line'],['سطر قيد مؤهل'],blue)+diamond(260,158,190,51,a?['نوع الضابط؟']:['Which control?'])+
 b(a,27,207,214,65,['Substitution','Derive eligible assignment'],['Substitution','اشتقّ توزيع مسموح'],teal)+
 b(a,279,207,214,65,['Validation','Reject or warn by rule'],['Validation','ارفض أو نبّه حسب القاعدة'],warn)+
 tt(a,260,301,'Test matching, nonmatching and already-filled inputs.','اختبر المطابق وغير المطابق والحقل المعبّأ.',{size:15})];
designs['ledger-cross-company']=(a)=>[head(a,'Parallel ledgers ≠ cross-company entries','الليدجر الموازي غير القيود بين الشركات'),374,
 rect(22,82,476,103,blue)+tt(a,260,106,'One entity, different reporting views','شركة واحدة، عروض تقارير مختلفة')+
 p('M259 115V130M259 130H127V141M259 130H391V141')+b(a,41,142,170,32,['Leading ledger'],['Leading Ledger'],paper)+b(a,308,142,170,32,['Another valuation'],['تقييم تاني'],paper)+
 rect(22,201,476,147,teal)+tt(a,260,225,'Two entities, each journal balances','شركتين، كل قيد متوازن لوحده')+
 b(a,34,244,212,73,['A: Dr intercompany 600','Cr bank clearing 600'],['A: مدين بين الشركات 600','دائن وسيط البنك 600'],paper)+
 b(a,275,244,212,73,['B: Dr expense 600','Cr intercompany 600'],['B: مدين مصروف 600','دائن بين الشركات 600'],paper)+
 tt(a,260,337,'Reconcile the two references and counterparties.','طابق المراجع والأطراف بين الشركتين.',{size:14})];
designs['vat-bridge']=(a)=>[head(a,'VAT: the same gross, different expense','VAT: نفس الإجمالي، مصروف مختلف'),310,
 rect(37,87,446,42,blue)+tt(a,260,113,'1,000 net + 100 illustrative VAT = 1,100 due','صافي 1,000 + ضريبة 100 = مستحق 1,100')+
 p('M260 129V162H130V183M260 162H392V183')+
 b(a,24,183,218,100,['Recoverable','Dr Expense 1,000','Dr Input VAT 100','Cr Supplier 1,100'],['قابل للاسترداد','مدين مصروف 1,000','مدين ضريبة مدخلات 100','دائن مورد 1,100'],teal)+
 b(a,278,183,218,100,['Nonrecoverable','Dr Cost 1,100','Cr Supplier 1,100'],['غير قابل للاسترداد','مدين تكلفة 1,100','دائن مورد 1,100'],warn)];
designs['wht-timing']=(a)=>[head(a,'Withholding: when does liability arise?','WHT: الالتزام ينشأ إمتى؟'),343,
 tt(a,260,88,'Illustration: base 10,000 × 2% = 200','مثال: الأساس 10,000 × 2% = 200',{size:16})+
 p('M130 160V190')+p('M390 160V190')+
 b(a,25,111,210,49,['Invoice-time design'],['الخصم عند الفاتورة'],blue)+b(a,285,111,210,49,['Payment-time design'],['الخصم عند الدفع'],teal)+
 b(a,25,190,210,54,['Invoice: WHT payable 200'],['الفاتورة: مستحق WHT 200'],warn)+b(a,285,190,210,54,['Invoice: vendor 10,000'],['الفاتورة: مورد 10,000'],paper)+
 p('M130 244V265')+p('M390 244V265')+
 b(a,25,265,210,52,['Pay supplier 9,800','No second withholding'],['ادفع 9,800 للمورد','من غير خصم تاني'],paper)+
 b(a,285,265,210,52,['Pay 9,800 to supplier','Record WHT 200 now'],['ادفع 9,800 للمورد','أثبت الخصم 200 دلوقتي'],warn)];
designs['bp-cvi']=(a)=>[head(a,'One partner, different role views','شريك واحد بأدوار مختلفة'),329,
 p('M260 130V154H123V182M260 154H397V182')+
 b(a,149,77,222,53,['Business Partner','Central identity'],['Business Partner','هوية واحدة'],blue)+
 b(a,26,182,194,62,['FLVN00','Company-code supplier'],['FLVN00','مورد على مستوى الشركة'],teal)+
 b(a,300,182,194,62,['FLVN01','Purchasing-organization view'],['FLVN01','عرض على مستوى الشراء'],warn)+
 p('M123 244V266')+b(a,24,266,198,43,['Reconciliation + terms'],['حساب الرقابة + الشروط'],paper)+tt(a,390,274,['Extend only if needed.','CVI maps roles and groups.'],['مدّ الدور لو مطلوب.','CVI بيربط الأدوار والمجموعات.'],{size:15})];
designs['ap-run']=(a)=>[head(a,'AP: proposal, payment and settlement','الموردون: اقتراح ودفع وتسوية'),302,
 p('M130 135V177H254')+p('M390 135V177H266')+p('M260 225V248')+
 b(a,24,80,211,55,['Invoice due','5,000 less advance 1,500'],['فاتورة مستحقة','5,000 − مقدم 1,500'],blue)+
 b(a,285,80,211,55,['FBZP controls','Method, bank, company'],['ضوابط FBZP','طريقة وبنك وشركة'],teal)+
 b(a,151,173,218,52,['F110 proposal: no posting'],['اقتراح F110: مش قيد'],warn)+
 b(a,98,248,324,39,['Approve payment 3,500; match bank later.'],['اعتمد دفع 3,500؛ طابق البنك بعد كده.'],paper)];
designs['review-proof']=(a)=>[head(a,'Three amounts prove the supplier payout','تلات مبالغ يثبتوا تسوية المورد'),278,
 b(a,130,81,260,56,['Supplier payable: 12,100'],['إجمالي المورد: 12,100'],blue)+
 p('M260 137V160H130V188M260 160H391V188')+
 b(a,25,188,210,54,['Supplier paid: 11,880'],['نقدية المورد: 11,880'],teal)+
 b(a,285,188,210,54,['WHT payable: 220'],['WHT مستحق: 220'],warn)+
 tt(a,260,261,'11,880 + 220 = 12,100',{size:15})];
designs['depreciation-gap']=(a)=>[head(a,'Planned and posted depreciation','الـ Planned depreciation والمرحل'),331,
 tt(a,260,86,'Illustrative cumulative EGP','إجمالي تراكمي بالجنيه في مثال',{size:14})+
 p('M67 254V104M67 254H472',line,false)+p('M67 104H472M67 179H472',line,false,true)+
 txt(58,112,'12,000',{size:13,anchor:'end'})+txt(58,183,'6,000',{size:13,anchor:'end'})+txt(58,257,'0',{size:13,anchor:'end'})+
 p('M73 254L272 179L468 104',ok,false)+p('M73 254L272 179H468','#b05218',false,true)+
 dot(272,179,5,ok)+dot(468,104,5,ok)+dot(468,179,5,'#b05218')+
 tt(a,82,277,'Start','البداية',{size:13})+tt(a,272,277,'Midyear','منتصف السنة',{size:13})+tt(a,448,277,'Year end','نهاية السنة',{size:13})+
 tt(a,258,308,'Planned 12,000 · Posted 6,000 · Gap 6,000','مخطط 12,000 · مرحّل 6,000 · الفرق 6,000',{size:15})];
designs['co-receivers']=(a)=>[head(a,'Allocation moves cost, not external expense','التوزيع ينقل التكلفة، مش المصروف الخارجي'),280,
 rect(48,87,424,41,blue)+tt(a,260,113,'Utilities sender: 12,000','المرسل: خدمات 12,000')+
 p('M260 128V157H109V178M260 157H406V178')+
 rect(32,180,290,45,teal)+rect(323,180,167,45,warn)+tt(a,179,208,'Warehouse 75% = 9,000','المخزن 75% = 9,000')+tt(a,408,208,'25% = 3,000','25% = 3,000')+
 tt(a,260,255,'Distribution retains cost element; assessment uses its own.','Distribution بنفس العنصر؛ Assessment بعنصر مخصص.',{size:15})];
designs['ai-authority']=(a)=>[head(a,'An AI signal does not authorize a payment block','تنبيه الوكيل مش تصريح بوقف دفعة'),342,
 p('M260 126V153')+p('M200 207H119V262')+p('M320 207H405V262')+
 b(a,127,80,266,46,['Possible duplicate: read authorized fields'],['تكرار محتمل: اقرأ المصرح بس'],blue)+
 diamond(260,189,238,72,a?['فيه موافقة موثقة؟']:['Approval recorded?'])+
 tt(a,116,246,'No approval','مفيش موافقة',{size:14})+tt(a,404,246,'Authorized decision','قرار مفوض',{size:14})+
 b(a,39,262,160,55,['Stop; no state change'],['وقف؛ الحالة ما اتغيرتش'],rose)+b(a,324,262,162,55,['Execute in workflow','Verify actual result'],['نفّذ من المسار','وتحقق من النتيجة'],teal)];
designs['posting-events']=(a)=>[head(a,'Where FI entries begin','إمتى قيد FI يبدأ؟'),389,
 p('M138 138H190M328 138H381')+p('M138 231H190M328 231H381')+p('M138 324H190M328 324H381')+
 tt(a,35,94,'Buy','شراء',{size:14})+
 b(a,12,108,126,61,['PO','Usually no FI'],['طلب شراء','عادةً من غير FI'],blue)+b(a,191,108,137,61,['Valuated receipt','Inventory / GRIR'],['استلام مُقيّم','مخزون / GRIR'],teal)+b(a,382,108,126,61,['Invoice','GRIR / Vendor'],['فاتورة','GRIR / مورد'],paper)+
 tt(a,38,186,'Sell','بيع',{size:14})+
 b(a,12,201,126,61,['Sales order','Usually no FI'],['طلب بيع','عادةً من غير FI'],blue)+b(a,191,201,137,61,['Stock PGI','COGS / Inventory'],['خروج مخزون','تكلفة / مخزون'],teal)+b(a,382,201,126,61,['Billing','AR / Revenue'],['فوترة','عميل / إيراد'],paper)+
 tt(a,47,280,'Close','إقفال',{size:14})+
 b(a,12,294,126,61,['Reconcile','Evidence'],['مطابقة','دليل'],blue)+b(a,191,294,137,61,['Approved adjustment','Balanced journal'],['تعديل معتمد','قيد متوازن'],teal)+b(a,382,294,126,61,['Report','Verify ledger'],['تقارير','راجع الليدجر'],paper)+
 tt(a,260,374,'Illustrative standard flows; actual postings depend on design.','مسارات توضيحية؛ القيود الفعلية حسب التصميم.',{size:14})];
designs['gl-two-segments']=(a)=>[head(a,'Same account ID, different company settings','نفس الحساب بإعدادات مختلفة لكل شركة'),318,
 p('M260 134V170H131V206M260 170H392V206')+
 b(a,143,78,234,56,['Operating chart: account identity','Number, type and text'],['الـ Chart of accounts: هوية الحساب','الرقم والنوع والوصف'],blue)+
 b(a,27,206,209,64,['Company A extension','Field group, currency'],['امتداد الشركة A','الحقول والعملة'],teal)+
 b(a,286,206,208,64,['Company B extension','Verify controls separately'],['امتداد الشركة B','راجع ضوابطها لوحدها'],warn)+
 tt(a,260,295,'Account visible in chart does not prove company-code readiness.','ظهور الحساب في الدليل مش إثبات جاهزيته للشركة.',{size:14})];
designs['asset-config']=(a)=>[head(a,'Asset design: valuation and accounts meet','الأصول: التقييم والحسابات يتقابلوا'),370,
 p('M130 133V174')+p('M390 133V174')+p('M130 231V250H260V280M390 231V250H260')+
 b(a,25,80,210,53,['Chart of depreciation'],['Chart of depreciation'],blue)+b(a,285,80,210,53,['Asset class'],['Asset class'],blue)+
 b(a,25,174,210,57,['Areas and principles','Valuation and ledger'],['مناطق ومبادئ','تقييم وليدجر'],teal)+
 b(a,285,174,210,57,['Defaults and G/L key','Useful life / accounts'],['افتراضات ومفتاح G/L','عمر إنتاجي / حسابات'],warn)+
 b(a,104,280,312,52,['Asset master: verify terms, then simulate'],['بيانات الأصل: راجع الشروط ثم حاكي'],paper)+
 tt(a,260,352,'Configuration alone creates no FI journal.','الإعداد لوحده مش قيد FI.',{size:14})];
designs['close-dependencies']=(a)=>[head(a,'Closing: reconcile before sign-off','الإقفال: طابق قبل الاعتماد'),399,
 p('M260 126V149H130V180M260 149H390V180')+p('M130 237V257H260V280M390 237V257H260')+p('M260 333V348')+
 b(a,135,80,250,46,['Cutoff + books + owners'],['تاريخ القطع والدفاتر والمسؤولين'],blue)+
 b(a,20,180,220,57,['Subledger and bank','AP / AR / bank / GRIR'],['مطابقة الـ Subledger والبنك','AP / AR / Bank / GRIR'],teal)+
 b(a,280,180,220,57,['Adjustments and valuation','FX / accruals / assets'],['التعديلات والتقييم','عملة / استحقاق / أصول'],warn)+
 b(a,117,280,286,52,['Reconcile adjusted trial balance','Then approve statements'],['طابق الميزان بعد التعديل','ثم اعتمد القوائم'],blue)+
 b(a,152,349,216,32,['Authorized carryforward'],['ترحيل أرصدة مصرح بيه'],paper)];
designs['fx-adjustment']=(a)=>[head(a,'FX remeasurement is not settlement','تقييم العملة مش تحصيل'),318,
 p('M156 154H186M332 154H361')+p('M260 197V225')+
 b(a,10,112,146,84,['Booked receivable','USD 1,000 × 48','EGP 48,000'],['رصيد في الدفاتر','USD 1,000 × 48','EGP 48,000'],blue)+
 b(a,188,112,144,84,['Closing valuation','USD 1,000 × 50','EGP 50,000'],['تقييم الإقفال','USD 1,000 × 50','EGP 50,000'],teal)+
 b(a,362,112,148,84,['Difference','EGP 2,000','No cash received'],['الفرق','EGP 2,000','من غير تحصيل'],warn)+
 b(a,78,225,364,63,['Dr valuation adjustment 2,000','Cr unrealized FX gain 2,000'],['مدين تسوية تقييم 2,000','دائن مكسب غير محقق 2,000'],paper)];
for(const [slug,draw] of Object.entries(designs)) for(const locale of ['en','ar']){
 const [title,h,markup]=draw(locale==='ar');
 writeFileSync(`${root}/${slug}-${locale}.svg`,board(title,title,h,markup));
}
