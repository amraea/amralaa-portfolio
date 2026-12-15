// Offline check for a ZIP extracted into a trusted local review folder.
import {readFile,lstat,realpath} from 'node:fs/promises';
import {resolve,dirname,basename} from 'node:path';
import {createHash} from 'node:crypto';
const [arg,...opts]=process.argv.slice(2);
if(!arg||opts.some(s=>s!=='--strict-budget'))throw Error('Usage: node check-manifest.mjs <manifest.json> [--strict-budget]');
const file=resolve(arg), root=await realpath(dirname(file));
const {schemaVersion,assets}=JSON.parse(await readFile(file,'utf8'));
if(schemaVersion!==1||!Array.isArray(assets)||!assets.length||assets.length>80)throw Error('Unexpected manifest structure');
const names=new Set(assets.map(a=>a.file));
if(names.size!==assets.length)throw Error('Duplicate asset name');
const budgets={'blog-card':90,'blog-cover':180,course:180,social:250,custom:180,portrait:120,diagram:250,'sap-screen':250};
let errors=0;
for(const a of assets){
 const err=s=>{console.error(String(a.file),s);errors++;};
 try{
  if(typeof a.file!=='string'||a.file!==basename(a.file)||!/^[-\p{L}\p{N}]+\.(png|jpg|webp)$/u.test(a.file))throw Error('Unsafe or unsupported filename');
  const p=resolve(root,a.file), st=await lstat(p);
  if(st.isSymbolicLink()||!st.isFile())throw Error('Expected a regular file');
  if(st.size!==a.bytes||st.size>96*1048576||st.size<=0)throw Error('Byte size mismatch or invalid size');
  const ext=a.file.split('.').at(-1), b=await readFile(p);
  if(!(ext==='jpg'?b[0]===255&&b[1]===216:ext==='png'?b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])):b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP'))throw Error('File signature differs from extension');
  if(!Object.hasOwn(budgets,a.role)||!Number.isInteger(a.width)||!Number.isInteger(a.height)||a.width<1||a.height<1)throw Error('Invalid role or dimensions');
  const budget=(ext==='jpg'?250:budgets[a.role])*1024;
  if(st.size>budget){
   if(opts.includes('--strict-budget'))err('Exceeds preset budget');
   else console.warn(a.file,'exceeds preset budget; review legibility before re-encoding.');
  }
  if(a.fallback&&(!names.has(a.fallback)||!a.fallback.endsWith('.jpg')))err('JPEG fallback is missing');
  for(const k of ['sourceRights','altEn','altAr'])if(typeof a[k]!=='string'||!a[k].trim())err(k+' is missing');
  console.log(createHash('sha256').update(b).digest('hex'),st.size,a.file);
 }catch(e){err(e.message);}
}
if(errors)process.exitCode=1;
