import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window=globalThis;
await import('../globe-capitals.js');
await import('../article-departments.js');
const {default:geo}=await import('../article-geo.js');
const make=(location,title=location.name||'France')=>({scope:location.countryCode==='FR'?'france':'monde',topic:'societe',title,context:title,summary:title,location});
test('Paris-Kiev is a 2020 km great-circle approximate journey, not a flight itinerary',()=>{
 const s=make({kind:'city',countryCode:'UA',name:'Kiev',lat:50.45466,lon:30.5238});
 const m=geo.model(s,'fr');assert.match(m.distance,/2\s?020 km/);assert.match(m.distance,/à vol d’oiseau/);assert.equal(m.parisRoute[0].name,'Paris');
 assert.ok(geo.markup(s,'fr').includes('article-globe-zoom'));
});
test('For all-France national news globe highlights FR and has no route',()=>{
 const s=make({kind:'country',countryCode:'FR'});
 const m=geo.model(s);assert.equal(m.isFrance,false);assert.equal(m.parisRoute,null);assert.match(geo.markup(s,'fr'),/data-country="FR"/);
});
test('French department is highlighted on the map without a fabricated city',()=>{
 const s=make({kind:'department',countryCode:'FR',code:'85',name:'Vendée'});
 const m=geo.model(s);assert.equal(m.isFrance,true);assert.equal(m.parisRoute,null);assert.match(geo.markup(s,'fr'),/#c13741/);
});
test('France city routes start in Paris unless the city is Paris',()=>{
 const s=make({kind:'city',countryCode:'FR',name:'Cannes',lat:43.55135,lon:7.01275});
 assert.match(geo.model(s).distance,/690 km/);assert.match(geo.markup(s,'fr'),/article-route-airplane/);
 const paris=make({kind:'city',countryCode:'FR',name:'Paris',lat:48.85341,lon:2.3488});
 assert.equal(geo.model(paris).parisRoute,null);
});
test('Country-wide international report uses explicitly labeled capital as reference',()=>{
 const s=make({kind:'country',countryCode:'KP'},'Corée du Nord');
 const m=geo.model(s);assert.match(m.distance,/Pyongyang.*capitale de référence/);assert.match(geo.markup(s,'fr'),/data-country="KP"/);
});
test('Orbital events do not imply fixed terrestrial locations',()=>{
 const s=make({kind:'orbit',name:'Orbite terrestre'},'Station spatiale : travaux en orbite');
 assert.equal(geo.model(s).parisRoute,null);assert.equal(geo.model(s).points.length,0);
});
