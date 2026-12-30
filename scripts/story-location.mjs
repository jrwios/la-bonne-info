// Géolocalisation éditoriale à partir des sources, jamais des données du lecteur.
// La cartographie est facultative : elle ne retarde pas une édition.
const norm=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const mentions=(txt,v)=>v&&(' '+norm(txt)+' ').includes(' '+norm(v)+' ');
const clean=s=>String(s||'').trim().slice(0,100);
const countryName=cc=>{try{return new Intl.DisplayNames(['fr'],{type:'region'}).of(cc)}catch(_){return ''}};
const point=(lat,lon)=>Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180;
export function validateSuggestion(raw,story,items){
 if(!raw||typeof raw!=='object')return null;
 const name=clean(raw.name),cc=clean(raw.countryCode).toUpperCase(),evidence=clean(raw.evidence||name);
 const article=[story.title,story.context,story.summary,story.plain].join(' ');
 const ref=items.find(a=>mentions(a.title+' '+a.summary,evidence)&&mentions(a.title+' '+a.summary,name));
 if(raw.kind==='orbit'&&/station spatiale|orbite/i.test(article))return {kind:'orbit',name:'Orbite terrestre'};
 if(raw.kind==='route'&&/^[A-Z]{2}$/.test(cc)&&Array.isArray(raw.points)&&raw.points.length===2){
  const names=raw.points.map(p=>clean(p?.name||p));
  const evidenceText=items.map(a=>a.title+' '+a.summary).join(' ');
  if(names.every(n=>n&&mentions(article,n)&&mentions(evidenceText,n))&&norm(names[0])!==norm(names[1]))return {kind:'route',countryCode:cc,name:names.join(' – '),points:names.map(name=>({kind:'city',name,countryCode:cc,evidence:name}))};
 }
 if(!/^[A-Z]{2}$/.test(cc)||!name||!ref||!mentions(article,name))return null;
 if(raw.kind==='country'&&norm(name)===norm(countryName(cc)))return {kind:'country',countryCode:cc};
 if(raw.kind==='department'&&cc==='FR'&&/^(?:[0-9]{2}|2[AB])$/.test(String(raw.code||'')))return {kind:'department',name,countryCode:cc,evidence,code:String(raw.code)};
 if(raw.kind==='region')return {kind:'region',name,countryCode:cc,evidence};
 if(raw.kind==='city')return {kind:'city',name,countryCode:cc,evidence};
 return null;
}
export async function resolveCity(s,get){
 if(!s)return s;
 if(s.kind==='route'){const points=await Promise.all(s.points.map(p=>resolveCity(p,get)));return points.every(p=>p?.kind==='city'&&point(p.lat,p.lon))?{...s,points}:null;}
 if(s.kind!=='city')return s;
 try{
  if(s.countryCode==='FR'){
   const u='https://geo.api.gouv.fr/communes?nom='+encodeURIComponent(s.name)+'&fields=nom,code,centre&format=json';
   const list=await (await get(u,'application/json',4500)).json();
   const matches=list.filter(x=>norm(x.nom)===norm(s.name)&&Array.isArray(x.centre?.coordinates));
   if(matches.length===1){const [lon,lat]=matches[0].centre.coordinates;if(point(lat,lon))return {...s,lat,lon,geoSource:'API Géo'};}
  }else{
   const u='https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(s.name)+'&countryCode='+s.countryCode+'&count=10&language=fr';
   const result=await (await get(u,'application/json',4500)).json();
   const matches=(result.results||[]).filter(x=>x.country_code===s.countryCode&&norm(x.name)===norm(s.name)&&/^PPL/.test(x.feature_code||'')&&point(x.latitude,x.longitude));
   if(matches.length===1){const x=matches[0];return {...s,lat:x.latitude,lon:x.longitude,geoSource:'GeoNames / Open-Meteo'};}
  }
 }catch(_){}
 return {kind:'region',name:s.name,countryCode:s.countryCode,evidence:s.evidence}; // no arbitrary pin
}
export async function hydrateStoryLocations(stories,get){
 // bounded concurrent lookups, no second AI call, and a short cap on the whole group.
 const tasks=stories.filter(s=>s._locationSuggestion);
 await Promise.all(tasks.map(async s=>{const suggestion=s._locationSuggestion;delete s._locationSuggestion;s.location=await resolveCity(suggestion,get);}));
}
