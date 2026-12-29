'use strict';
// Carte France métropolitaine (incl. Corse). Aucun appel à la position personnelle.
// Tracés IGN Admin Express COG 2018, Licence ouverte Etalab, simplification Grégoire David.
(function(){
 const CITIES=[
  {name:'Lille',lat:50.63,lon:3.06,dx:18,dy:-4},
  {name:'Brest',lat:48.39,lon:-4.49,dx:-2,dy:18},
  {name:'Caen',lat:49.18,lon:-.36,dx:-4,dy:-7},
  {name:'Rennes',lat:48.11,lon:-1.68,dx:-2,dy:24},
  {name:'Paris',lat:48.86,lon:2.35,dx:8,dy:4},
  {name:'Strasbourg',lat:48.58,lon:7.75,dx:4,dy:12},
  {name:'Nantes',lat:47.22,lon:-1.55,dx:-12,dy:18},
  {name:'Dijon',lat:47.32,lon:5.04,dx:13,dy:0},
  {name:'Clermont-Ferrand',lat:45.78,lon:3.08,dx:-45,dy:-19,short:'Clermont'},
  {name:'Lyon',lat:45.76,lon:4.83,dx:28,dy:17},
  {name:'Bordeaux',lat:44.84,lon:-.58,dx:-15,dy:12},
  {name:'Toulouse',lat:43.60,lon:1.44,dx:-10,dy:21},
  {name:'Montpellier',lat:43.61,lon:3.88,dx:-2,dy:-22},
  {name:'Marseille',lat:43.30,lon:5.37,dx:6,dy:23},
  {name:'Nice',lat:43.70,lon:7.26,dx:7,dy:-19},
  {name:'Ajaccio',lat:41.92,lon:8.74,dx:-38,dy:20}
 ];
 Object.assign(D,{
  fw_title:['Météo de la France','Weather in France','El tiempo en Francia'],
  fw_sub:['France métropolitaine et Corse','Metropolitan France and Corsica','Francia metropolitana y Córcega'],
  fw_intro:['Le temps et les températures en ce moment.','Weather and temperatures right now.','El tiempo y las temperaturas en este momento.'],
  fw_loading:['Chargement des données météo…','Loading weather data…','Cargando los datos meteorológicos…'],
  fw_missing:['Données météo temporairement indisponibles.','Weather data temporarily unavailable.','Datos meteorológicos temporalmente no disponibles.'],
  fw_partial:['Certaines villes sont momentanément indisponibles.','Some cities are temporarily unavailable.','Algunas ciudades no están disponibles temporalmente.'],
  fw_update:['Actualiser','Refresh','Actualizar'],
  fw_zoom_in:['Agrandir la carte (+50 %)','Enlarge map (+50%)','Ampliar mapa (+50 %)'],
  fw_zoom_out:['Revenir à la France entière','Fit all of France','Ver Francia entera'],
  fw_zoom_hint:['Double-tap sur la carte pour zoomer · faire glisser pour se déplacer','Double tap map to zoom · drag to move','Doble toque en el mapa para ampliar · desliza para mover'],
  fw_timestamp:['Conditions à {h} (heure de Paris) · {d}','Conditions at {h} (Paris time) · {d}','Condiciones a las {h} (hora de París) · {d}'],
  fw_details:['Détails par ville : températures du jour','City details: today’s temperatures','Detalles por ciudad: temperaturas del día'],
  fw_current:['En ce moment','Now','Ahora'],
  fw_min:['Min.','Min.','Mín.'],
  fw_max:['Max.','Max.','Máx.'],
  fw_city:['Ville','City','Ciudad'],
  fw_condition:['Temps','Weather','Tiempo'],
  fw_map_alt:['Carte météo de France métropolitaine et de Corse avec les températures actuelles de 16 villes. Les données détaillées sont dans le tableau ci-dessous.','Weather map of metropolitan France and Corsica with current temperatures for 16 cities. Details are in the table below.','Mapa del tiempo de la Francia metropolitana y Córcega con temperaturas actuales de 16 ciudades. Los detalles están en la tabla de abajo.'],
  fw_sun:['Ensoleillé','Sunny','Soleado'],fw_clear:['Ciel peu nuageux','Mostly clear','Poco nuboso'],
  fw_cloud:['Nuageux','Cloudy','Nublado'],fw_fog:['Brouillard','Fog','Niebla'],
  fw_rain:['Pluie','Rain','Lluvia'],fw_snow:['Neige','Snow','Nieve'],fw_storm:['Orages','Thunderstorms','Tormentas'],
  fw_na:['Non disponible','Unavailable','No disponible'],
  fw_leg:['Or : soleil · argent : nuages et pluie · °C : température actuelle','Gold: sun · silver: clouds and rain · °C: current temperature','Oro: sol · plata: nubes y lluvia · °C: temperatura actual'],
  fw_weather_source:['Prévisions et conditions : Open-Meteo (modèles météo).','Forecast and conditions: Open-Meteo (weather models).','Previsiones y condiciones: Open-Meteo (modelos meteorológicos).'],
  fw_map_source:['Carte : IGN Admin Express COG 2018 (Licence ouverte Etalab), simplifiée via France GeoJSON.','Map: IGN Admin Express COG 2018 (Etalab Open Licence), simplified through France GeoJSON.','Mapa: IGN Admin Express COG 2018 (licencia abierta Etalab), simplificado mediante France GeoJSON.']
 });
 if(typeof EXTRA_I18N!=='undefined')Object.assign(EXTRA_I18N,{
  fw_title:['Wetter in Frankreich','Meteo in Francia','الطقس في فرنسا','法国天气'],
  fw_sub:['Europäisches Frankreich und Korsika','Francia metropolitana e Corsica','فرنسا الأوروبية وكورسيكا','法国本土及科西嘉岛'],
  fw_intro:['Aktuelles Wetter und Temperaturen.','Il tempo e le temperature del momento.','حالة الطقس ودرجات الحرارة الآن.','当前天气与气温。'],
  fw_loading:['Wetterdaten werden geladen…','Caricamento dei dati meteo…','جارٍ تحميل بيانات الطقس…','正在加载天气数据…'],
  fw_missing:['Wetterdaten vorübergehend nicht verfügbar.','Dati meteo temporaneamente non disponibili.','بيانات الطقس غير متاحة مؤقتًا.','天气数据暂不可用。'],
  fw_partial:['Einige Städte sind vorübergehend nicht verfügbar.','Alcune città non sono momentaneamente disponibili.','بيانات بعض المدن غير متاحة مؤقتًا.','部分城市暂无数据。'],
  fw_update:['Aktualisieren','Aggiorna','تحديث','刷新'],
  fw_zoom_in:['Karte vergrößern (+50 %)','Ingrandisci mappa (+50%)','تكبير الخريطة (+50٪)','放大地图（+50%）'],
  fw_zoom_out:['Ganz Frankreich anzeigen','Mostra tutta la Francia','عرض فرنسا كاملة','查看法国全图'],
  fw_zoom_hint:['Doppeltippen zum Zoomen · zum Verschieben wischen','Doppio tocco per ingrandire · trascina per spostare','انقر مرتين للتكبير · اسحب للتنقل','双击地图缩放 · 滑动移动'],
  fw_timestamp:['Wetter um {h} (Pariser Zeit) · {d}','Condizioni alle {h} (ora di Parigi) · {d}','الطقس في الساعة {h} (بتوقيت باريس) · {d}','{d} · 巴黎时间 {h} 的天气'],
  fw_details:['Details nach Stadt: Tagestemperaturen','Dettagli per città: temperature del giorno','تفاصيل المدن: درجات الحرارة اليوم','各城市详情：当日气温'],
  fw_current:['Jetzt','Adesso','الآن','当前'],
  fw_min:['Min.','Min.','الصغرى','最低'],
  fw_max:['Max.','Max.','العظمى','最高'],
  fw_city:['Stadt','Città','المدينة','城市'],
  fw_condition:['Wetter','Tempo','حالة الطقس','天气'],
  fw_map_alt:['Wetterkarte des europäischen Frankreichs und Korsikas mit aktuellen Temperaturen in 16 Städten. Einzelheiten stehen in der Tabelle unten.','Mappa meteo della Francia metropolitana e della Corsica con temperature attuali di 16 città. I dettagli sono nella tabella qui sotto.','خريطة الطقس لفرنسا الأوروبية وكورسيكا مع درجات الحرارة الحالية في 16 مدينة. التفاصيل في الجدول أدناه.','法国本土及科西嘉岛天气图，显示16座城市的当前气温。详情见下方表格。'],
  fw_sun:['Sonnig','Soleggiato','مشمس','晴'],
  fw_clear:['Überwiegend klar','Poco nuvoloso','غائم جزئيًا','少云'],
  fw_cloud:['Bewölkt','Nuvoloso','غائم','多云'],
  fw_fog:['Nebel','Nebbia','ضباب','雾'],
  fw_rain:['Regen','Pioggia','مطر','雨'],
  fw_snow:['Schnee','Neve','ثلج','雪'],
  fw_storm:['Gewitter','Temporali','عواصف رعدية','雷暴'],
  fw_na:['Nicht verfügbar','Non disponibile','غير متاح','不可用'],
  fw_leg:['Gold: Sonne · Silber: Wolken und Regen · °C: aktuelle Temperatur','Oro: sole · argento: nuvole e pioggia · °C: temperatura attuale','ذهبي: شمس · فضي: سحب وأمطار · °C: الحرارة الحالية','金色：晴天 · 银色：云和雨 · °C：当前气温'],
  fw_weather_source:['Vorhersagen und aktuelle Bedingungen: Open-Meteo (Wettermodelle).','Previsioni e condizioni: Open-Meteo (modelli meteorologici).','التوقعات والحالة الحالية: Open-Meteo (نماذج الطقس).','天气与预报：Open-Meteo（气象模型）。'],
  fw_map_source:['Karte: IGN Admin Express COG 2018 (Etalab Open Licence), vereinfacht über France GeoJSON.','Mappa: IGN Admin Express COG 2018 (licenza aperta Etalab), semplificata tramite France GeoJSON.','الخريطة: IGN Admin Express COG 2018 (ترخيص Etalab المفتوح)، مبسطة عبر France GeoJSON.','地图：IGN Admin Express COG 2018（Etalab 开放许可），经 France GeoJSON 简化。']
 });
 const TTL=10*60*1000;
 let snapshot=null,pending=null,error=false,loadedAt=0,zoomed=false,down=null,lastTap=null,lastTouch=-Infinity;
 const finite=v=>typeof v==='number'&&Number.isFinite(v);
 const project=c=>[(c.lon+5.25)*44.5+70,(51.3-c.lat)*65.4+45];
 function kind(code){
  if(!finite(code))return 'na';
  if(code===0)return 'sun';
  if(code===1||code===2)return 'clear';
  if(code===3)return 'cloud';
  if(code===45||code===48)return 'fog';
  if(code>=95)return 'storm';
  if((code>=71&&code<=77)||code===85||code===86)return 'snow';
  if(code>=51&&code<=82)return 'rain';
  return 'na';
 }
 function icon(k){
  const sun='<g fill="none" stroke="#f0c76b" stroke-width="2.1" stroke-linecap="round"><circle cx="0" cy="0" r="5.6" fill="#dfb74f"/><path d="M0 -12V-9 M0 9V12 M-12 0H-9 M9 0H12 M-8.5 -8.5L-6.4 -6.4 M8.5 -8.5L6.4 -6.4 M-8.5 8.5L-6.4 6.4 M8.5 8.5L6.4 6.4"/></g>';
  const cloud='<path d="M-11 5 Q-16 5 -16 0 Q-16 -5 -11 -5 Q-10 -12 -3 -12 Q3 -12 5 -6 Q13 -7 13 0 Q13 5 7 5Z" fill="#b9bec5" stroke="#e5e8eb" stroke-width="1"/>';
  if(k==='sun')return sun;
  if(k==='clear')return '<g transform="translate(-5 -3) scale(.8)">'+sun+'</g><g transform="translate(5 4) scale(.67)">'+cloud+'</g>';
  if(k==='cloud')return cloud;
  if(k==='fog')return '<g stroke="#c6cbd0" stroke-width="2" stroke-linecap="round"><path d="M-12 -6H12 M-9 0H9 M-13 6H13"/></g>';
  if(k==='rain')return cloud+'<path d="M-9 9L-12 15 M0 9L-3 15 M9 9L6 15" stroke="#d8e0e8" fill="none" stroke-width="2" stroke-linecap="round"/>';
  if(k==='snow')return cloud+'<g fill="#e0e5e9"><circle cx="-9" cy="11" r="2"/><circle cx="0" cy="15" r="2"/><circle cx="9" cy="11" r="2"/></g>';
  if(k==='storm')return cloud+'<path d="M3 5L-4 14H1L-2 21L9 10H3Z" fill="#f1ca6d"/>';
  return '<path d="M-6 0H6" stroke="#999" stroke-width="2" stroke-linecap="round"/>';
 }
 const deg=v=>finite(v)?num(v,0)+'°':'—';
 function decode(raw){
  if(!Array.isArray(raw)||raw.length!==CITIES.length)throw Error('Incomplete response');
  const rows=raw.map((r,i)=>{
   const c=r?.current,d=r?.daily,day=d?.time?.[0],time=c?.time;
   if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(time||'')||day!==time.slice(0,10)||!finite(c?.temperature_2m)||kind(c?.weather_code)==='na')return {...CITIES[i]};
   return {...CITIES[i],temp:c.temperature_2m,code:c.weather_code,min:d.temperature_2m_min?.[0],max:d.temperature_2m_max?.[0],time,day};
  });
  const timestamp=rows.find(r=>r.time)?.time;
  if(!timestamp)throw Error('No current weather');
  // Une ville dont le créneau est différent n'est pas assimilée au même relevé.
  return {time:timestamp,day:timestamp.slice(0,10),rows:rows.map((r,i)=>r.time===timestamp?r:{...CITIES[i]})};
 }
 function mapHtml(rows){
  const markers=rows.map(c=>{
   const [x,y]=project(c),tx=x+c.dx,ty=y+c.dy,name=c.short||c.name,k=kind(c.code);
   const detail=c.name+' · '+t('fw_'+k)+' · '+deg(c.temp)+(finite(c.temp)?'C':'');
   // Un point or positionne la ville, le cartouche est légèrement décalé pour éviter les chevauchements.
   return `<g class="fw-marker"><title>${esc(detail)}</title><path d="M${x.toFixed(1)} ${y.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}" stroke="#b69448" stroke-width="1" opacity=".8"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#eac66a"/><g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)})"><rect class="fw-label-bg" x="-54" y="-17" width="108" height="43" rx="8"/><text class="fw-city-label" text-anchor="middle" y="-2">${esc(name)}</text><g transform="translate(-20 13) scale(.57)">${icon(k)}</g><text class="fw-temp-label" x="2" y="18">${esc(deg(c.temp))}</text></g></g>`;
  }).join('');
  return `<svg class="fw-map" viewBox="0 0 760 740" role="img" aria-label="${esc(t('fw_map_alt'))}"><title>${esc(t('fw_sub'))}</title><image href="./assets/france-regions.svg" x="0" y="0" width="760" height="740"/>${markers}</svg>`;
 }
 function table(rows){
  return `<details class="fw-details"><summary>${esc(t('fw_details'))}</summary><div class="fw-table-scroll"><table class="fw-table"><thead><tr><th scope="col">${esc(t('fw_city'))}</th><th scope="col">${esc(t('fw_condition'))}</th><th scope="col">${esc(t('fw_current'))}</th><th scope="col">${esc(t('fw_min'))}</th><th scope="col">${esc(t('fw_max'))}</th></tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${esc(r.name)}</th><td>${esc(t('fw_'+kind(r.code)))}</td><td>${esc(deg(r.temp))}</td><td>${esc(deg(r.min))}</td><td>${esc(deg(r.max))}</td></tr>`).join('')}</tbody></table></div></details>`;
 }
 function statusText(){
  if(error)return t('fw_missing');
  if(!snapshot)return t('fw_loading');
  const partial=snapshot.rows.some(r=>!finite(r.temp))?' · '+t('fw_partial'):'';
  return t('fw_timestamp',{h:snapshot.time.slice(11,16),d:fmtDate(snapshot.day)})+partial;
 }
 function contents(){
  const rows=(!error&&snapshot)?.rows||CITIES;
  return `<div class="fw-status" role="status">${esc(statusText())}</div><div class="fw-map-tools"><button type="button" class="fw-zoom-btn" data-fw-zoom aria-pressed="${zoomed}">${esc(t(zoomed?'fw_zoom_out':'fw_zoom_in'))}</button><span class="fw-zoom-hint">${esc(t('fw_zoom_hint'))}</span></div><div class="fw-map-frame${zoomed?' fw-zoomed':''}" tabindex="0" role="region" aria-label="${esc(t('fw_map_alt'))}">${mapHtml(rows)}</div><p class="fw-legend">${esc(t('fw_leg'))}</p>${table(rows)}`;
 }
 function render(){
  return `<section class="fw-page" aria-labelledby="fw-heading"><div class="fw-title-row"><div><p class="fw-kicker">${esc(t('fw_sub'))}</p><h1 id="fw-heading">${esc(t('fw_title'))}</h1></div><button type="button" class="fw-refresh" data-fw-refresh>${esc(t('fw_update'))}</button></div><p class="fw-intro">${esc(t('fw_intro'))}</p><div id="fw-content">${contents()}</div><p class="fw-source"><a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">${esc(t('fw_weather_source'))}</a><br><a href="https://github.com/gregoiredavid/france-geojson" target="_blank" rel="noopener noreferrer">${esc(t('fw_map_source'))}</a></p></section>`;
 }
 function repaint(){
  const el=document.getElementById('fw-content');
  if(el){const old=el.querySelector('.fw-map-frame'),pos=old?[old.scrollLeft,old.scrollTop]:null;el.innerHTML=contents();const frame=el.querySelector('.fw-map-frame');if(frame&&pos&&zoomed){frame.scrollLeft=pos[0];frame.scrollTop=pos[1];}}
 }
 async function load(force=false){
  if(pending)return pending;
  if(!force&&loadedAt&&Date.now()-loadedAt<TTL)return;
  loadedAt=Date.now();error=false;snapshot=null;repaint();
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  pending=(async()=>{
   try{
    const lat=CITIES.map(c=>c.lat).join(','),lon=CITIES.map(c=>c.lon).join(',');
    const url=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=Europe%2FParis&forecast_days=1`;
    const r=await fetch(url,{signal:controller.signal,cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);
    snapshot=decode(await r.json());
   }catch(_){error=true;snapshot=null;}
   finally{clearTimeout(timer);pending=null;repaint();}
  })();
  return pending;
 }
 function mount(){
  if(document.getElementById('fw-content'))return load();
 }
 // Keep the tapped point near the same place when the map grows, then allow native scroll/pan.
 function changeZoom(frame,clientX,clientY){
  if(!frame)return;
  const rect=frame.getBoundingClientRect(),x=Number.isFinite(clientX)?clientX-rect.left:rect.width/2,y=Number.isFinite(clientY)?clientY-rect.top:rect.height/2;
  const prevX=frame.scrollLeft,prevY=frame.scrollTop;
  zoomed=!zoomed;frame.classList.toggle('fw-zoomed',zoomed);
  if(zoomed){frame.scrollLeft=(prevX+x)*1.5-x;frame.scrollTop=(prevY+y)*1.5-y;}else{frame.scrollLeft=0;frame.scrollTop=0;}
  const btn=document.querySelector('[data-fw-zoom]');if(btn){btn.setAttribute('aria-pressed',String(zoomed));btn.textContent=t(zoomed?'fw_zoom_out':'fw_zoom_in');}
 }
 document.addEventListener('pointerdown',e=>{const frame=e.target.closest?.('.fw-map-frame');if(frame&&e.pointerType!=='mouse'&&e.isPrimary){down={x:e.clientX,y:e.clientY,id:e.pointerId,frame};}});
 document.addEventListener('pointercancel',()=>{down=null;lastTap=null;});
 document.addEventListener('pointerup',e=>{
  if(e.pointerType==='mouse'||!e.isPrimary||!down||down.id!==e.pointerId)return;
  const frame=down.frame,now=performance.now(),p={x:e.clientX,y:e.clientY,t:now,frame};lastTouch=now;
  const moved=Math.hypot(p.x-down.x,p.y-down.y)>12;down=null;
  if(moved){lastTap=null;return;}
  if(lastTap&&lastTap.frame===frame&&now-lastTap.t<=400&&Math.hypot(p.x-lastTap.x,p.y-lastTap.y)<=30){lastTap=null;changeZoom(frame,p.x,p.y);}
  else lastTap=p;
 });
 document.addEventListener('dblclick',e=>{const frame=e.target.closest?.('.fw-map-frame');if(frame){e.preventDefault();if(performance.now()-lastTouch>700)changeZoom(frame,e.clientX,e.clientY);}});
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-fw-zoom]'))changeZoom(document.querySelector('.fw-map-frame'));
  if(e.target.closest('[data-fw-refresh]'))load(true);
 });
 window.LBI_FRANCE_WEATHER={render,mount};
})();
