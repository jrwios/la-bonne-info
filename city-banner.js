'use strict';
// A new real city photograph for each Paris calendar date. Local, licensed files only.
(function(){
 const CITIES=[{"id":"toronto","file":"./assets/cities/toronto.webp","names":["Toronto","Toronto","Toronto","Toronto","Toronto","تورونتو","多伦多"],"author":"Sandip Bhattacharya from Toronto, Canada","source":"https://commons.wikimedia.org/wiki/File:Toronto_skyline,_at_dusk,_2024_(52592297326).jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","focal":46,"width":1280,"height":853,"title":"Toronto skyline, at dusk, 2024 (52592297326).jpg"},{"id":"shanghai","file":"./assets/cities/shanghai.webp","names":["Shanghai","Shanghai","Shanghái","Shanghai","Shanghai","شنغهاي","上海"],"author":"Lloyd Tudor","source":"https://commons.wikimedia.org/wiki/File:The_skyline_of_Pudong_at_night.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":49,"width":1280,"height":853,"title":"The skyline of Pudong at night.jpg"},{"id":"dubai","file":"./assets/cities/dubai.webp","names":["Dubaï","Dubai","Dubái","Dubai","Dubai","دبي","迪拜"],"author":"Amzexplorersfamily","source":"https://commons.wikimedia.org/wiki/File:Dubai_city_at_night.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":50,"width":1280,"height":805,"title":"Dubai city at night.jpg"},{"id":"rome","file":"./assets/cities/rome.webp","names":["Rome","Rome","Roma","Rom","Roma","روما","罗马"],"author":"Wilfredo Rodríguez (Wilfredor)","source":"https://commons.wikimedia.org/wiki/File:Domes_over_the_rooftops_of_Rome_at_sunset.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","focal":37,"width":1280,"height":853,"title":"Domes over the rooftops of Rome at sunset.jpg"},{"id":"tokyo","file":"./assets/cities/tokyo.webp","names":["Tokyo","Tokyo","Tokio","Tokio","Tokyo","طوكيو","东京"],"author":"David Kernan","source":"https://commons.wikimedia.org/wiki/File:Minato_City,_Tokyo,_Japan.jpg","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","focal":44,"width":1280,"height":720,"title":"Minato City, Tokyo, Japan.jpg"},{"id":"rio","file":"./assets/cities/rio.webp","names":["Rio de Janeiro","Rio de Janeiro","Río de Janeiro","Rio de Janeiro","Rio de Janeiro","ريو دي جانيرو","里约热内卢"],"author":"Wilfredo Rodríguez (Wilfredor)","source":"https://commons.wikimedia.org/wiki/File:Rio_de_Janeiro_skyline_and_Sugarloaf_Mountain_at_sunset,_Brazil_3.jpg","license":"CC0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","focal":48,"width":1280,"height":783,"title":"Rio de Janeiro skyline and Sugarloaf Mountain at sunset, Brazil 3.jpg"},{"id":"new-york","file":"./assets/cities/new-york.webp","names":["New York","New York","Nueva York","New York","New York","نيويورك","纽约"],"author":"Darren Johnson","source":"https://commons.wikimedia.org/wiki/File:New_York_City_Panorama_Sunset.jpg","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","focal":48,"width":1280,"height":459,"title":"New York City Panorama Sunset.jpg"},{"id":"cape-town","file":"./assets/cities/cape-town.webp","names":["Le Cap","Cape Town","Ciudad del Cabo","Kapstadt","Città del Capo","كيب تاون","开普敦"],"author":"Matt01273","source":"https://commons.wikimedia.org/wiki/File:Cape_Town_at_dusk_from_Table_Mountain.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":64,"width":1206,"height":780,"title":"Cape Town at dusk from Table Mountain.jpg"},{"id":"singapore","file":"./assets/cities/singapore.webp","names":["Singapour","Singapore","Singapur","Singapur","Singapore","سنغافورة","新加坡"],"author":"Basile Morin","source":"https://commons.wikimedia.org/wiki/File:Skylines_of_the_Central_Business_District,_Singapore_at_sunset.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":42,"width":1280,"height":853,"title":"Skylines of the Central Business District, Singapore at sunset.jpg"},{"id":"london","file":"./assets/cities/london.webp","names":["Londres","London","Londres","London","Londra","لندن","伦敦"],"author":"mattbuck","source":"https://commons.wikimedia.org/wiki/File:London_MMB_%C2%BB033_River_Thames.jpg","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","focal":52,"width":1280,"height":244,"title":"London MMB »033 River Thames.jpg"},{"id":"sydney","file":"./assets/cities/sydney.webp","names":["Sydney","Sydney","Sídney","Sydney","Sydney","سيدني","悉尼"],"author":"DAVID ILIFF","source":"https://commons.wikimedia.org/wiki/File:Sydney_skyline_at_dusk_-_Dec_2008.jpg","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","focal":47,"width":1280,"height":507,"title":"Sydney skyline at dusk - Dec 2008.jpg"}];
 const LANGS=['fr','en','es','de','it','ar','zh'];
 const LABELS=[
 ['Ville du jour : ','Photo : ','recadrage et étalonnage','Wikimedia Commons'],
 ['City of the day: ','Photo: ','cropped and colour-graded','Wikimedia Commons'],
 ['Ciudad del día: ','Foto: ','recorte y ajuste de color','Wikimedia Commons'],
 ['Stadt des Tages: ','Foto: ','Ausschnitt und Farbkorrektur','Wikimedia Commons'],
 ['Città del giorno: ','Foto: ','ritaglio e correzione colore','Wikimedia Commons'],
 ['مدينة اليوم: ','تصوير: ','قصّ الصورة وتعديل الألوان','Wikimedia Commons'],
 ['每日城市：','摄影：','裁剪及色彩调整','Wikimedia Commons']
 ];
 const EPOCH=Date.UTC(2026,11,28);
 function dateKey(date=new Date()){
  const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);
  const a=Object.fromEntries(p.filter(x=>['year','month','day'].includes(x.type)).map(x=>[x.type,Number(x.value)]));
  return Date.UTC(a.year,a.month-1,a.day);
 }
 function selectCity(date=new Date()){
  const n=Math.floor((dateKey(date)-EPOCH)/86400000);
  return CITIES[((n%CITIES.length)+CITIES.length)%CITIES.length];
 }
 function safeLink(node,url,text){node.href=url;node.textContent=text;node.target='_blank';node.rel='noopener noreferrer';}
 function render(date=new Date()){
  const figure=document.getElementById('daily-city');
  if(!figure)return;
  const photo=document.getElementById('daily-city-photo'), caption=document.getElementById('daily-city-caption');
  const city=selectCity(date), lang=(document.documentElement.lang||'fr').split('-')[0];
  const idx=Math.max(0,LANGS.indexOf(lang)), label=LABELS[idx], name=city.names[idx];
  figure.hidden=photo.dataset.failed===city.id;
  photo.alt=''; // The adjacent caption supplies the place and source to all readers.
  if(photo.dataset.city!==city.id){
   photo.dataset.city=city.id;delete photo.dataset.failed;figure.hidden=false;
   photo.style.objectPosition='center '+city.focal+'%';
   photo.width=city.width;photo.height=city.height;
   photo.src=city.file;
  }
  caption.replaceChildren();
  const bold=document.createElement('strong');bold.textContent=label[0]+name;
  caption.append(bold,document.createTextNode(' · '+label[1]));
  const source=document.createElement('a');safeLink(source,city.source,city.author+' / '+label[3]);
  const license=document.createElement('a');safeLink(license,city.licenseUrl,city.license);
  caption.append(source,document.createTextNode(' · '),license,document.createTextNode(' · '+label[2]));
 }
 // Fail closed: no photo or city attribution if the local image cannot load.
 const photo=document.getElementById('daily-city-photo');
 if(photo)photo.addEventListener('error',()=>{photo.dataset.failed=photo.dataset.city;document.getElementById('daily-city').hidden=true;});
 render();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
 setInterval(()=>{const photo=document.getElementById('daily-city-photo');if(photo&&photo.dataset.city!==selectCity().id)render();},60000);
 if(typeof MutationObserver!=='undefined')new MutationObserver(()=>render()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.LBI_CITY={selectCity};
})();
