/* Localisation éditoriale ; pas de localisation du lecteur. */
(function(root){
 'use strict';
 const clean=s=>String(s||'').trim();
 const norm=s=>clean(s).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const mention=(s,name)=>(' '+norm(s)+' ').includes(' '+norm(name)+' ');
 const countryCenters={FR:[2.3,46.6],UA:[31.2,49],CU:[-79.5,22],US:[-97,38],CN:[104,35],KR:[128,36],KP:[127,40],HR:[16.4,45.1],AU:[134,-25],TR:[35,39],NG:[8,10],GB:[-3,54],DE:[10,51],IT:[12,43],ES:[-4,40],JP:[138,36],CA:[-100,55],LB:[35.8,33.9],IN:[78,22]};
 const words={fr:['International','Orbite terrestre','Localisation : '],en:['International','Earth orbit','Location: '],es:['Internacional','Órbita terrestre','Ubicación: '],de:['International','Erdumlaufbahn','Ort: '],it:['Internazionale','Orbita terrestre','Luogo: '],ar:['دولي','مدار الأرض','الموقع: '],zh:['国际','地球轨道','地点：']};
 const PARIS={name:'Paris',lon:2.3488,lat:48.85341};
 const validPoint=p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180;
 const mainland=p=>p.countryCode==='FR'&&p.kind!=='country'&&(!validPoint(p)||p.lat>=41&&p.lat<=52&&p.lon>=-6&&p.lon<=10);
 function resolve(story){
  const l=story?.location, footprint=[story?.title,story?.context,story?.summary,story?.plain,...(story?.sources||[]).map(x=>x.title),story?.localArea?.name].filter(Boolean).join(' ');
  // Evidence must be present in the article/sources, and the marker is never a country centroid.
  if(l&&typeof l==='object'){
   const cc=/^[A-Z]{2}$/.test(l.countryCode||'')?l.countryCode:null;
   const name=clean(l.name).slice(0,100);
   const cited=clean(l.evidence||name);
   if(l.kind==='orbit'&&/\b(?:spatiale|orbite|space station)\b/i.test(footprint))return {kind:'orbit',name:'',countryCode:null};
   if(l.kind==='city'&&name&&cc&&mention(footprint,cited)&&validPoint(l))return {kind:'city',name,countryCode:cc,lat:l.lat,lon:l.lon,sourceUrl:/^https:\/\//.test(l.sourceUrl||'')?l.sourceUrl:null};
   if(l.kind==='route'&&Array.isArray(l.points)&&l.points.length===2&&name&&cc&&l.points.every(p=>validPoint(p)&&mention(footprint,p.name)))return {kind:'route',name,countryCode:cc,points:l.points};
   if(l.kind==='department'&&cc==='FR'&&/^(?:[0-9]{2}|2[AB]|97[0-9])$/.test(l.code||'')&&name&&mention(footprint,cited))return {kind:'department',name,countryCode:cc,code:l.code};
   if(['country','region'].includes(l.kind)&&cc&&(l.kind==='country'||name&&mention(footprint,cited)))return {kind:l.kind,name:l.kind==='region'?name:'',countryCode:cc};
  }
  if(story?.localArea?.level==='department'&&/^(?:[0-9]{2}|2[AB])$/.test(story.localArea.department||''))return {kind:'department',name:clean(story.localArea.name).slice(0,100),countryCode:'FR',code:story.localArea.department};
  if(story?.localArea?.name)return {kind:'region',name:clean(story.localArea.name).slice(0,100),countryCode:'FR'};
  const scope=root?.LBISelection?.scope?.(story)||story?._scope||story?.scope;
  if(scope==='france'&&story?.topic!=='international')return {kind:'country',name:'',countryCode:'FR'};
  return {kind:'world',name:'',countryCode:null};
 }
 function country(code,lang){try{return new Intl.DisplayNames([lang||'fr'],{type:'region'}).of(code)||code;}catch(_){return code;}}
 function countryCenter(cc){
  const polys=root?.LBI_GLOBE_COUNTRIES?.[cc];if(!polys?.length)return null;
  const ring=[...polys].sort((a,b)=>(b[0]?.length||0)-(a[0]?.length||0))[0][0];if(!ring?.length)return null;
  const sum=ring.reduce((a,[lon,lat])=>{const x=lon*Math.PI/180,y=lat*Math.PI/180;return [a[0]+Math.cos(y)*Math.cos(x),a[1]+Math.cos(y)*Math.sin(x),a[2]+Math.sin(y)];},[0,0,0]);
  return [Math.atan2(sum[1],sum[0])*180/Math.PI,Math.atan2(sum[2],Math.hypot(sum[0],sum[1]))*180/Math.PI];
 }
 function unitVector(p){const a=p.lon*Math.PI/180,b=p.lat*Math.PI/180;return [Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b)];}
 function midpoint(a,b){const x=unitVector(a),y=unitVector(b),v=x.map((n,i)=>n+y[i]);if(Math.hypot(...v)<1e-6)return [b.lon,b.lat];return [Math.atan2(v[1],v[0])*180/Math.PI,Math.atan2(v[2],Math.hypot(v[0],v[1]))*180/Math.PI];}
 function distanceKm(a,b){if(!validPoint(a)||!validPoint(b))return null;const p=unitVector(a),q=unitVector(b),dot=Math.max(-1,Math.min(1,p.reduce((n,x,i)=>n+x*q[i],0)));return 6371.0088*Math.acos(dot);}
 const distanceText={fr:['Paris','à vol d’oiseau','capitale de référence'],en:['Paris','straight-line distance','reference capital'],es:['París','en línea recta','capital de referencia'],de:['Paris','Luftlinie','Hauptstadt als Bezugspunkt'],it:['Parigi','in linea d’aria','capitale di riferimento'],ar:['باريس','المسافة الجوية المباشرة','العاصمة كمرجع'],zh:['巴黎','直线距离','首都参考点']};
 const zoomText={fr:['Agrandir le globe de 50 % (double-tap)','Réduire le globe (double-tap)'],en:['Enlarge globe by 50% (double tap)','Restore globe size (double tap)'],es:['Ampliar el globo un 50 %','Restaurar el globo'],de:['Globus um 50 % vergrößern','Globus verkleinern'],it:['Ingrandisci il globo del 50%','Ripristina dimensioni'],ar:['تكبير الكرة الأرضية 50٪','تصغير الكرة الأرضية'],zh:['将地球仪放大50%','恢复地球仪大小']};
 function model(story,lang='fr'){
  const loc=resolve(story),copy=words[lang]||words.fr,t=distanceText[lang]||distanceText.fr;
  const label=loc.kind==='orbit'?copy[1]:loc.kind==='world'?copy[0]:loc.name||country(loc.countryCode,lang);
  const c=loc.countryCode?country(loc.countryCode,lang):'';
  const display=loc.name&&loc.name!==c&&loc.countryCode!=='FR'?label+' · '+c:label;
  const france=mainland(loc),point=loc.kind==='city'?loc:loc.kind==='route'?loc.points[loc.points.length-1]:null;
  // A country-wide article refers to the capital explicitly, not an arbitrary point/centroid.
  const cap=loc.kind==='country'&&loc.countryCode!=='FR'?root?.LBI_GLOBE_CAPITALS?.[loc.countryCode]:null;
  const target=validPoint(point)?point:validPoint(cap)?cap:null,km=target?distanceKm(PARIS,target):null;
  const parisRoute=target&&km>.01&&norm(target.name)!=='paris'?[PARIS,target]:null;
  const distance=parisRoute?t[0]+' → '+target.name+(cap?' ('+t[2]+')':'')+' · ≈ '+new Intl.NumberFormat(lang,{maximumFractionDigits:0}).format(km<100?Math.max(1,Math.round(km)):Math.round(km/10)*10)+' km '+t[1]:'';
  const center=parisRoute&&!france?midpoint(PARIS,target):validPoint(point)?[point.lon,point.lat]:countryCenters[loc.countryCode]||countryCenter(loc.countryCode)||[15,20];
  return {loc,display,aria:copy[2]+display,isFrance:france,center,points:loc.kind==='route'?loc.points:loc.kind==='city'?[loc]:[],parisRoute,distance,zoom:zoomText[lang]||zoomText.fr};
 }
 const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function markup(story,lang){
  const m=model(story,lang),national=m.loc.kind==='country',project=p=>[(p.lon+5.25)*44.5+70,(51.3-p.lat)*65.4+45];
  const projected=(m.parisRoute||[]).map(project);
  const path=projected.length===2?'M'+projected.map(p=>p.map(x=>x.toFixed(2)).join(' ')).join('L'):'';
  const journey=path?'<defs><mask id="lbi-route-progress"><path d="'+path+'" pathLength="100" class="article-route-reveal" fill="none" stroke="#fff" stroke-width="14"/></mask></defs><path d="'+path+'" class="article-route-dots" fill="none" stroke="#ff4b55" stroke-width="9" stroke-dasharray="4 19" stroke-linecap="round" mask="url(#lbi-route-progress)"/><g class="article-route-airplane"><path d="M37 0L5 -8L-11 -35L-18 -35L-13 -8L-30 -12L-34 -21L-39 -21L-34 0L-39 21L-34 21L-30 12L-13 8L-18 35L-11 35L5 8Z" fill="#ffefdb" stroke="#c9a96d" stroke-width="2"/><animateMotion dur="5.6s" repeatCount="indefinite" rotate="auto" path="'+path+'"/></g>':'';
  const dept=m.loc.kind==='department'?root?.LBI_ARTICLE_DEPARTMENTS?.[m.loc.code]:null;
  const deptPath=dept?.path&&norm(dept.name)===norm(m.loc.name)?'<path d="'+esc(dept.path)+'" fill="#c13741" stroke="#f0ce84" stroke-width="5" stroke-linejoin="round" fill-rule="evenodd"/>':'';
  const globe='<canvas id="article-globe" class="article-location-map" data-lon="'+m.center[0]+'" data-lat="'+m.center[1]+'" data-pin="'+(m.points.length||m.parisRoute?'1':'0')+'" data-country="'+(national?esc(m.loc.countryCode||''):'')+'" data-route="'+(m.parisRoute?esc(JSON.stringify(m.parisRoute.map(p=>[p.lon,p.lat]))):'')+'" aria-hidden="true"></canvas>';
  const map=m.isFrance?'<svg class="article-location-map" viewBox="0 0 760 740" aria-hidden="true"><image href="./assets/france-article-outline.svg" width="760" height="740"/>'+deptPath+journey+(m.parisRoute||m.points).map(p=>{const [x,y]=project(p);return '<circle class="article-marker-halo" cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" r="28"/><circle class="article-marker" cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" r="13"/>';}).join('')+'</svg>':'<button type="button" class="article-globe-zoom" aria-pressed="false" aria-label="'+esc(m.zoom[0])+'" data-enlarge="'+esc(m.zoom[0])+'" data-restore="'+esc(m.zoom[1])+'">'+globe+'</button>';
  return '<div class="article-location" role="group" aria-label="'+esc(m.aria)+'">'+map+'</div>';
 }
 function labelMarkup(story,lang){const m=model(story,lang);return '<strong class="article-location-label">'+esc(m.display)+'</strong>'+(m.distance?'<span class="article-distance-label">'+esc(m.distance)+'</span>':'');}
 function sourceMarkup(story,lang){const m=model(story,lang),title={fr:'Carte et coordonnées',en:'Map and coordinates',es:'Mapa y coordenadas',de:'Karte und Koordinaten',it:'Mappa e coordinate',ar:'الخريطة والإحداثيات',zh:'地图和坐标'}[lang]||'Carte et coordonnées';return '<small class="article-geocredit">'+esc(title)+' : '+(m.isFrance?'<a href="https://www.data.gouv.fr/datasets/admin-express-cog-cartographie-1/" target="_blank" rel="noopener noreferrer">IGN / Grégoire David</a>':'<a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener noreferrer">Natural Earth</a>')+(m.points.length?' · <a href="https://www.geonames.org/" target="_blank" rel="noopener noreferrer">GeoNames</a> / <a href="https://geo.api.gouv.fr/" target="_blank" rel="noopener noreferrer">API Géo</a>':'')+(m.loc.sourceUrl?' · <a href="'+esc(m.loc.sourceUrl)+'" target="_blank" rel="noopener noreferrer">Source du lieu</a>':'')+'</small>';}
 const api={resolve,model,markup,labelMarkup,sourceMarkup,mention,validPoint,distanceKm,midpoint};
 if(typeof module==='object'&&module.exports)module.exports=api;else root.LBI_ARTICLE_GEO=api;
})(typeof globalThis!=='undefined'?globalThis:this);
