import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import selection from '../edition-selection.js';
import {LANGS,quality,selectMontaiguLocal,visibleMontaiguLocal} from './edition-quality.mjs';

const today='2026-12-31', now=Date.parse(today+'T06:00:00Z');
const place=()=>({country:'FR',region:'52',department:'85',communeCode:'85146',communeName:'Montaigu-Vendée'});
// Use the reader's actual functions; do not mock the de-duplication.
const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');
const sandbox={URL,LBISelection:selection,place};
vm.createContext(sandbox);
vm.runInContext(app.match(/^function safeUrl\(.*$/m)[0]+'\n'+app.slice(app.indexOf('function normPlace('),app.indexOf('function localStories('))+'\n'+app.slice(app.indexOf('function localStories('),app.indexOf('function storiesOf('))+'\n'+app.slice(app.indexOf('function editionFeed('),app.indexOf('\n}',app.indexOf('return ranked.concat(groups.local);',app.indexOf(' const ranked=[...picked]')))+2),sandbox);
const browserLocal=d=>Array.from(sandbox.editionFeed(d),x=>x).filter(s=>s._scope==='local').map(x=>x.id);
function story(id,level,links=[id]){
 const text={title:'Sujet '+id,context:'Une phrase. Deux phrases. Trois phrases.',summary:'Le fait.',plain:'En clair.',stakes:['Un','Deux','Trois']};
 return {id,...text,scope:level?'local':'france',valence:'positive',sources:links.map(x=>({link:x.startsWith('https:')?x:'https://example.test/'+x,publishedAt:today+'T01:00:00Z'})),image:{url:'https://example.test/photo'},validUntil:today,i18n:Object.fromEntries(LANGS.map(l=>[l,{...text}])),...(level?{localArea:{level,region:'52',department:'85',communeCode:'85146',name:'Montaigu-Vendée'}}:{})};
}
const local=[story('r','region'),story('d','department'),story('c1','commune'),story('c2','commune'),story('c3','commune')];
const edition=(stories=local,fr=[],mo=[],raw={})=>({date:today,stories:{france:fr,monde:mo},news:raw,localEditions:{'52':{stories}}});
const ids=s=>s.map(x=>x.id);
test('cinq locaux conformes préservés, lecteur et qualité concordent',()=>{
 const e=edition(local,[story('national')]);
 assert.deepEqual(browserLocal(e),ids(local));
 assert.deepEqual(ids(visibleMontaiguLocal(e)),ids(local));
 assert.equal(quality(e).local,5);
 assert.deepEqual(ids(selectMontaiguLocal(local,[],today,now,36,e)),ids(local));
});
test('collision avec réserve générale et titre brut : solution alternative sans suppression des sources',()=>{
 const badR=story('r','region',['https://EXAMPLE.test/reserve','r-other']);
 const badC=story('c1','commune',['raw','c-other']);
 const replacementR=story('r2','region'),replacementC=story('c4','commune');
 const fresh=[badR,local[1],badC,local[3],local[4]];
 const e=edition(fresh,[story('lead'),story('reserve',null,['reserve'])],[],{monde:[{id:'raw-id',title:'Titre brut',source:'Agence',publishedAt:today,link:'https://example.test/raw'}]});
 assert.deepEqual(browserLocal(e),['d','c2','c3']);
 assert.deepEqual(ids(visibleMontaiguLocal(e)),browserLocal(e));
 assert.equal(quality(e).local,3);
 assert.ok(quality(e).problems.some(x=>x.includes('couverture Montaigu incomplète')));
 const chosen=selectMontaiguLocal(fresh,[replacementR,replacementC],today,now,36,e);
 e.localEditions['52'].stories=chosen;
 assert.deepEqual(browserLocal(e),['r2','d','c2','c3','c4']);
 assert.deepEqual(ids(visibleMontaiguLocal(e)),browserLocal(e));
 assert.equal(quality(e).local,5);
 assert.equal(quality(e).problems.some(x=>x.includes('couverture Montaigu incomplète')),false);
 assert.equal(badR.sources.length,2);
 assert.equal(badC.sources.length,2);
});
test('collision locale entre niveaux : recherche combinatoire choisit une alternative',()=>{
 const region=story('r','region',['shared']);
 const dept=story('d','department',['shared']);
 const replacement=story('r2','region');
 const fresh=[region,dept,...local.slice(2)];
 const e=edition(fresh,[story('lead')]);
 e.localEditions['52'].stories=selectMontaiguLocal(fresh,[replacement],today,now,36,e);
 assert.deepEqual(browserLocal(e),['r2','d','c1','c2','c3']);
 assert.equal(quality(e).local,5);
});
test('aucune alternative valide : publication bloquée, même avec réserve périmée ou mauvaise commune',()=>{
 const fresh=local.slice(0,4);
 const expired={...local[4],validUntil:'2026-12-30'};
 const other={...local[4],localArea:{...local[4].localArea,communeCode:'85147'}};
 const e=edition(fresh,[story('lead')]);
 e.localEditions['52'].stories=selectMontaiguLocal(fresh,[expired,other],today,now,36,e);
 assert.equal(browserLocal(e).length,4);
 assert.equal(quality(e).local,4);
 assert.ok(quality(e).problems.some(x=>x.includes('couverture Montaigu incomplète')));
});
