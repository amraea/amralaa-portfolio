import { mkdirSync, writeFileSync } from 'node:fs';
const art={
'accounting-refresher':['balance','DEBIT','CREDIT','balance'],
'asset-accounting-setup':['tree','ASSET CLASS','VALUATION','plant'],
'asset-acquisition':['transfer','SUPPLIER','ASSET','plant'],
'bank-statements':['match','STATEMENT','OPEN ITEM','bank'],
'business-partner':['tree','PARTNER','ROLES','person'],
'chart-of-accounts':['tree','CHART','COMPANY CODES','book'],
'creating-gl-accounts':['contrast','CHART LEVEL','COMPANY LEVEL','book'],
'currencies-and-exchange-rates':['transfer','DOCUMENT','LOCAL CURRENCY','currency'],
'customer-invoices':['balance','CUSTOMER','REVENUE','person'],
'depreciation-and-asset-year-end':['decline','ASSET VALUE','YEAR-END','plant'],
'document-splitting':['tree','JOURNAL','SEGMENTS','file'],
'document-types-and-number-ranges':['transfer','DOCUMENT TYPE','NUMBER RANGE','file'],
'dunning':['decision','OVERDUE ITEMS','REVIEW','bell'],
'fi-enterprise-structure':['tree','COMPANY CODE','ASSIGNMENTS','bank'],
'field-status':['decision','FIELD RULES','REQUIRED / OPTIONAL','sliders'],
'first-journal-entry':['balance','OFFICE EXPENSE','BANK','file'],
'fiscal-year-and-posting-periods':['decision','POSTING DATE','OPEN PERIOD?','calendar'],
'gl-account-groups':['tree','ACCOUNT GROUP','MASTER DATA','book'],
'house-banks':['tree','HOUSE BANK','ACCOUNTS','bank'],
'incoming-payments':['match','BANK RECEIPT','CUSTOMER INVOICE','person'],
'ledgers-and-universal-journal':['contrast','LEDGER SCOPE','JOURNAL LINES','book'],
'month-end-close':['timeline','PRE-CLOSE','RECONCILIATION','calendar'],
'navigating-s4hana':['contrast','TRANSACTIONS','ROLE-BASED APPS','sliders'],
'opening-balances':['match','SOURCE BALANCE','OPENING TOTAL','balance'],
'outgoing-payments':['match','BANK PAYMENT','SUPPLIER INVOICE','bank'],
'park-and-post':['timeline','PARK','REVIEW & POST','file'],
'posting-keys':['contrast','40: G/L DEBIT','50: G/L CREDIT','file'],
'reconciliation-and-open-items':['match','SUBLEDGER','G/L CONTROL','book'],
'recurring-entries':['timeline','TEMPLATE','DUE RUN','calendar'],
'reversals':['reverse','ORIGINAL','REVERSAL','file'],
'tolerance-groups':['decision','DIFFERENCE','WITHIN LIMIT?','sliders'],
'vendor-down-payments':['timeline','DOWN PAYMENT','CLEARING','currency'],
'vendor-invoices':['balance','EXPENSE','SUPPLIER','file'],
'what-is-sap-fi':['transfer','BUSINESS EVENT','FINANCIAL REPORT','book'],
'year-end-close':['timeline','CLOSING BALANCE','OPENING BALANCE','calendar'],
'sap-fi-foundations':['tree','FINANCIAL ACCOUNTING','FOUNDATION','bank'],
'sap-fi-subledgers-and-closing':['match','SUBLEDGERS','PERIOD CLOSE','balance'],
'sap-co-controlling':['transfer','COST DRIVER','COST OBJECT','sliders'],
'sap-joule-ai':['decision','USER REQUEST','AUTHORIZED ACTION','person'],
'resources-library':['tree','QUICK REFERENCES','GUIDES','book'],
'learn-hub':['timeline','LEARN','PRACTICE','person'],
'journal-entries-cheat-sheet':['balance','POSTING EXAMPLES','BALANCED LEDGER','book'],
'fico-tips-and-tricks':['transfer','DAILY WORK','EFFICIENCY','sliders'],
'fico-submodule-guides':['tree','SAP FI','SUBMODULES','sliders'],
'fico-one-page-cheat-sheet':['contrast','TOPIC','QUICK LOOKUP','file'],
'fico-incidents-part-1':['decision','INCIDENT','FIRST CHECK','file'],
'fico-incidents-part-2':['match','INCIDENT','RECONCILIATION','bell'],
'ecc-to-s4hana-finance-changes':['contrast','ECC','S/4HANA','currency'],
};
const glyph={
balance:'M-34 0H34 M0-31V30 M-21 30H21 M-28 0l-12 26h24zM28 0l-12 26h24z',
plant:'M0 36V-36 M0-7Q-48-7-40-36Q-3-39 0-7 M0 9Q36 10 41-24Q6-26 0 9 M-20 36h40',
bank:'M-40-12L0-41l40 29ZM-33 31H33 M-24-8v32 M0-8v32 M24-8v32',
person:'M0-37a16 16 0 1 1 0 32a16 16 0 1 1 0-32 M-32 32Q-31 3 0 3q31 0 32 29z',
book:'M0-20Q-21-34-39-25v54Q-21 21 0 34q21-13 39-5v-54Q21-34 0-20v54',
currency:'M-36-14h71l-15-15m15 15L20 1 M36 16h-71l15-15m-15 15l15 15',
file:'M-26-36h30l21 21v49h-51z M4-36v22h22 M-13 2h26m-26 16h26',
bell:'M-35 16h70L24 1v-9q0-26-24-26T-24-8V1z M-11 28q11 14 22 0',
sliders:'M-36-23H5m18 0h13M-36 0h15m20 0h36M-36 23h47m18 0h7 M5-33h18v19H5z M-21-9H-1V9h-20z M11 14h18v18H11z',
calendar:'M-35-27h70v61h-70z M-35-8h70 M-16-34v15m32-15v15 M-15 8h4m12 0h4m12 0h4 M-15 21h4m12 0h4m12 0h4'
};
const geom={
balance:'M210 190H990 M280 190v75m640-75v75 M505 318l95-128 95 128Z',
tree:'M210 225H580v-92h410 M580 225v92h410 M780 133v184',
transfer:'M215 240H980m-45-36 45 36-45 36 M360 200v80m510-80v80',
match:'M210 157H490l110 88H990 M210 330H490l110-85 M590 249l17 17 31-38',
contrast:'M210 154h282v181H210Z M708 154h282v181H708Z M600 118v255',
decline:'M210 130v215H990 M250 156h154l98 70h136l115 60h180',
decision:'M210 244h253l138-105 138 105-138 105-138-105 M739 244h246 M601 349v45',
timeline:'M210 288h780 M287 288V174m313 114V148m315 140V174',
reverse:'M213 196h770l-36-30m36 30-36 30 M983 296h-770l36-30m-36 30 36 30',
};
mkdirSync('public/images/learning-art',{recursive:true});
const names=Object.keys(art);
const matrix=['slug,role,image brief,asset,source', ...Object.entries(art).map(([slug,[shape,a,b,g]])=>[slug, slug.startsWith('sap-') ? 'course banner' : slug==='resources-library' ? 'resource index banner' : slug==='learn-hub' ? 'learn index banner' : names.indexOf(slug)>40 ? 'resource detail banner' : 'lesson cover', `${a} / ${b} (${shape}; ${g})`, '/images/learning-art/'+slug+'.svg', 'Original vector; no logos or screenshots'].join(','))];
writeFileSync('docs/learning-art-matrix.csv',matrix.join('\n')+'\n');
for(const [slug,[shape,a,b,g]] of Object.entries(art)){
 const i=names.indexOf(slug), hue=['#80efcc','#92c4ff','#f8cd8f','#e4b5ff'][i%4], layout=i%3, [start,end]=[['#173453','#091c30'],['#13403f','#092629'],['#3d3148','#211a34'],['#3e3d22','#21261d'],['#382a28','#1c2034']][i%5];
 const glyphAt=(x,y,k,c)=>`<path d="${glyph[k]}" transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
 const orbit=layout===0?'M180 399H1020':layout===1?'M180 379l115 30h610l115-30':'M180 409l115-30h610l115 30';
 const dots=Array.from({length:13},(_,x)=>`<circle cx="${216+x*64}" cy="96" r="${x===i%13?5:2.5}" fill="${hue}" opacity="${x===i%13?1:.35}"/>`).join('');
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="500" viewBox="0 0 1200 500"><defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 28V0h28" fill="none" stroke="#537798" opacity=".15"/></pattern><linearGradient id="b" x2="1" y2="1"><stop stop-color="${start}"/><stop offset="1" stop-color="${end}"/></linearGradient></defs><rect width="1200" height="500" fill="url(#b)"/><rect x="34" y="34" width="1132" height="432" rx="23" fill="url(#grid)" stroke="#416182" stroke-width="2"/><g aria-hidden="true">${dots}<path d="${orbit}" stroke="#486689" fill="none" stroke-width="2"/><path d="${geom[shape]}" stroke="${hue}" fill="none" stroke-width="5" stroke-linejoin="round"/><circle cx="600" cy="244" r="69" fill="#122c47" stroke="${hue}" stroke-width="5"/>${glyphAt(600,244,g,hue)}<circle cx="210" cy="245" r="48" fill="#122c47" stroke="#52799a" stroke-width="2"/>${glyphAt(210,245,'file','#a9cee7')}<circle cx="990" cy="245" r="48" fill="#122c47" stroke="#52799a" stroke-width="2"/>${glyphAt(990,245,shape==='tree'?'book':'balance','#a9cee7')}</g></svg>`;
 writeFileSync('public/images/learning-art/'+slug+'.svg',svg+'\n');
}
writeFileSync('src/data/learning-art.json',JSON.stringify(Object.fromEntries(names.map(slug=>[slug,'/images/learning-art/'+slug+'.svg'])),null,2)+'\n');
