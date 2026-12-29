import test from 'node:test';
import assert from 'node:assert/strict';
import validator from '../special-dossier.js';
import {articleText,officialLinks,buildSpecialDossier,cleanCandidate} from './special-dossier.mjs';
const date='2026-12-29',storyId='lead';
const make=()=>{
 const section=(title,sourceRefs)=>({title,sourceRefs,text:'Le document et les déclarations vérifiées éclairent ce point, avec des causes et des enjeux différents.'});
 const d={date,storyId,title:'Dossier du jour',intro:'Les documents publics apportent un éclairage supplémentaire sur la véritable Une.',sections:[section('Contexte',[0]),section('Les faits',[1]),section('Les enjeux',[0,1])],
 images:[{url:'https://example.invalid/image.jpg',link:'https://example.invalid/photo',license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',credit:'Archives',caption:'Photographie d’archive de 1962.',kind:'archive'}],
 figures:[{title:'Composition du Conseil',unit:'sièges',type:'pie',items:[{label:'Permanents',value:5},{label:'Élus',value:10}],sourceRefs:[0]}],
 testimonies:[{speaker:'Porte-parole identifié',role:'Fonction publique',text:'Position attribuée et paraphrasée.',sourceRefs:[1]}],
 documents:[{title:'Charte publique, article 2',description:'Document officiel du droit international.',url:'https://www.un.org/fr/about-us/un-charter/chapter-1',sourceRefs:[0]}],
 sources:[{name:'ONU',title:'Document officiel',link:'https://www.un.org/fr/about-us/un-charter/chapter-1'},{name:'Rédaction indépendante',title:'Le sujet couvert',link:'https://example.invalid/article'}]};
 d.i18n=Object.fromEntries(validator.LANGS.map(l=>[l,{title:d.title,intro:d.intro,sections:d.sections.map(s=>({title:s.title,text:s.text})),imageCaptions:d.images.map(x=>x.caption),figures:d.figures.map(f=>({title:f.title,unit:f.unit,labels:f.items.map(y=>y.label)})),testimonies:d.testimonies.map(({role,text})=>({role,text})),documents:d.documents.map(({title,description})=>({title,description}))}]));
 return d;
};
const edition=d=>({date,lead:{storyId},specialDossier:d,stories:{france:[{id:storyId,title:'Une',sources:[{name:'Média A',title:'Source',link:'https://example.invalid/article'}]}],monde:[]}});
test('dossier complet, sources et six langues, camembert de quantités valides',()=>{
 const d=make();assert.deepEqual(validator.validate(d,edition(d)),{ok:true,errors:[]});
 assert.ok(validator.validFigure(d.figures[0],d.sources.length));
});
test('dossier incorrect, image non libre ou lien dangereux masqués',()=>{
 const d=make();d.documents[0].url='javascript:alert(1)';assert.ok(!validator.validate(d,edition(d)).ok);
 const e=make();e.images[0].license='Tous droits réservés';assert.ok(!validator.validate(e,edition(e)).ok);
 const f=make();f.sections[0].text='<img src=x onerror=alert(1)>';assert.ok(!validator.validate(f,edition(f)).ok);
});
test('dossier hors date ou Une, source de témoignage absente',()=>{
 const d=make();assert.ok(!validator.validate(d,{...edition(d),date:'2026-12-30'}).ok);
 assert.ok(!validator.validate(d,{...edition(d),lead:{storyId:'different'}}).ok);
 d.testimonies[0].sourceRefs=[8];assert.ok(!validator.validate(d,edition(d)).ok);
});
test('une traduction manquante ou un chiffre altéré rend le dossier indisponible',()=>{
 const d=make();delete d.i18n.de;assert.ok(!validator.validate(d,edition(d)).ok);
 const e=make();e.i18n.en.imageCaptions[0]='Archive photograph from 1963.';assert.ok(!validator.validate(e,edition(e)).ok);
});
test('la recherche ne contourne pas un verrou, ne récupère pas des liens non officiels',()=>{
 const locked='<html><div class="paywall"></div><script type="application/ld+json">{"articleBody":"Texte protégé confidentiel","isAccessibleForFree":false}</script><article><p>Une longue chaîne de contenu qui ne doit pas servir de source sous verrou.</p></article></html>';
 assert.equal(articleText(locked),'');
 const body='<script type="application/ld+json">{"articleBody":"Un fait public documenté et vérifiable.","isAccessibleForFree":true}</script>';
 assert.equal(articleText(body),'Un fait public documenté et vérifiable.');
 const links=officialLinks('<a href="https://www.un.org/fr/about-us/un-charter/chapter-1">Lire la Charte des Nations Unies, article 2 (document)</a><a href="https://example.invalid/report">Rapport sans autorité officielle</a>','https://journal.invalid/article',0);
 assert.equal(links.length,1);assert.equal(links[0].sourceRefs[0],0);
});
test('le dossier valide du même jour et sujet est réutilisé sans appel réseau',async()=>{
 const d=make(),prev=edition(d);
 const current={...prev,specialDossier:null};
 const res=await buildSpecialDossier({edition:current,prev,call:()=>{throw Error('appel inutile')},get:()=>{throw Error('réseau inutile')}});
 assert.deepEqual(res,d);
});
test('une génération sans recherche suffisante reste facultative',async()=>{
 const d=make(),current=edition(d);
 const res=await buildSpecialDossier({edition:current,prev:null,call:()=>{throw Error('aucun appel si les preuves manquent')},get:async()=>({headers:{get:()=> 'text/html'},text:async()=>'<p>Pas de données.</p>'})});
 assert.equal(res,null);
});

test('un extrait et un nombre prétendument sourcés ne sont jamais inventés',()=>{
 const d=make(),text='Le rapport public établit cinq sièges permanents et dix sièges élus. La version officielle présente 5 et 10 sièges.',rs={sources:d.sources,research:d.sources.map((s,index)=>({...s,index,text})),documents:[]};
 const evidence=[{sourceRef:0,excerpt:'Le rapport public établit cinq sièges permanents'}];
 const raw={title:d.title,intro:d.intro,introEvidence:evidence,sections:d.sections.map(s=>({...s,sourceRefs:[0],evidence})),figures:[{...d.figures[0],sourceRefs:[0],evidence:[{sourceRef:0,excerpt:'La version officielle présente 5 et 10 sièges.'}]}],testimonies:[],documents:[],i18n:d.i18n};
 assert.ok(cleanCandidate(raw,date,storyId,rs,d.images));
 assert.equal(cleanCandidate({...raw,sections:[{...raw.sections[0],evidence:[{sourceRef:0,excerpt:'Cette phrase ne figure dans aucune source.'}]},...raw.sections.slice(1)]},date,storyId,rs,d.images),null);
 assert.equal(cleanCandidate({...raw,figures:[{...raw.figures[0],items:[{label:'Permanents',value:8},{label:'Élus',value:10}]}]},date,storyId,rs,d.images),null);
});
