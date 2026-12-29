'use strict';
// A new real city photograph for each actual edition. Local, licensed files only.
(function(){
 const CITIES=[{"id":"toronto","file":"./assets/cities/toronto.webp","names":["Toronto","Toronto","Toronto","Toronto","Toronto","تورونتو","多伦多"],"author":"Sandip Bhattacharya from Toronto, Canada","source":"https://commons.wikimedia.org/wiki/File:Toronto_skyline,_at_dusk,_2024_(52592297326).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","focal":46,"width":1280,"height":853,"title":"Toronto skyline, at dusk, 2024 (52592297326).jpg"},{"id":"bangkok-street-food","file":"./assets/cities/bangkok-street-food.webp","names":["Bangkok","Bangkok","Bangkok","Bangkok","Bangkok","بانكوك","曼谷"],"author":"Radek Kucharski","source":"https://commons.wikimedia.org/wiki/File:Bangkok_Street_Food.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","focal":52,"width":1280,"height":854,"title":"Bangkok Street Food.jpg"},{"id":"shanghai","file":"./assets/cities/shanghai.webp","names":["Shanghai","Shanghai","Shanghái","Shanghai","Shanghai","شنغهاي","上海"],"author":"Lloyd Tudor","source":"https://commons.wikimedia.org/wiki/File:The_skyline_of_Pudong_at_night.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":49,"width":1280,"height":853,"title":"The skyline of Pudong at night.jpg"},{"id":"chicago-metro","file":"./assets/cities/chicago-metro.webp","names":["Chicago","Chicago","Chicago","Chicago","Chicago","شيكاغو","芝加哥"],"author":"Lars Juhl Jensen","source":"https://commons.wikimedia.org/wiki/File:Chicago_L_Train_And_Cityscape_(263954441).jpeg","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0","focal":92,"width":1280,"height":854,"title":"Chicago L Train And Cityscape (263954441).jpeg"},{"id":"dubai","file":"./assets/cities/dubai.webp","names":["Dubaï","Dubai","Dubái","Dubai","Dubai","دبي","迪拜"],"author":"Amzexplorersfamily","source":"https://commons.wikimedia.org/wiki/File:Dubai_city_at_night.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":50,"width":1280,"height":805,"title":"Dubai city at night.jpg"},{"id":"rome","file":"./assets/cities/rome.webp","names":["Rome","Rome","Roma","Rom","Roma","روما","罗马"],"author":"Wilfredo Rodríguez (Wilfredor)","source":"https://commons.wikimedia.org/wiki/File:Domes_over_the_rooftops_of_Rome_at_sunset.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","focal":37,"width":1280,"height":853,"title":"Domes over the rooftops of Rome at sunset.jpg"},{"id":"new-york-taxi","file":"./assets/cities/new-york-taxi.webp","names":["New York","New York","Nueva York","New York","New York","نيويورك","纽约"],"author":"Marc-Lautenbacher","source":"https://commons.wikimedia.org/wiki/File:Yellow_cab_on_Times_Square_Manhattan_-_New_York_City.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":57,"width":1280,"height":853,"title":"Yellow cab on Times Square Manhattan - New York City.jpg"},{"id":"tokyo","file":"./assets/cities/tokyo.webp","names":["Tokyo","Tokyo","Tokio","Tokio","Tokyo","طوكيو","东京"],"author":"David Kernan","source":"https://commons.wikimedia.org/wiki/File:Minato_City,_Tokyo,_Japan.jpg","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","focal":44,"width":1280,"height":720,"title":"Minato City, Tokyo, Japan.jpg"},{"id":"mexico-street","file":"./assets/cities/mexico-street.webp","names":["Mexico","Mexico City","Ciudad de México","Mexiko-Stadt","Città del Messico","مكسيكو سيتي","墨西哥城"],"author":"Isaacvp","source":"https://commons.wikimedia.org/wiki/File:5_de_mayo_street_at_night_in_Mexico_City.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":65,"width":1267,"height":950,"title":"5 de mayo street at night in Mexico City.jpg"},{"id":"rio","file":"./assets/cities/rio.webp","names":["Rio de Janeiro","Rio de Janeiro","Río de Janeiro","Rio de Janeiro","Rio de Janeiro","ريو دي جانيرو","里约热内卢"],"author":"Wilfredo Rodríguez (Wilfredor)","source":"https://commons.wikimedia.org/wiki/File:Rio_de_Janeiro_skyline_and_Sugarloaf_Mountain_at_sunset,_Brazil_3.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","focal":48,"width":1280,"height":783,"title":"Rio de Janeiro skyline and Sugarloaf Mountain at sunset, Brazil 3.jpg"},{"id":"new-york","file":"./assets/cities/new-york.webp","names":["New York","New York","Nueva York","New York","New York","نيويورك","纽约"],"author":"Darren Johnson","source":"https://commons.wikimedia.org/wiki/File:New_York_City_Panorama_Sunset.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","focal":48,"width":1280,"height":459,"title":"New York City Panorama Sunset.jpg"},{"id":"london-offices","file":"./assets/cities/london-offices.webp","names":["Londres","London","Londres","London","Londra","لندن","伦敦"],"author":"mattbuck","source":"https://commons.wikimedia.org/wiki/File:London_MMB_%C2%ABO2_Canary_Wharf.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":47,"width":1280,"height":945,"title":"London MMB «O2 Canary Wharf.jpg"},{"id":"cape-town","file":"./assets/cities/cape-town.webp","names":["Le Cap","Cape Town","Ciudad del Cabo","Kapstadt","Città del Capo","كيب تاون","开普敦"],"author":"Matt01273","source":"https://commons.wikimedia.org/wiki/File:Cape_Town_at_dusk_from_Table_Mountain.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":64,"width":1206,"height":780,"title":"Cape Town at dusk from Table Mountain.jpg"},{"id":"hong-kong-tram","file":"./assets/cities/hong-kong-tram.webp","names":["Hong Kong","Hong Kong","Hong Kong","Hongkong","Hong Kong","هونغ كونغ","香港"],"author":"Kotaro Miyazawa","source":"https://commons.wikimedia.org/wiki/File:Hong_Kong_Night_Tram_View.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":58,"width":1280,"height":854,"title":"Hong Kong Night Tram View.jpg"},{"id":"singapore","file":"./assets/cities/singapore.webp","names":["Singapour","Singapore","Singapur","Singapur","Singapore","سنغافورة","新加坡"],"author":"Basile Morin","source":"https://commons.wikimedia.org/wiki/File:Skylines_of_the_Central_Business_District,_Singapore_at_sunset.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":42,"width":1280,"height":853,"title":"Skylines of the Central Business District, Singapore at sunset.jpg"},{"id":"london","file":"./assets/cities/london.webp","names":["Londres","London","Londres","London","Londra","لندن","伦敦"],"author":"mattbuck","source":"https://commons.wikimedia.org/wiki/File:London_MMB_%C2%BB033_River_Thames.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":52,"width":1280,"height":244,"title":"London MMB »033 River Thames.jpg"},{"id":"new-york-park","file":"./assets/cities/new-york-park.webp","names":["New York","New York","Nueva York","New York","New York","نيويورك","纽约"],"author":"Gruban / Patrick Gruban","source":"https://commons.wikimedia.org/wiki/File:Central_Park_jogging.jpg","license":"CC BY-SA 2.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0","focal":66,"width":1280,"height":854,"title":"Central Park jogging.jpg"},{"id":"sydney","file":"./assets/cities/sydney.webp","names":["Sydney","Sydney","Sídney","Sydney","Sydney","سيدني","悉尼"],"author":"DAVID ILIFF","source":"https://commons.wikimedia.org/wiki/File:Sydney_skyline_at_dusk_-_Dec_2008.jpg","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","focal":47,"width":1280,"height":507,"title":"Sydney skyline at dusk - Dec 2008.jpg"}];
 const NEWS_CITIES=[{"id":"havana","file":"./assets/cities/havana.webp","names":["La Havane","Havana","La Habana","Havanna","L’Avana","هافانا","哈瓦那"],"author":"kuhnmi","source":"https://commons.wikimedia.org/wiki/File:Blue_Car_on_the_Malecon_(48981733782).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","focal":78,"width":1280,"height":720,"title":"Blue Car on the Malecon (48981733782).jpg","archiveYear":2018}];
 const LANGS=['fr','en','es','de','it','ar','zh'];
 const LABELS=[
 ['Ville de l’édition : ','Photo : ','recadrage et étalonnage','Wikimedia Commons'],
 ['Edition city: ','Photo: ','cropped and colour-graded','Wikimedia Commons'],
 ['Ciudad de la edición: ','Foto: ','recorte y ajuste de color','Wikimedia Commons'],
 ['Stadt der Ausgabe: ','Foto: ','Ausschnitt und Farbkorrektur','Wikimedia Commons'],
 ['Città dell’edizione: ','Foto: ','ritaglio e correzione colore','Wikimedia Commons'],
 ['مدينة العدد: ','تصوير: ','قصّ الصورة وتعديل الألوان','Wikimedia Commons'],
 ['本期城市：','摄影：','裁剪及色彩调整','Wikimedia Commons']
 ];
 const ZONES={havana:'America/Havana',toronto:'America/Toronto','bangkok-street-food':'Asia/Bangkok',shanghai:'Asia/Shanghai','chicago-metro':'America/Chicago',dubai:'Asia/Dubai',rome:'Europe/Rome','new-york-taxi':'America/New_York',tokyo:'Asia/Tokyo','mexico-street':'America/Mexico_City',rio:'America/Sao_Paulo','new-york':'America/New_York','london-offices':'Europe/London','cape-town':'Africa/Johannesburg','hong-kong-tram':'Asia/Hong_Kong',singapore:'Asia/Singapore',london:'Europe/London','new-york-park':'America/New_York',sydney:'Australia/Sydney'};
 const LOCALES=['fr-FR','en-GB','es-ES','de-DE','it-IT','ar','zh-CN'];
 const COUNTRIES={havana:'CU',toronto:'CA','bangkok-street-food':'TH',shanghai:'CN','chicago-metro':'US',dubai:'AE',rome:'IT','new-york-taxi':'US',tokyo:'JP','mexico-street':'MX',rio:'BR','new-york':'US','london-offices':'GB','cape-town':'ZA','hong-kong-tram':'CN',singapore:'SG',london:'GB','new-york-park':'US',sydney:'AU'};
 const COUNTRY_FR={CU:'Cuba',CA:'Canada',TH:'Thaïlande',CN:'Chine',US:'États-Unis',AE:'Émirats arabes unis',IT:'Italie',JP:'Japon',MX:'Mexique',BR:'Brésil',GB:'Royaume-Uni',ZA:'Afrique du Sud',SG:'Singapour',AU:'Australie'};
 function captionName(city,idx){const code=COUNTRIES[city.id],name=city.names[idx];if(!code)return name;let country;try{country=new Intl.DisplayNames([LOCALES[idx]],{type:'region'}).of(code);}catch{country=COUNTRY_FR[code]||code;}return name+' · '+country;}
 function localClock(city,date,idx){
  const timeZone=ZONES[city.id], locale=LOCALES[idx];
  const day=new Intl.DateTimeFormat(locale,{timeZone,weekday:'long',day:'numeric',month:'long'}).format(date);
  const hour=new Intl.DateTimeFormat(locale,{timeZone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(date);
  return {day,hour,timeZone};
 }
 function renderClock(city,date,idx){
  const name=document.getElementById('daily-city-name'), time=document.getElementById('daily-city-time');
  if(!name||!time)return;
  const c=localClock(city,date,idx);
  name.textContent=captionName(city,idx);time.textContent=c.day+' · '+c.hour;time.dateTime=date.toISOString();
 }
 const EPOCH=Date.UTC(2026,11,28);
 function dateKey(date=new Date()){
  const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);
  const a=Object.fromEntries(p.filter(x=>['year','month','day'].includes(x.type)).map(x=>[x.type,Number(x.value)]));
  return Date.UTC(a.year,a.month-1,a.day);
 }
 let editorialCity=null,editorialDate=null,issueDate=null,issueSlot=0;
 const aliases={havana:/\b(?:la havane|la habana|havana|havanna)\b/i,toronto:/\btoronto\b/i,'bangkok-street-food':/\bbangkok\b/i,shanghai:/\bshanghai\b/i,'chicago-metro':/\bchicago\b/i,dubai:/\bdubai\b/i,rome:/\brome\b/i,'new-york-taxi':/\bnew york\b/i,tokyo:/\btokyo\b/i,'mexico-street':/\b(?:mexico city|ville de mexico|a mexico)\b/i,rio:/\brio de janeiro\b/i,'london-offices':/\b(?:londres|london)\b/i,'cape-town':/\b(?:le cap|cape town)\b/i,'hong-kong-tram':/\bhong kong\b/i,singapore:/\b(?:singapour|singapore)\b/i,sydney:/\bsydney\b/i};
 const normalize=x=>String(x||'').normalize('NFD').replace(/\p{M}/gu,'');
 function editorialChoice(story){
  if(!story||story._raw||!(story.sources||[]).length)return null;
  const title=normalize(story.title),context=normalize(story.context);
  const hits=t=>Object.entries(aliases).filter(([,re])=>re.test(t)).map(([id])=>id);
  const top=hits(title),other=hits(context);const id=top.length===1?top[0]:top.length===0&&other.length===1?other[0]:null;
  return [...NEWS_CITIES,...CITIES].find(c=>c.id===id)||null;
 }
 function setEditorialLead(story,editionDate,editionStamp){
  const before=selectCity().id, hadIssue=issueDate!==null;
  editorialCity=editorialChoice(story);editorialDate=/^\d{4}-\d{2}-\d{2}$/.test(editionDate||'')?Date.parse(editionDate+'T00:00:00Z'):null;
  const stamp=editionStamp?new Date(editionStamp):null;
  issueDate=stamp&&Number.isFinite(stamp.getTime())?dateKey(stamp):editorialDate;
  const hour=stamp&&Number.isFinite(stamp.getTime())?Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',hour:'2-digit',hourCycle:'h23'}).format(stamp)):0;
  issueSlot=hour>=22?3:hour>=17?2:hour>=10?1:0;
  if(!hadIssue||issueDate===null||selectCity().id!==before)render();
 }
 function selectCity(date=new Date()){
  const key=issueDate??dateKey(date);
  const slot=issueDate===null?0:issueSlot;
  // La première édition privilégie la ville de la Une ; les éditions
  // suivantes proposent une autre photographie (y compris les vues
  // alternatives de cette même ville quand elles existent).
  const cityViews=editorialCity&&editorialDate===key?[editorialCity,...CITIES.filter(c=>c.id!==editorialCity.id&&c.names[0]===editorialCity.names[0])]:[];
  if(slot<cityViews.length)return cityViews[slot];
  const pool=CITIES.filter(c=>!cityViews.some(v=>v.id===c.id));
  const n=Math.floor((key-EPOCH)/86400000)*4+slot;
  const i=((n%pool.length)+pool.length)%pool.length;
  return pool[i];
 }
 function safeLink(node,url,text){node.href=url;node.textContent=text;node.target='_blank';node.rel='noopener noreferrer';}
 function render(date=new Date()){
  const figure=document.getElementById('daily-city');
  if(!figure)return;
  if(issueDate===null){figure.hidden=true;return;} // Attendre la véritable édition, sans ville provisoire.
  const photo=document.getElementById('daily-city-photo'), caption=document.getElementById('daily-city-caption');
  const city=selectCity(date), lang=(document.documentElement.lang||'fr').split('-')[0];
  const idx=Math.max(0,LANGS.indexOf(lang)), label=LABELS[idx], name=captionName(city,idx);
  figure.hidden=photo.dataset.failed===city.id||photo.dataset.city!==city.id||!photo.complete||!photo.naturalWidth;
  renderClock(city,date,idx);
  photo.alt=''; // The adjacent caption supplies the place and source to all readers.
  if(photo.dataset.city!==city.id){
   photo.dataset.city=city.id;delete photo.dataset.failed;figure.hidden=true;
   photo.style.objectPosition='center '+city.focal+'%';
   photo.width=city.width;photo.height=city.height;
   photo.src=city.file;
  }
  caption.replaceChildren();
  const details=document.createElement('details');details.className='image-sources';
  const summary=document.createElement('summary');summary.textContent=['Sources','Sources','Fuentes','Quellen','Fonti','المصادر','来源'][idx];details.append(summary);
  const bold=document.createElement('strong');bold.textContent=label[0]+name;
  details.append(bold,document.createTextNode(' · '+label[1]));
  const source=document.createElement('a');safeLink(source,city.source,city.author+' / '+label[3]);
  const license=document.createElement('a');safeLink(license,city.licenseUrl,city.license);
  details.append(source,document.createTextNode(' · '),license,document.createTextNode(city.archiveYear?' · '+(['Photo d’archive','Archive photograph','Foto de archivo','Archivfoto','Foto d’archivio','صورة أرشيفية','档案照片'][idx])+' '+city.archiveYear:' · '+label[2]));const map=document.createElement('a');safeLink(map,'https://www.naturalearthdata.com/about/terms-of-use/','Natural Earth');details.append(document.createTextNode(' · '),map);caption.append(details);
 }
 // Fail closed: no photo or city attribution if the local image cannot load.
 const photo=document.getElementById('daily-city-photo');
 if(photo){
  photo.addEventListener('error',()=>{photo.dataset.failed=photo.dataset.city;document.getElementById('daily-city').hidden=true;});
  photo.addEventListener('load',()=>{if(issueDate!==null&&photo.dataset.city===selectCity().id&&photo.complete&&photo.naturalWidth)document.getElementById('daily-city').hidden=false;});
 }
 render();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
 setInterval(()=>{if(issueDate===null)return;const photo=document.getElementById('daily-city-photo'),date=new Date(),city=selectCity(date);if(photo&&photo.dataset.city!==city.id)render(date);else renderClock(city,date,Math.max(0,LANGS.indexOf((document.documentElement.lang||'fr').split('-')[0])));},1000*15);
 if(typeof MutationObserver!=='undefined')new MutationObserver(()=>render()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.LBI_CITY={selectCity,localClock,setEditorialLead};
})();
