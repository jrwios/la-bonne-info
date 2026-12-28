'use strict';
// Données locales en direct, depuis le navigateur, selon le lieu choisi par la personne :
// météo (Open-Meteo), recherche de ville (Open-Meteo),
// commune, département et région (geo.api.gouv.fr). La presse est collectée par scripts/build-edition.mjs.
// Le lieu reste dans le navigateur de la personne ; seules des coordonnées arrondies (~1 km)
// sont envoyées à ces services publics pour obtenir les données locales.
(function(){
 const RADIUS_KM=30;
 const DEFAULT_PLACE={name:'Montaigu-Vendée',lat:46.97,lon:-1.31,country:'FR',mode:'default',region:'52',department:'85',departmentName:'Vendée',communeCode:'85146',communeName:'Montaigu-Vendée'};
 const r2=x=>Math.round(Number(x)*100)/100;
 async function getJson(url){const c=new AbortController(),timer=setTimeout(()=>c.abort(),12000);try{const r=await fetch(url,{signal:c.signal});if(!r.ok)throw Error('HTTP '+r.status);return await r.json();}finally{clearTimeout(timer);}}
 const deptCode=x=>/^(?:[0-9]{2,3}|2[AB])$/.test(String(x||''));
 const regionCode=x=>/^[0-9]{2}$/.test(String(x||''));
 // Les codes INSEE, et non le nom approximatif renvoyé par le géocodeur, déterminent les actualités locales et la carte.
 async function resolveLocation(p){
  if(!p||!Number.isFinite(p.lat)||!Number.isFinite(p.lon))return {...DEFAULT_PLACE};
  const q={...p,lat:r2(p.lat),lon:r2(p.lon)};
  if(q.mode==='default'&&q.name===DEFAULT_PLACE.name&&q.lat===DEFAULT_PLACE.lat&&q.lon===DEFAULT_PLACE.lon)return {...q,...DEFAULT_PLACE};
  if(q.country!=='FR'&&q.country!=='XX')return {...q,region:'',department:'',departmentName:''};
  try{
   if(q.country==='FR'&&deptCode(q.department)&&regionCode(q.region)&&q.communeCode){
    if(q.departmentName)return q;
   }else{
    q.department='';q.departmentName='';q.region='';q.communeCode='';q.communeName='';
    const j=await getJson(`https://geo.api.gouv.fr/communes?lat=${q.lat}&lon=${q.lon}&fields=nom,code,codeDepartement,codeRegion&format=json`);
    const cs=Array.isArray(j)?j.filter(x=>deptCode(x.codeDepartement)&&regionCode(x.codeRegion)):[];
    if(!cs.length||new Set(cs.map(x=>x.codeDepartement+'-'+x.codeRegion)).size>1)return q;
    const c=cs[0];q.country='FR';q.department=String(c.codeDepartement);q.region=String(c.codeRegion);if(cs.length===1){q.communeCode=String(c.code||'');q.communeName=c.nom||'';}
    if(q.mode==='gps')q.name=c.nom||q.name;
   }
   const d=await getJson(`https://geo.api.gouv.fr/departements/${encodeURIComponent(q.department)}`);
   if(d&&d.code===q.department){q.departmentName=d.nom||'';if(regionCode(d.codeRegion))q.region=d.codeRegion;}
  }catch(_){}
  return q;
 }

 async function meteo(p){
  const j=await getJson(`https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,sunrise,sunset&timezone=auto&forecast_days=1`);
  const d=j.daily; if(!d||!d.time||!d.time.length)throw Error('Météo vide');
  return {ok:true,city:p.name,source:'Open-Meteo',sourceUrl:'https://open-meteo.com/en/docs',fetchedAt:new Date().toISOString(),validForDate:d.time[0],code:d.weather_code[0],tmin:d.temperature_2m_min[0],tmax:d.temperature_2m_max[0],pluiePct:d.precipitation_probability_max[0],vent:d.wind_speed_10m_max[0],rafales:d.wind_gusts_10m_max[0],lever:d.sunrise[0],coucher:d.sunset[0]};
 }

 const FUELS=[['Gazole','gazole_prix','gazole_maj'],['SP95-E10','e10_prix','e10_maj'],['SP95','sp95_prix','sp95_maj'],['SP98','sp98_prix','sp98_maj'],['E85','e85_prix','e85_maj'],['GPL','gplc_prix','gplc_maj']];
 async function carburants(p){
  if(p.country!=='FR')return {ok:false,reason:'hors-france'};
  const base='https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/prix-des-carburants-en-france-flux-instantane-v2/records';
  const where=encodeURIComponent(`within_distance(geom, geom'POINT(${p.lon} ${p.lat})', ${RADIUS_KM}km)`);
  const select=encodeURIComponent('id,ville,adresse,gazole_prix,gazole_maj,e10_prix,e10_maj,sp95_prix,sp95_maj,sp98_prix,sp98_maj,e85_prix,e85_maj,gplc_prix,gplc_maj,geom');
  let rows=[];
  for(let off=0;off<500;off+=100){
   const j=await getJson(`${base}?limit=100&offset=${off}&where=${where}&select=${select}`);
   rows=rows.concat(j.results||[]);
   if(!j.results||j.results.length<100)break;
  }
  const limit=Date.now()-14*86400000, prices=[], best={}, fresh=new Set();
  // Toutes les stations avec leurs coordonnées, pour la carte (le moins cher de chaque carburant sera en vert).
  const stations=rows.filter(r=>r.geom&&Number.isFinite(r.geom.lat)&&Number.isFinite(r.geom.lon)).map(r=>{const pr={};for(const [label,pk,mk] of FUELS){if(Number(r[pk])>0&&r[mk]&&new Date(r[mk]).getTime()>=limit)pr[label]={v:Number(r[pk]),d:r[mk]};}return Object.keys(pr).length?{id:r.id,ville:r.ville,adresse:r.adresse,lat:r.geom.lat,lon:r.geom.lon,p:pr}:null;}).filter(Boolean);
  for(const [label,pk,mk] of FUELS){
   const list=rows.filter(r=>Number(r[pk])>0&&r[mk]&&new Date(r[mk]).getTime()>=limit).sort((a,b)=>a[pk]-b[pk]);
   list.forEach(r=>fresh.add(r.id));
   const mapped=list.slice(0,3).map(r=>({carburant:label,commune:r.ville,adresse:r.adresse,prix:Number(r[pk]),releve:r[mk]}));
   if(mapped.length){best[label]=mapped[0];prices.push(...mapped);}
  }
  if(!prices.length)throw Error('Aucun prix récent');
  return {ok:true,prices,best,stations,center:{lat:p.lat,lon:p.lon},stationsVerifiees:fresh.size,radiusKm:RADIUS_KM,source:'prix-carburants.gouv.fr',sourceUrl:'https://www.prix-carburants.gouv.fr/rubrique/opendata/',fetchedAt:new Date().toISOString()};
 }

 // Remplace la météo de l'édition par celle du lieu choisi. Ne collecte plus les carburants.
 window.enrichEdition=async function(ed,place){
  const original=place||DEFAULT_PLACE;
  const p={...original,lat:r2(original.lat),lon:r2(original.lon)};
  const [m]=await Promise.allSettled([meteo(p)]);
  ed.checks=Object.assign({},ed.checks);
  ed.meteo=m.status==='fulfilled'?m.value:{ok:false,city:p.name,source:'Open-Meteo',sourceUrl:'https://open-meteo.com/en/docs'};
  ed.checks.meteo=ed.meteo.ok;
  return true;
 };

 window.LBI_PLACE={
  RADIUS_KM,DEFAULT_PLACE,resolveLocation,
  // Position de l'appareil (demande l'autorisation à la personne), puis nom de la commune.
  async locate(){
   const pos=await new Promise((ok,ko)=>{if(!navigator.geolocation)return ko(Error('unsupported'));navigator.geolocation.getCurrentPosition(ok,ko,{enableHighAccuracy:false,timeout:15000,maximumAge:600000});});
   const lat=r2(pos.coords.latitude),lon=r2(pos.coords.longitude);
   return resolveLocation({name:'Ma position',lat,lon,country:'XX',mode:'gps'});
  },
  async search(q){
   const j=await getJson(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=fr&format=json`);
   return (j.results||[]).map(x=>({name:x.name+(x.admin2?' ('+x.admin2+')':x.admin1?' ('+x.admin1+')':''),lat:r2(x.latitude),lon:r2(x.longitude),country:x.country_code==='FR'||['GP','MQ','GF','RE','YT'].includes(x.country_code)?'FR':(x.country_code||'XX'),label:x.country||'',mode:'manual'}));
  }
 };
})();
