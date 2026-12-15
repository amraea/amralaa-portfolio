'use strict';
const $=id=>document.getElementById(id), el=(tag,text)=>Object.assign(document.createElement(tag),text===undefined?{}:{textContent:text});
const presets={'blog-card':[90,'webp',480,768],'blog-cover':[180,'webp',768,1200,1600],course:[180,'webp',768,1200,1600],social:[250,'webp',1200],custom:[180,'webp'],portrait:[120,'webp',480,640],diagram:[250,'png',800,1200],'sap-screen':[250,'png',800,1200]};
const MIME={webp:'image/webp',png:'image/png',jpg:'image/jpeg'};
const MB=1048576, fmt=n=>(n/1024).toFixed(1)+' KiB';
const slug=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'').slice(0,60).replace(/-+$/,'')||'image';
let files=[], rows=[], blobs=[], urls=[], busy=false;
function select(list){
 if(busy)return;
 files=[...list]; $('save').disabled=true;
 if(files.length>20||files.reduce((n,f)=>n+f.size,0)>80*MB){files=[];$('status').textContent='Limit: 20 files and 80 MiB per batch.';return;}
 $('status').textContent=files.length+' files selected.';
}
$('files').onchange=e=>select(e.target.files);
$('drop').ondragover=e=>e.preventDefault();
$('drop').ondrop=e=>{e.preventDefault();select(e.dataTransfer.files);};
function header(buf){
 const a=new Uint8Array(buf),d=new DataView(buf),str=(i,n)=>String.fromCharCode(...a.slice(i,i+n)), u24=i=>a[i]+256*a[i+1]+65536*a[i+2];
 if(a.length>=24&&str(0,8)==='\x89PNG\r\n\x1a\n'&&str(12,4)==='IHDR')return [d.getUint32(16),d.getUint32(20),MIME.png];
 if(a[0]===255&&a[1]===216){
  for(let i=2;i+7<a.length;){
   if(a[i++]!==255)break;
   while(a[i]===255)i++;
   const m=a[i++];if(i+1>=a.length||m===217||m===218)break;const n=d.getUint16(i);
   if(n<2||i+n>a.length)break;
   if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(m)&&n>=7)return [d.getUint16(i+5),d.getUint16(i+3),MIME.jpg];
   i+=n;
  }
 }
 if(a.length>=26&&str(0,4)==='RIFF'&&str(8,4)==='WEBP'){
  if(str(12,4)==='VP8X'&&a.length>=30&&!(a[20]&2))return [1+u24(24),1+u24(27),MIME.webp];
  if(str(12,4)==='VP8 '&&a.length>=30&&a[23]===157&&a[24]===1&&a[25]===42)return [d.getUint16(26,true)&16383,d.getUint16(28,true)&16383,MIME.webp];
  if(str(12,4)==='VP8L'&&a[20]===47){const m=d.getUint32(21,true);return [1+(m&16383),1+((m>>>14)&16383),MIME.webp];}
 }
 throw Error('Unsupported, animated WebP, or corrupt image.');
}
async function encode(image,g,ext,quality){
 const {width,height,sx,sy,cw,ch}=g;
 const cv=el('canvas');cv.width=width;cv.height=height;const c=cv.getContext('2d',{colorSpace:'srgb'});
 if(ext==='jpg'){c.fillStyle='#fff';c.fillRect(0,0,width,height);}
 c.imageSmoothingQuality='high';c.drawImage(image,sx,sy,cw,ch,0,0,width,height);
 const b=await new Promise(r=>cv.toBlob(r,MIME[ext],quality));cv.width=cv.height=1;
 if(b?.type!==MIME[ext])throw Error('Browser cannot encode '+ext);return b;
}
function preview(blob,alt){const img=el('img');img.alt=alt;img.src=URL.createObjectURL(blob);urls.push(img.src);const a=el('a');a.href=img.src;a.target='_blank';a.rel='noopener noreferrer';a.append(img);return a;}
function syncSettings(reset=false){
 const role=$('preset').value, social=role==='social', protectedMedia=['sap-screen','diagram'].includes(role);
 $('widths').disabled=role!=='custom';
 if(reset){$('cover').checked=social; if(social)$('height').value='630';}
 $('cover').disabled=protectedMedia;
 $('height').disabled=role!=='custom'&&(!$('cover').checked||protectedMedia)||social;
 for(const id of ['focusX','focusY'])$(id).disabled=!$('cover').checked||protectedMedia;
}
$('preset').onchange=()=>syncSettings(true);
$('cover').onchange=()=>syncSettings();
syncSettings();
function getSettings(){
 const role=$('preset').value,[budget,ext,...defaults]=presets[role], custom=role==='custom', social=role==='social';
 const widths=custom?$('widths').value.split(',').map(x=>+x.trim()):defaults;
 if(!widths.length||widths.length>8||!widths.every(n=>Number.isInteger(n)&&n>=16&&n<=2400))throw Error('Enter 1–8 widths from 16 to 2400 px.');
 const cover=$('cover').checked&&!$('cover').disabled;
 if(!$('height').disabled&&!$('height').reportValidity()||cover&&['focusX','focusY'].some(id=>!$(id).reportValidity()||!$(id).value.trim()))throw Error('Check the crop settings.');
 const height=social?630:custom||cover?+$('height').value:Infinity;
 if(!height)throw Error('Enter a height from 16 to 2400 px.');
 return {role,budget,ext,widths:[...new Set(widths)].sort((a,b)=>a-b),cover,height, x:+$('focusX').value/100,y:+$('focusY').value/100};
}
$('run').onclick=async()=>{
 if(busy||!files.length){$('status').textContent='Select images first.';return;}
 if(!$('quality').reportValidity())return;
 let settings;try{settings=getSettings();}catch(e){$('status').textContent=e.message;return;}
 busy=true;$('run').disabled=$('save').disabled=$('files').disabled=true;
 try{
  urls.forEach(x=>URL.revokeObjectURL(x));urls=[];rows=[];blobs=[];$('results').replaceChildren();
  const {role,budget,ext,widths,cover,height:limitH,x,y}=settings,quality=+$('quality').value,jpeg=$('jpg').checked,custom=$('topic').value.trim();
  let before=0,after=0,total=0,errors=0;const names=new Set();
  for(const file of files){
   let im;try{
    if(!file.size||file.size>20*MB)throw Error('Empty file or larger than 20 MiB.');
    const [w,h,type]=header(await file.arrayBuffer());if(!w||!h||w*h>25000000||Math.max(w,h)>10000)throw Error('Exceeded image dimensions or pixel limit.');
    const source=file.slice(0,file.size,type);im=await createImageBitmap(source,{imageOrientation:'from-image'});
    const stem=slug(custom||file.name.replace(/\.[^.]+$/,''));let n=1,prefix=stem+'-'+role;
    while(names.has(prefix))prefix=stem+'-'+(++n)+'-'+role;
    names.add(prefix);
    const ratioWidth=widths.at(-1);
    const variants=[...new Map(widths.map(requested=>{
     const h=cover&&limitH!==Infinity?Math.max(1,Math.round(limitH*requested/ratioWidth)):limitH;
     const g=geometry(im.width,im.height,requested,h,cover,x,y);
     return [g.width,g];
    })).values()];
    const max=variants.at(-1).width, fallback=jpeg?prefix+'-'+max+'.jpg':null;
    const rec=[],pack=[];let largest, batch=0;
    for(const g of variants){
     const {width,height}=g;
     for(const e of jpeg&&width===max?[ext,'jpg']:[ext]){
      const b=await encode(im,g,e,quality);batch+=b.size;
      if(total+batch>96*MB)throw Error('Exceeded 96 MiB export limit.');
      const name=prefix+'-'+width+'.'+e;
      rec.push({file:name,role,width,height,bytes:b.size,withinBudget:b.size<=(e==='jpg'?250:budget)*1024,quality:e==='png'?null:quality,
        sourceWidth:im.width,sourceHeight:im.height,sourceBytes:file.size,sourceRights:'',altEn:'',altAr:'',crop:cover?{x,y}:null,fallback:e==='jpg'?null:fallback});
      pack.push([name,b]);if(e===ext)largest=b;
     }
    }
    before+=file.size;after+=largest.size;total+=batch;rows.push(...rec);blobs.push(...pack);
    const panel=el('article'), list=el('ul');
    panel.append(el('h2',prefix),el('p','Original: '+im.width+' × '+im.height+' · '+fmt(file.size)+' | Largest processed: '+max+' × '+variants.at(-1).height+' · '+fmt(largest.size)),preview(source,'Original'),preview(largest,'Largest processed variant'));
    for(const item of rec)list.append(el('li',item.file+' · '+item.width+' × '+item.height+' · '+fmt(item.bytes)+(item.withinBudget?'':' · over target')));
    panel.append(list);
    for(const [key,label] of [['sourceRights','Source / rights'],['altEn','Alt text (English)'],['altAr','Alt text (العربية)']]){
     const wrap=el('label',label+' '),input=el('input');input.maxLength=300;if(key==='altAr'){input.lang='ar';input.dir='rtl';}
     input.oninput=()=>rec.forEach(x=>x[key]=input.value.trim());wrap.append(input);panel.append(wrap);
    }
    $('results').append(panel);
   }catch(e){errors++;$('results').append(el('p',file.name+': '+e.message));}
   finally{im?.close();}
  }
  $('status').textContent='Largest variants: '+fmt(before)+' → '+fmt(after)+(before?' ('+((1-after/before)*100).toFixed(1)+'% saved)':'')+'. All variants: '+fmt(total)+'. Failed: '+errors+'.';
 }finally{busy=false;$('run').disabled=$('files').disabled=false;$('save').disabled=!blobs.length;}
};
// Store-only ZIP with UTF-8 names and CRC32. Bounded inputs stay below ZIP32 limits.
function words(size){const bytes=new Uint8Array(size),d=new DataView(bytes.buffer);return [bytes,(i,x,n=4)=>n===2?d.setUint16(i,x,true):d.setUint32(i,x,true)];}
const crcTable=Uint32Array.from({length:256},(_,n)=>{for(let j=0;j<8;j++)n=n&1?(n>>>1)^0xedb88320:n>>>1;return n;});
async function zip(files){
 const parts=[],central=[], enc=new TextEncoder();let offset=0,size=0;
 for(const [name,blob] of files){
  let crc=0xffffffff;for(const b of new Uint8Array(await blob.arrayBuffer()))crc=(crc>>>8)^crcTable[(crc^b)&255];crc^=0xffffffff;
  const n=enc.encode(name),[l,L]=words(30),[c,C]=words(46);
  L(0,0x04034b50);L(4,20,2);L(6,2048,2);L(12,33,2);L(14,crc);L(18,blob.size);L(22,blob.size);L(26,n.length,2);
  C(0,0x02014b50);C(4,20,2);C(6,20,2);C(8,2048,2);C(14,33,2);C(16,crc);C(20,blob.size);C(24,blob.size);C(28,n.length,2);C(42,offset);
  parts.push(l,n,blob);central.push(c,n);offset+=30+n.length+blob.size;size+=46+n.length;
 }
 const [e,E]=words(22);E(0,0x06054b50);E(8,files.length,2);E(10,files.length,2);E(12,size);E(16,offset);
 return new Blob([...parts,...central,e],{type:'application/zip'});
}
$('save').onclick=async()=>{
 if(busy||!blobs.length)return;busy=true;$('save').disabled=$('run').disabled=true;
 try{
  const manifest=new Blob([JSON.stringify({schemaVersion:1,assets:rows},null,2)],{type:'application/json'});
  const a=el('a');a.href=URL.createObjectURL(await zip([...blobs,['manifest.json',manifest]]));a.download='optimized-images.zip';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 }catch(e){$('status').textContent='Export failed: '+e.message;}
 finally{busy=false;$('save').disabled=$('run').disabled=false;}
};
