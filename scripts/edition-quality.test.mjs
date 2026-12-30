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

import {editionDate,actualParisDay,publicationWindow,alreadyPublishedForWindow} from './edition-date.mjs';
import {quality} from './edition-quality.mjs';
import fs from 'node:fs';
import vm from 'node:vm';
test('le numéro de minuit cible le lendemain dès le début de la rédaction',()=>{
 assert.equal(editionDate(new Date('2026-12-29T21:44:00Z')),'2026-12-29');
 assert.equal(editionDate(new Date('2026-12-29T21:58:00Z')),'2026-12-30');
 assert.equal(editionDate(new Date('2026-12-29T22:33:00Z')),'2026-12-30');
 assert.equal(editionDate(new Date('2026-12-29T23:00:00Z')),'2026-12-30');
 assert.equal(editionDate(new Date('2026-12-30T05:10:00Z')),'2026-12-30');
 assert.equal(editionDate(new Date('2026-07-14T20:58:00Z')),'2026-07-15');
 assert.equal(actualParisDay(new Date('2026-12-29T22:33:00Z')),'2026-12-29');
});
test('le journal refuse une rubrique ou un portrait de la veille recyclés',()=>{
 const old={date:'2026-12-29',song:{title:'Chanson ancienne',sourceUrl:'https://example.invalid/song'},portraitDay:{name:'Alice',date:'2026-12-29'}};
 const next={date:'2026-12-30',song:{...old.song},portraitDay:{...old.portraitDay,date:'2026-12-30'}};
 const result=quality(next,old);
 assert.ok(result.problems.some(x=>x.includes('rubrique culturelle de la veille')));
 assert.ok(result.problems.some(x=>x.includes('portrait de la veille')));
 assert.ok(result.problems.some(x=>x.includes('portrait du jour absent')));
});
test('le lecteur ne présente jamais une édition datée d’hier comme celle d’aujourd’hui',()=>{
 const js=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
 const code=js.slice(js.indexOf('function isCurrentEdition('),js.indexOf('function isCurrent(){'));
 const current=vm.runInNewContext('('+code.trim()+')',{Intl,Date,Number});
 const early={date:'2026-12-30',storiesAt:'2026-12-29T22:33:22Z'};
 assert.equal(current(early,new Date('2026-12-29T22:50:00Z')),true);
 assert.equal(current(early,new Date('2026-12-29T23:05:00Z')),true);
 assert.equal(current({...early,date:'2026-12-29'},new Date('2026-12-29T23:05:00Z')),false);
 assert.equal(current({...early,storiesAt:'2026-12-29T18:45:00Z'},new Date('2026-12-29T22:50:00Z')),false);
 assert.equal(current({date:'2026-07-15',storiesAt:'2026-07-14T20:59:00Z'},new Date('2026-07-14T21:05:00Z')),true);
});

test('les déclenchements tardifs hors créneau et les doublons ne lancent pas de collecte',()=>{
 const first=publicationWindow(new Date('2026-12-30T04:58:00Z'));
 assert.equal(new Date(first.deadlineMs).toISOString(),'2026-12-30T06:00:00.000Z');
 assert.equal(new Date(first.cutoffMs).toISOString(),'2026-12-30T05:35:00.000Z');
 assert.equal(publicationWindow(new Date('2026-12-30T02:23:00Z')),null);
 assert.equal(publicationWindow(new Date('2026-12-30T06:05:00Z')),null);
 assert.equal(alreadyPublishedForWindow({date:'2026-12-30',storiesAt:'2026-12-30T05:13:00Z',renewal:{stats:{fresh:10}}},first),true);
 assert.equal(alreadyPublishedForWindow({date:'2026-12-30',storiesAt:'2026-12-29T22:33:00Z',renewal:{stats:{fresh:10}}},first),false);
 const midnight=publicationWindow(new Date('2026-12-29T21:58:00Z'));
 assert.equal(midnight.date,'2026-12-30');
 assert.equal(new Date(midnight.cutoffMs).toISOString(),'2026-12-29T22:35:00.000Z');
 const summer=publicationWindow(new Date('2026-07-14T20:58:00Z'));
 assert.equal(new Date(summer.deadlineMs).toISOString(),'2026-07-14T22:00:00.000Z');
});
