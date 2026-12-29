/* Dossier spécial : validation partagée entre la rédaction automatisée et le
 * lecteur. Les URL des documents et images sont traitées comme des données. */
(function(root){
 'use strict';
 const LANGS=['en','es','de','it','ar','zh'];
 const words=x=>typeof x==='string'&&x.trim().length>0&&!/[<>]/.test(x)&&x.length<=12000;
 const list=x=>Array.isArray(x)?x:[];
 function https(x){try{const u=new URL(String(x||''));return u.protocol==='https:'&&u.hostname&&!u.username&&!u.password?u.href:null;}catch(_){return null;}}
 const openLicense=(x,u)=>/^(?:CC BY(?:-SA)?\b|CC0\b|Public domain\b|Domaine public\b)/i.test(String(x||'').trim())&&!!https(u)&&!/(?:NC|ND|non.?commercial|no.?derivatives)/i.test(String(x||''));
 const textEqual=(a,b)=>String(a||'').trim()===String(b||'').trim();
 const normName=x=>String(x||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const publisher=x=>{
   const n=normName(x);
   if(/^(?:bfm(?: ?tv)?|rmc)(?: |$)/.test(n))return 'bfmtv';
   if(/^france ?info(?: |$)/.test(n))return 'franceinfo';
   if(/^(?:tf1|lci)(?: |$)/.test(n))return 'tf1';
   if(/^(?:france ?24|rfi)(?: |$)/.test(n))return 'france medias monde';
   if(n.startsWith('le monde'))return 'le monde';
   if(/^(?:organisation des nations unies|nations unies|onu|un news|united nations)(?: |$)/.test(n))return 'onu';
   return n;
 };
 const refs=(x,n)=>Array.isArray(x)&&x.length>0&&x.every(i=>Number.isInteger(i)&&i>=0&&i<n)&&new Set(x).size===x.length;
 const sameNumbers=(a,b)=>{
   const digits=s=>String(s??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[\s\u00a0\u202f](?=\d{3}(?:\D|$))/g,'').match(/\d+/g)?.sort().join('|')||'';
   return digits(a)===digits(b);
 };
 const translatedText=(v,t)=>words(t)&&sameNumbers(v,t);
 function validFigure(f,n){
   if(!words(f?.title)||typeof f.unit!=='string'||f.unit.length>80||!refs(f.sourceRefs,n)||!['stat','bar','pie','line'].includes(f.type)||!Array.isArray(f.items)||!f.items.length||f.items.length>12)return false;
   if(!f.items.every(x=>words(x?.label)&&typeof x.value==='number'&&Number.isFinite(x.value)&&x.value>=0))return false;
   if(f.type==='stat')return f.items.length===1;
   if(f.items.length<2)return false;
   return f.type!=='pie'||(f.items.reduce((a,x)=>a+x.value,0)>0&&(f.unit!=='%'||Math.abs(f.items.reduce((a,x)=>a+x.value,0)-100)<1e-8));
 }
 function validImage(im){
   if(!words(im?.caption)||!words(im.credit)||!words(im.kind))return false;
   if(im.kind==='ai')return /^\.\/assets\/[a-z0-9/_-]+\.webp$/i.test(im.url||'')&&/\bLBI\b/i.test(im.credit)&&!!https(im.link)&&openLicense(im.license,im.licenseUrl);
   return !!https(im.url)&&!!https(im.link)&&openLicense(im.license,im.licenseUrl)&&['archive','documentary','photo','illustration','graphic','source','portrait'].includes(im.kind);
 }
 function validTranslation(d,tr){
   if(!tr||!translatedText(d.title,tr.title)||!translatedText(d.intro,tr.intro))return false;
   const arrays=[
     ['sections',(x,y)=>translatedText(x.title,y?.title)&&translatedText(x.text,y?.text)],
     ['figures',(x,y)=>translatedText(x.title,y?.title)&&typeof y.unit==='string'&&sameNumbers(x.unit,y.unit)&&(!x.unit||y.unit.trim())&&Array.isArray(y.labels)&&y.labels.length===x.items.length&&x.items.every((it,i)=>translatedText(it.label,y.labels[i]))],
     ['testimonies',(x,y)=>translatedText(x.role,y?.role)&&translatedText(x.text,y?.text)],
     ['documents',(x,y)=>translatedText(x.title,y?.title)&&translatedText(x.description,y?.description)]
   ];
   for(const [k,check] of arrays){const a=list(d[k]),b=list(tr[k]);if(a.length!==b.length||!a.every((x,i)=>check(x,b[i])))return false;}
   const a=list(d.images),b=list(tr.imageCaptions);
   return a.length===b.length&&a.every((x,i)=>translatedText(x.caption,b[i]));
 }
 function validate(d,edition,options={}){
   const errors=[];
   if(!d||typeof d!=='object')return {ok:false,errors:['absent']};
   if(!/^\d{4}-\d{2}-\d{2}$/.test(d.date||'')||!words(d.storyId)||edition&&(d.date!==edition.date||d.storyId!==edition.lead?.storyId))errors.push('date ou sujet différent de la Une');
   if(!words(d.title)||!words(d.intro)||d.intro.trim().length<60)errors.push('titre ou introduction incomplet');
   const sources=list(d.sources),n=sources.length;
   if(n<2||new Set(sources.map(x=>publisher(x?.name)).filter(Boolean)).size<2||sources.some(x=>!words(x?.name)||!words(x.title)||!https(x.link)))errors.push('sources insuffisantes ou URL invalide');
   const sections=list(d.sections);
   if(sections.length<3||sections.length>8||new Set(sections.map(x=>String(x?.title||'').trim())).size!==sections.length||sections.some(x=>!words(x?.title)||!words(x.text)||x.text.trim().length<65||!refs(x.sourceRefs,n)))errors.push('analyse insuffisante ou références absentes');
   if(list(d.images).length>8||list(d.images).some(x=>!validImage(x)))errors.push('image ou licence invalide');
   if(list(d.figures).length>5||list(d.figures).some(x=>!validFigure(x,n)))errors.push('figure non sourcée ou incohérente');
   if(list(d.testimonies).length>8||list(d.testimonies).some(x=>!words(x?.speaker)||!words(x.role)||!words(x.text)||!refs(x.sourceRefs,n)))errors.push('témoignage non attribué ou non sourcé');
   if(list(d.documents).length>8||list(d.documents).some(x=>!words(x?.title)||!words(x.description)||!https(x.url)||!refs(x.sourceRefs,n)))errors.push('document ou URL non valide');
   if(!options.skipTranslations&&LANGS.some(l=>!validTranslation(d,d.i18n?.[l])))errors.push('traductions du dossier incomplètes');
   return {ok:errors.length===0,errors};
 }
 const api={LANGS,https,openLicense,validFigure,validImage,validTranslation,validate,publisher};
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.LBIDossier=api;
})(typeof globalThis!=='undefined'?globalThis:this);
