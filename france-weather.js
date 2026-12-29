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
  fw_zoom_hint:['Double-tap : zoom · toucher un département pour le détailler · glisser pour se déplacer','Double tap to zoom · tap a department for details · swipe to pan','Doble toque para ampliar · toca un departamento para ver detalles · desliza para mover'],
  fw_pan_hint:['Double-tap : zoom · glisser pour se déplacer','Double tap to zoom · swipe to pan','Doble toque para ampliar · desliza para mover'],
  fw_dept:['Département','Department','Departamento'],
  fw_choose:['France entière — choisir un département','All France — choose a department','Toda Francia — elige un departamento'],
  fw_dept_back:['← France entière','← All France','← Toda Francia'],
  fw_dept_title:['Météo · {name} ({code})','Weather · {name} ({code})','El tiempo · {name} ({code})'],
  fw_dept_alt:['Carte météo des principales communes de {name} ({code}).','Weather map of the main towns of {name} ({code}).','Mapa del tiempo de los principales municipios de {name} ({code}).'],
  fw_dept_wait:['Chargement des départements…','Loading departments…','Cargando departamentos…'],
  fw_dept_missing:['Départements momentanément indisponibles.','Departments temporarily unavailable.','Departamentos temporalmente no disponibles.'],
  fw_dept_source:['Communes et centres géographiques : API Découpage administratif.','Municipalities and geographic centres: French administrative boundary API.','Municipios y centros geográficos: API administrativa francesa.'],
  fw_fit_dept:['Revenir au département entier','Fit the whole department','Ver todo el departamento'],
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
  fw_zoom_hint:['Doppeltippen zum Zoomen · Département antippen · wischen zum Verschieben','Doppio tocco per ingrandire · tocca un dipartimento · scorri per spostare','انقر مرتين للتكبير · المس إقليمًا للتفاصيل · اسحب للتنقل','双击缩放 · 点击省级行政区查看详情 · 滑动移动'],
  fw_pan_hint:['Doppeltippen zum Zoomen · wischen zum Verschieben','Doppio tocco per ingrandire · scorri per spostare','انقر مرتين للتكبير · اسحب للتنقل','双击缩放 · 滑动移动'],
  fw_dept:['Département','Dipartimento','الإقليم','省级行政区'],
  fw_choose:['Ganz Frankreich — Département wählen','Tutta la Francia — scegli un dipartimento','فرنسا كاملة — اختر إقليمًا','法国全图 — 选择省级行政区'],
  fw_dept_back:['← Ganz Frankreich','← Tutta la Francia','← فرنسا كاملة','← 法国全图'],
  fw_dept_title:['Wetter · {name} ({code})','Meteo · {name} ({code})','الطقس · {name} ({code})','天气 · {name}（{code}）'],
  fw_dept_alt:['Wetterkarte der wichtigsten Gemeinden von {name} ({code}).','Mappa meteo dei principali comuni di {name} ({code}).','خريطة الطقس لأهم مدن {name} ({code}).','{name}（{code}）主要城市天气图。'],
  fw_dept_wait:['Départements werden geladen…','Caricamento dei dipartimenti…','جارٍ تحميل الأقاليم…','正在加载省级行政区…'],
  fw_dept_missing:['Départements vorübergehend nicht verfügbar.','Dipartimenti temporaneamente non disponibili.','الأقاليم غير متاحة مؤقتًا.','省级行政区暂不可用。'],
  fw_dept_source:['Gemeinden und geografische Zentren: französische Verwaltungsgrenzen-API.','Comuni e centri geografici: API amministrativa francese.','المدن والمراكز الجغرافية: واجهة التقسيم الإداري الفرنسية.','市镇与地理中心：法国行政区划 API。'],
  fw_fit_dept:['Ganzes Département anzeigen','Mostra il dipartimento intero','عرض الإقليم كاملًا','查看整个省级行政区'],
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
 const cache=new Map(),requests=new Map();
 let departments=[],deptLoading=null,deptError=false,selected='',zoomed=false,down=null,lastTap=null,lastTouch=-Infinity,lastZoom=-Infinity,selectionTimer=null,mouseDrag=null,lastDrag=-Infinity;
 const currentDept=()=>departments.find(d=>d.code===selected)||null;
 const activeCities=()=>currentDept()?.cities||CITIES;
 const key=()=>selected||'FR';
 const state=()=>cache.get(key())||{snapshot:null,error:false,loadedAt:0};
 const zoomText=()=>zoomed?t(currentDept()?'fw_fit_dept':'fw_zoom_out'):t('fw_zoom_in');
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
 function decode(raw,cities){
  raw=Array.isArray(raw)?raw:[raw];
  if(raw.length!==cities.length)throw Error('Incomplete response');
  const rows=raw.map((r,i)=>{
   const c=r?.current,d=r?.daily,day=d?.time?.[0],time=c?.time;
   if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(time||'')||day!==time.slice(0,10)||!finite(c?.temperature_2m)||kind(c?.weather_code)==='na')return {...cities[i]};
   return {...cities[i],temp:c.temperature_2m,code:c.weather_code,min:d.temperature_2m_min?.[0],max:d.temperature_2m_max?.[0],time,day};
  });
  const timestamp=rows.find(r=>r.time)?.time;
  if(!timestamp)throw Error('No current weather');
  // Une ville dont le créneau est différent n'est pas assimilée au même relevé.
  return {time:timestamp,day:timestamp.slice(0,10),rows:rows.map((r,i)=>r.time===timestamp?r:{...cities[i]})};
 }
 function deptProjection(d){
  const [x0,y0,x1,y1]=d.bounds,s=Math.min(570/Math.max(1,x1-x0),565/Math.max(1,y1-y0));
  const tx=380-(x0+x1)/2*s,ty=370-(y0+y1)/2*s;
  return {s,tx,ty,point:c=>{const [x,y]=project(c);return [tx+s*x,ty+s*y];}};
 }
 // Place transparent names and temperatures outside dense groups of towns, with short leaders.
 function deptLabels(rows,point){
  const used=[];
  return rows.map((c,i)=>{
   const [x,y]=point(c),w=Math.min(250,Math.max(74,c.name.length*11)),h=57;
   const opts=[[0,-48],[0,52],[80,0],[-80,0],[90,-55],[-90,-55],[90,55],[-90,55],[0,100],[0,-100],[150,0],[-150,0],[160,75],[-160,75],[160,-75],[-160,-75]];
   const candidates=opts.map(([dx,dy])=>{const tx=Math.max(w/2+12,Math.min(748-w/2,x+dx)),ty=Math.max(42,Math.min(690,y+dy));return {tx,ty,box:[tx-w/2,ty-22,tx+w/2,ty+35],distance:Math.hypot(tx-x,ty-y)};});
   const score=v=>v.distance+used.reduce((n,b)=>n+Math.max(0,Math.min(v.box[2],b[2])-Math.max(v.box[0],b[0]))*Math.max(0,Math.min(v.box[3],b[3])-Math.max(v.box[1],b[1]))*4,0);
   candidates.sort((v,b)=>score(v)-score(b));const p=candidates[0];used.push(p.box);
   return {...c,x,y,tx:p.tx,ty:p.ty};
  });
 }
 function marker(c,dept=false){
  const [px,py]=project(c),x=dept?c.x:px,y=dept?c.y:py,tx=dept?c.tx:x+c.dx,ty=dept?c.ty:y+c.dy,name=c.short||c.name,k=kind(c.code);
  const title=c.name+' · '+t('fw_'+k)+' · '+deg(c.temp)+(finite(c.temp)?'C':'');
  const fit=dept&&name.length>23?' textLength="250" lengthAdjust="spacingAndGlyphs"':'';
  return `<g class="fw-marker"><title>${esc(title)}</title><path d="M${x.toFixed(1)} ${y.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}" stroke="#b69448" stroke-width="1" opacity=".8"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#eac66a"/><g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)})"><text class="fw-city-label" text-anchor="middle" y="${dept?-8:-2}"${fit}>${esc(name)}</text><g transform="translate(${dept?-22:-19} ${dept?17:13}) scale(${dept ? .75 : .62})">${icon(k)}</g><text class="fw-temp-label" x="2" y="${dept?24:18}">${esc(deg(c.temp))}</text></g></g>`;
 }
 function mapHtml(rows){
  const d=currentDept();
  if(d){const proj=deptProjection(d),markers=deptLabels(rows,proj.point).map(c=>marker(c,true)).join(''),alt=t('fw_dept_alt',{name:d.name,code:d.code});
   return `<svg class="fw-map fw-dept-map" viewBox="0 0 760 740" role="img" aria-label="${esc(alt)}"><title>${esc(alt)}</title><path class="fw-dept-outline" d="${esc(d.path)}" transform="translate(${proj.tx} ${proj.ty}) scale(${proj.s})" fill-rule="evenodd" vector-effect="non-scaling-stroke"/>${markers}</svg>`;
  }
  const overlays=departments.map(d=>`<path data-fw-dept="${esc(d.code)}" class="fw-dept-target" d="${esc(d.path)}" fill-rule="evenodd"><title>${esc(d.code+' · '+d.name)}</title></path>`).join('');
  return `<svg class="fw-map" viewBox="0 0 760 740" role="img" aria-label="${esc(t('fw_map_alt'))}"><title>${esc(t('fw_sub'))}</title><image href="./assets/france-regions.svg" x="0" y="0" width="760" height="740"/>${overlays}${rows.map(c=>marker(c)).join('')}</svg>`;
 }
 function table(rows){
  return `<details class="fw-details"><summary>${esc(t('fw_details'))}</summary><div class="fw-table-scroll"><table class="fw-table"><thead><tr><th scope="col">${esc(t('fw_city'))}</th><th scope="col">${esc(t('fw_condition'))}</th><th scope="col">${esc(t('fw_current'))}</th><th scope="col">${esc(t('fw_min'))}</th><th scope="col">${esc(t('fw_max'))}</th></tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${esc(r.name)}</th><td>${esc(t('fw_'+kind(r.code)))}</td><td>${esc(deg(r.temp))}</td><td>${esc(deg(r.min))}</td><td>${esc(deg(r.max))}</td></tr>`).join('')}</tbody></table></div></details>`;
 }
 function statusText(){
  const {snapshot,error}=state();
  if(error)return t('fw_missing');
  if(!snapshot)return t('fw_loading');
  const partial=snapshot.rows.some(r=>!finite(r.temp))?' · '+t('fw_partial'):'';
  return t('fw_timestamp',{h:snapshot.time.slice(11,16),d:fmtDate(snapshot.day)})+partial;
 }
 function contents(){
  const st=state(),d=currentDept(),rows=(!st.error&&st.snapshot)?.rows||activeCities(),alt=d?t('fw_dept_alt',{name:d.name,code:d.code}):t('fw_map_alt');
  const options=departments.map(x=>`<option value="${esc(x.code)}"${selected===x.code?' selected':''}>${esc(x.code+' · '+x.name)}</option>`).join('');
  return `<div class="fw-dept-picker"><label for="fw-dept-select">${esc(t('fw_dept'))}</label><select id="fw-dept-select" ${departments.length?'':'disabled'}><option value="">${esc(t(departments.length?'fw_choose':deptError?'fw_dept_missing':'fw_dept_wait'))}</option>${options}</select>${d?`<button type="button" class="fw-zoom-btn" data-fw-back>${esc(t('fw_dept_back'))}</button>`:''}</div>${d?`<h2 class="fw-dept-title">${esc(t('fw_dept_title',{name:d.name,code:d.code}))}</h2>`:''}<div class="fw-status" role="status">${esc(statusText())}</div><div class="fw-map-tools"><button type="button" class="fw-zoom-btn" data-fw-zoom aria-pressed="${zoomed}">${esc(zoomText())}</button><span class="fw-zoom-hint">${esc(t(d?'fw_pan_hint':'fw_zoom_hint'))}</span></div><div class="fw-map-frame${zoomed?' fw-zoomed':''}" tabindex="0" role="region" aria-label="${esc(alt)}">${mapHtml(rows)}</div><p class="fw-legend">${esc(t('fw_leg'))}</p>${table(rows)}`;
 }
 function render(){
  return `<section class="fw-page" aria-labelledby="fw-heading"><div class="fw-title-row"><div><p class="fw-kicker">${esc(t('fw_sub'))}</p><h1 id="fw-heading">${esc(t('fw_title'))}</h1></div><button type="button" class="fw-refresh" data-fw-refresh>${esc(t('fw_update'))}</button></div><p class="fw-intro">${esc(t('fw_intro'))}</p><div id="fw-content">${contents()}</div><p class="fw-source"><a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">${esc(t('fw_weather_source'))}</a><br><a href="https://github.com/gregoiredavid/france-geojson" target="_blank" rel="noopener noreferrer">${esc(t('fw_map_source'))}</a><br><a href="https://geo.api.gouv.fr/decoupage-administratif/communes" target="_blank" rel="noopener noreferrer">${esc(t('fw_dept_source'))}</a></p></section>`;
 }
 function repaint(reset=false){
  const el=document.getElementById('fw-content');
  if(el){const old=el.querySelector('.fw-map-frame'),pos=!reset&&old?[old.scrollLeft,old.scrollTop]:null;el.innerHTML=contents();const frame=el.querySelector('.fw-map-frame');if(frame&&pos&&zoomed){frame.scrollLeft=pos[0];frame.scrollTop=pos[1];}}
 }
 async function ensureDepartments(){
  if(departments.length||deptLoading)return deptLoading;
  deptError=false;
  deptLoading=(async()=>{try{
   const r=await fetch('./assets/weather-departments.json',{signal:AbortSignal.timeout(12000)});if(!r.ok)throw Error('departments');
   const j=await r.json();if(!Array.isArray(j.departments)||j.departments.length!==96||!j.departments.every(d=>/^\d{2}$|^2[AB]$/.test(d.code)&&d.path&&d.bounds?.length===4&&d.cities?.length))throw Error('invalid department data');
   departments=j.departments;
  }catch(_){deptError=true;}finally{deptLoading=null;repaint();}})();return deptLoading;
 }
 async function load(force=false){
  const scope=key(),cities=activeCities(),old=cache.get(scope);
  if(requests.has(scope))return requests.get(scope);
  if(!force&&old?.snapshot&&Date.now()-old.loadedAt<TTL)return;
  cache.set(scope,{snapshot:old?.snapshot||null,error:false,loadedAt:Date.now()});repaint();
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  const pending=(async()=>{
   try{
    const lat=cities.map(c=>c.lat).join(','),lon=cities.map(c=>c.lon).join(',');
    const url=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=Europe%2FParis&forecast_days=1`;
    const r=await fetch(url,{signal:controller.signal,cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);
    cache.set(scope,{snapshot:decode(await r.json(),cities),error:false,loadedAt:Date.now()});
   }catch(_){cache.set(scope,{snapshot:null,error:true,loadedAt:Date.now()});}
   finally{clearTimeout(timer);requests.delete(scope);if(scope===key())repaint();}
  })();requests.set(scope,pending);return pending;
 }
 function selectDept(code){
  if(code&&!departments.some(d=>d.code===code))return;
  clearTimeout(selectionTimer);selectionTimer=null;selected=code;zoomed=false;lastTap=null;repaint(true);load();
 }
 function mount(){
  if(document.getElementById('fw-content')){ensureDepartments();return load();}
 }
 // Keep the tapped point near the same place when the map grows, then allow native scroll/pan.
 function changeZoom(frame,clientX,clientY){
  if(!frame)return;
  const rect=frame.getBoundingClientRect(),x=Number.isFinite(clientX)?clientX-rect.left:rect.width/2,y=Number.isFinite(clientY)?clientY-rect.top:rect.height/2;
  const prevX=frame.scrollLeft,prevY=frame.scrollTop;
  clearTimeout(selectionTimer);selectionTimer=null;lastZoom=performance.now();zoomed=!zoomed;frame.classList.toggle('fw-zoomed',zoomed);
  if(zoomed){frame.scrollLeft=(prevX+x)*1.5-x;frame.scrollTop=(prevY+y)*1.5-y;}else{frame.scrollLeft=0;frame.scrollTop=0;}
  const btn=document.querySelector('[data-fw-zoom]');if(btn){btn.setAttribute('aria-pressed',String(zoomed));btn.textContent=zoomText();}
 }
 document.addEventListener('change',e=>{if(e.target.id==='fw-dept-select')selectDept(e.target.value);});
 document.addEventListener('pointerdown',e=>{
  const frame=e.target.closest?.('.fw-map-frame');if(!frame)return;
  if(e.pointerType==='mouse'&&e.button===0&&zoomed){mouseDrag={frame,x:e.clientX,y:e.clientY,left:frame.scrollLeft,top:frame.scrollTop,moved:false};}
  else if(e.pointerType!=='mouse'&&e.isPrimary){down={x:e.clientX,y:e.clientY,id:e.pointerId,frame};}
 });
 document.addEventListener('pointermove',e=>{if(!mouseDrag||e.pointerType!=='mouse'||!(e.buttons&1))return;const dx=e.clientX-mouseDrag.x,dy=e.clientY-mouseDrag.y;if(Math.hypot(dx,dy)>6)mouseDrag.moved=true;if(mouseDrag.moved){mouseDrag.frame.scrollLeft=mouseDrag.left-dx;mouseDrag.frame.scrollTop=mouseDrag.top-dy;e.preventDefault();}});
 document.addEventListener('pointercancel',()=>{down=null;lastTap=null;mouseDrag=null;clearTimeout(selectionTimer);selectionTimer=null;});
 document.addEventListener('pointerup',e=>{
  if(e.pointerType==='mouse'){if(mouseDrag?.moved)lastDrag=performance.now();mouseDrag=null;return;}
  if(!e.isPrimary||!down||down.id!==e.pointerId)return;
  const frame=down.frame,now=performance.now(),p={x:e.clientX,y:e.clientY,t:now,frame};lastTouch=now;
  const moved=Math.hypot(p.x-down.x,p.y-down.y)>12;down=null;
  if(moved){lastTap=null;return;}
  if(lastTap&&lastTap.frame===frame&&now-lastTap.t<=400&&Math.hypot(p.x-lastTap.x,p.y-lastTap.y)<=30){lastTap=null;changeZoom(frame,p.x,p.y);}
  else lastTap=p;
 });
 document.addEventListener('dblclick',e=>{const frame=e.target.closest?.('.fw-map-frame');if(frame){e.preventDefault();clearTimeout(selectionTimer);selectionTimer=null;if(performance.now()-lastTouch>700&&performance.now()-lastDrag>350)changeZoom(frame,e.clientX,e.clientY);}});
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-fw-zoom]')){changeZoom(document.querySelector('.fw-map-frame'));return;}
  if(e.target.closest('[data-fw-back]')){selectDept('');return;}
  if(e.target.closest('[data-fw-refresh]')){ensureDepartments();load(true);return;}
  const target=e.target.closest?.('[data-fw-dept]');
  if(target&&!selected&&performance.now()-lastZoom>500&&performance.now()-lastDrag>350){
   const code=target.getAttribute('data-fw-dept');clearTimeout(selectionTimer);
   // A second tap/double-click is reserved for zoom, not department navigation.
   selectionTimer=setTimeout(()=>{if(!selected)selectDept(code);},440);
  }
 });
 window.LBI_FRANCE_WEATHER={render,mount};
})();
