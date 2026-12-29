import test from 'node:test';
import assert from 'node:assert/strict';
import selection from '../edition-selection.js';
import {quality,LANGS} from './edition-quality.mjs';

const generatedAt='2026-12-29T20:00:00Z';
const make=(id,scope,valence,over={})=>({...{
 id,scope,valence,topic:'societe',eventKey:'fait-'+id,title:'Sujet '+id,
 context:'Un fait. Une cause. Un effet.',plain:'Fait test.',summary:'Synthèse test.',stakes:['A','B','C'],
 image:{url:'https://example.invalid/image'},
 sources:[{name:'Rédaction indépendante '+id,title:'Information '+id,link:'https://example.invalid/'+id,country:scope==='france'?'FR':'GB',publishedAt:'2026-12-29T19:00:00Z'}],
},...over});
const full=s=>({...s,i18n:Object.fromEntries(LANGS.map(l=>[l,{title:s.title,context:s.context,plain:s.plain,summary:s.summary,stakes:s.stakes}]))});
const edition=arr=>({generatedAt,date:'2026-12-29',lead:{storyId:arr[0].id},stories:{france:arr.filter(s=>s.scope==='france'),monde:arr.filter(s=>s.scope==='monde')}});
const twenty=Array.from({length:20},(_,i)=>full(make('original'+i,i<10?'france':'monde',i%2?'negative':'positive')));
const newStories=Array.from({length:14},(_,i)=>full(make('nouveau'+i,i<7?'france':'monde',i%2?'negative':'positive')));
const baseline=edition(twenty);baseline.generalOrder=twenty.map(x=>x.id);
test('une rédaction ne compte qu’une fois même avec plusieurs rubriques',()=>{
 assert.equal(selection.outletKey('BFMTV (Politique)'),selection.outletKey('BFMTV (Police-justice)'));
 assert.equal(selection.outletKey('franceinfo (Politique)'),selection.outletKey('franceinfo'));
 assert.equal(selection.outletKey('TF1 Info / LCI'),selection.outletKey('LCI'));
 assert.equal(selection.outletKey('Le Monde (International)'),selection.outletKey('Le Monde'));
 assert.equal(selection.outletKey('France 24'),selection.outletKey('RFI'));
});
test('les articles reformulés et liens de suivi ne sont pas de nouveaux événements',()=>{
 const a=make('a','france','neutral',{eventKey:null,title:'Le Parlement vote la réforme',sources:[{link:'https://exemple.fr/article?utm_medium=rss#actu'}]});
 const b=make('b','france','neutral',{eventKey:null,title:'La réforme parlementaire adoptée',sources:[{link:'https://www.exemple.fr/article?utm_medium=app'}]});
 assert.ok(selection.sameEvent(a,b));
 assert.ok(selection.sameEvent(a,{...b,eventKey:'evenement',id:'autre',sources:a.sources}));
 assert.equal(selection.sameEvent(a,make('c','france','neutral',{eventKey:null,title:'Le Parlement examine le budget annuel'})),false);
});
test('les mêmes crises rapportées sous différents titres et par différents médias ne doublonnent pas',()=>{
 const mk=(id,title,titles)=>make(id,'monde','negative',{eventKey:null,title,sources:titles.map((title,i)=>({title,link:'https://example.invalid/'+id+'/'+i}))});
 const a=mk('a','Frappes américaines à La Havane et réunion d’urgence de l’ONU',['Frappes américaines à Cuba : pourquoi l’argument de la menace militaire du régime, brandi par Donald Trump, paraît surévalué','Frappes américaines sur Cuba : les États-Unis accusés de compromettre la sécurité internationale','Cuba : les frappes américaines ont violé le droit international, affirme le chef de l’ONU']);
 const b=mk('b','Frappes américaines sur Cuba : vives réactions et rassemblements en France',['À Paris, des centaines de soutiens à Cuba après les frappes américaines','Avec les frappes américaines sur Cuba, Donald Trump complique encore un peu plus le trafic aérien mondial']);
 assert.ok(selection.sameEvent(a,b));
 assert.equal(selection.available({stories:{france:[a],monde:[b]}}).length,1);
});
test('Lisnard neutre et un dossier judiciaire corroboré sont retenus sans dépasser 20',()=>{
 const political=full(make('lisnard','france','neutral',{title:'David Lisnard propose un septennat',topic:'politique',sources:[{name:'BFMTV',country:'FR',link:'https://bfm.invalid/l'},{name:'Le Parisien',country:'FR',link:'https://parisien.invalid/l'},{name:'Europe 1',country:'FR',link:'https://europe.invalid/l'}]}));
 const justice=full(make('kattoursi','france','negative',{topic:'justice',title:'Mouez Kattoursi est recherché',sources:[{name:'BFMTV',country:'FR',link:'https://bfm.invalid/k'},{name:'Le Monde',country:'FR',link:'https://monde.invalid/k'}]}));
 const r=selection.selectGeneral(edition([...twenty,political,justice]));
 assert.equal(r.ids.length,20);
 assert.ok(r.ids.includes('lisnard')&&r.ids.includes('kattoursi'));
 assert.equal(r.stats.france,10);
 assert.equal(r.stats.neutral,1);
 assert.ok(Math.abs(r.stats.positive-r.stats.negative)<=1);
});
test('la sélection renouvelée contient au moins dix sujets nouveaux parmi ceux qui seront affichés',()=>{
 const r=selection.selectGeneral(edition([...twenty,...newStories]),baseline);
 assert.equal(r.ids.length,20);
 assert.ok(r.stats.fresh>=10);
 assert.equal(new Set(r.ids).size,20);
 assert.ok(r.freshIds.every(id=>id.startsWith('nouveau')));
 assert.ok(Math.abs(r.stats.positive-r.stats.negative)<=2);
});
test('neuf sujets vraiment nouveaux ne passent pas le contrôle même avec des titres reformulés',()=>{
 const renamed=twenty.map((x,i)=>({...x,id:'reformulation'+i,title:'Titre récrit '+i}));
 const candidate=edition([...renamed,...newStories.slice(0,9)]);
 const r=selection.selectGeneral(candidate,baseline);
 candidate.generalOrder=r.ids;
 assert.ok(r.stats.fresh<10);
 assert.ok(quality(candidate,baseline).problems.some(v=>v.includes('moins de 10 nouveaux sujets')));
});
test('l’export figé est exactement celui lu par le navigateur',()=>{
 const next=edition([...twenty,...newStories]);
 const r=selection.selectGeneral(next,baseline);next.generalOrder=r.ids;
 assert.deepEqual(selection.previousVisible(next).map(x=>x.id),r.ids);
});
