import test from 'node:test';
import assert from 'node:assert/strict';
import { LANGS, selectMontaiguLocal } from './edition-quality.mjs';

const today='2026-12-29', now=Date.parse(today+'T18:00:00Z');
const labels=['region','department','commune','commune','commune'];
const make=(id,level)=>{const text={title:'Fixture',context:'Un fait. Une cause. Un effet.',plain:'Fait test.',summary:'Synthèse test.',stakes:['A','B','C']};return {...text,id,localArea:{level,region:'52',department:'85',communeCode:'85146'},validUntil:'2026-12-30',sources:[{link:'https://example.invalid/'+id,publishedAt:today}],image:{url:'https://example.invalid/image'},i18n:Object.fromEntries(LANGS.map(l=>[l,{...text}]))};};
const reserve=labels.map((level,i)=>make('reserve-'+i,level));
test('une nouvelle synthèse transversale ne doit pas supprimer les cinq sujets locaux',()=>{
 const broad={...make('fresh','region'),sources:reserve.flatMap(x=>x.sources)};
 assert.deepEqual(selectMontaiguLocal([broad],reserve,today,now).map(x=>x.id),reserve.map(x=>x.id));
});
test('un nouveau sujet communal conforme prend sa place sans écarter les quotas',()=>{
 const fresh=make('fresh','commune');
 const result=selectMontaiguLocal([fresh],reserve,today,now);
 assert.equal(result.length,5);
 assert.ok(result.some(x=>x.id==='fresh'));
 assert.deepEqual(result.map(x=>x.localArea.level),labels);
});
test('la réserve expirée ou insuffisante ne crée jamais de sujets artificiels',()=>{
 assert.equal(selectMontaiguLocal([],reserve,'2026-12-31',now).length,0);
 assert.equal(selectMontaiguLocal([make('unique','region')],[],today,now).length,1);
});
