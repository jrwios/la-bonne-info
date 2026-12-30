import selection from '../edition-selection.js';
// Validation de publication : une nouvelle collecte ne remplace jamais une édition
// exploitable lorsque le volume, les découvertes ou les traductions manquent.
export const LANGS=['en','es','de','it','ar','zh'];
const goodText=x=>typeof x==='string'&&x.trim().length>0;
const sourceOK=s=>/^https:\/\//.test(s?.link||'');
const imageOK=x=>!!x?.image?.url;
const shortContext=x=>goodText(x)&&[...new Intl.Segmenter('fr',{granularity:'sentence'}).segment(x)].every(v=>[...new Intl.Segmenter('fr',{granularity:'word'}).segment(v.segment)].filter(w=>w.isWordLike).length<=18);
const sentences=(x,l='fr')=>goodText(x)?Array.from(new Intl.Segmenter(l,{granularity:'sentence'}).segment(l==='de'?x.replace(/(\d)\.(?=\s+(?:bis|Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)\b)/g,'$1'):x)).filter(v=>v.segment.trim()).length:0;
export const validStory=s=>goodText(s?.title)&&goodText(s?.summary)&&goodText(s?.plain)
 && sentences(s.context)===3&&shortContext(s.context)&&s.stakes?.length===3&&s.stakes.every(goodText)
 && new Set(s.stakes).size===3&&s.sources?.some(sourceOK)&&imageOK(s);
export const translatedStory=(s,l)=>{const t=s.i18n?.[l];return !!t&&['title','context','summary','plain'].every(k=>goodText(t[k]))&&sentences(t.context,l)===3&&t.stakes?.length===3&&t.stakes.every(goodText)&&(!s.background?.length||(t.backgroundTexts?.length===s.background.length&&t.backgroundTexts.every(goodText)));};
const cultureFields=['title','who','what','where','when','how','why'];
const translatedCulture=(x,l)=>{const t=x.i18n?.[l];return !!t&&cultureFields.every(k=>goodText(t[k]))&&(!x.context||(goodText(t.context)&&sentences(t.context,l)===3&&goodText(t.description)&&goodText(t.stake)))&&(!x.relation||goodText(t.relation));};
export function unique(stories){const ids=new Set(),urls=new Set();return stories.filter(s=>{if(!s?.id||ids.has(s.id)||!s.sources?.some(sourceOK)||s.sources.some(x=>urls.has(x.link)))return false;ids.add(s.id);s.sources.forEach(x=>urls.add(x.link));return true;});}
export const usableStory=s=>validStory(s)&&LANGS.every(l=>translatedStory(s,l));

// Sélection des cinq emplacements locaux obligatoires avant les extras.
// Une synthèse récente agrégeant plusieurs sources ne doit pas éliminer
// toute une réserve de sujets distincts et encore valables.
export function selectMontaiguLocal(fresh,reserve,today,now=Date.now(),maxAgeHours=36){
 const stillValid=s=>s.validUntil?s.validUntil>=today:s.sources?.some(x=>Number.isFinite(Date.parse(x.publishedAt))&&Date.parse(x.publishedAt)>=now-maxAgeHours*3600e3);
 const candidates=[...fresh,...reserve].filter(s=>usableStory(s)&&stillValid(s));
 const requirements=[
  s=>s.localArea?.level==='region'&&s.localArea.region==='52',
  s=>s.localArea?.level==='department'&&s.localArea.department==='85',
  ...Array(3).fill(s=>s.localArea?.level==='commune'&&s.localArea.communeCode==='85146')
 ];
 const pools=requirements.map(fn=>candidates.filter(fn));
 function solve(i,chosen){
  if(i===pools.length)return chosen;
  for(const s of pools[i]){
   if(unique([...chosen,s]).length!==chosen.length+1)continue;
   const result=solve(i+1,[...chosen,s]);
   if(result)return result;
  }
  return null;
 }
 const required=solve(0,[]);
 // Si aucun ensemble conforme n'existe, quality bloque la publication.
 return required||unique(candidates);
}

export function quality(edition,previous=null){
 const problems=[];
 const general=unique([...(edition.stories?.france||[]),...(edition.stories?.monde||[])]);
 const valid=general.filter(s=>validStory(s)&&LANGS.every(l=>translatedStory(s,l)));
 const editorial={...edition,stories:{france:valid.filter(s=>s.scope==='france'),monde:valid.filter(s=>s.scope==='monde')}};
 const candidate=previous?selection.selectGeneral(editorial,previous):{stories:selection.previousVisible(editorial)};
 const displayed=candidate.stories, positive=displayed.filter(s=>s.valence==='positive'),negative=displayed.filter(s=>s.valence==='negative'),neutral=displayed.length-positive.length-negative.length;
 const france=displayed.filter(s=>selection.scope(s)==='france').length, monde=displayed.length-france;
 if(displayed.length!==20)problems.push('moins de 20 sujets réellement distincts et intégralement traduits');
 if(displayed.some((s,i)=>displayed.slice(i+1).some(x=>selection.sameEvent(s,x))))problems.push('doublon éditorial dans les 20 actualités');
 // L'équilibre des tonalités reste obligatoire ; un dossier majeur réellement
 // neutre peut y figurer sans que sa tonalité soit falsifiée.
 if(Math.abs(positive.length-negative.length)>2||neutral>5)problems.push('déséquilibre positif/négatif des 20 articles affichés');
 if(france<8||monde<8)problems.push('déséquilibre de la couverture nationale/internationale');
 if(previous&&candidate.stats.previous&&candidate.stats.fresh<10)problems.push('moins de 10 nouveaux sujets parmi les 20 réellement affichés (reformulations et doublons exclus)');
 if(previous&&(!Array.isArray(edition.generalOrder)||edition.generalOrder.join('|')!==candidate.ids.join('|')))problems.push('ordre publié incompatible avec la sélection vérifiée');

 if(general.some(s=>!validStory(s)||!LANGS.every(l=>translatedStory(s,l))))problems.push('synthèses de réserve invalides ou non traduites');
 if(!edition.lead?.storyId||!displayed.some(s=>s.id===edition.lead.storyId))problems.push('une absente/non traduite');
 const local=unique(edition.localEditions?.['52']?.stories||[]).filter(s=>!s.validUntil||s.validUntil>=edition.date);
 const loc=local.filter(s=>validStory(s)&&LANGS.every(l=>translatedStory(s,l)));
 const has=(l,p)=>loc.filter(s=>s.localArea?.level===l&&p(s.localArea)).length;
 if(has('region',a=>a.region==='52')<1||has('department',a=>a.department==='85')<1||has('commune',a=>a.communeCode==='85146')<3)problems.push('couverture Montaigu incomplète');
 if(local.some(s=>!validStory(s)||!LANGS.every(l=>translatedStory(s,l))))problems.push('réserve locale incomplètement traduite');
 const cultural=[edition.history?.[0],edition.song,edition.film,edition.artworks?.find(x=>x.kind==='photo'),edition.artworks?.find(x=>x.kind==='classic')];
 if(!edition.feast?.name||cultural.some(x=>!x||!cultureFields.every(k=>goodText(x[k]))||!imageOK(x)||!/^https:\/\//.test(x.sourceUrl||'')||!LANGS.every(l=>translatedCulture(x,l))))problems.push('éphéméride ou 4 découvertes illustrées et traduites incomplètes');
 const portrait=edition.portraitDay;
 if(!portrait||portrait.date!==edition.date||!['name','role','title','summary'].every(k=>goodText(portrait[k]))||!imageOK(portrait)||!portrait.sources?.some(sourceOK)||!LANGS.every(l=>['name','role','title','summary'].every(k=>goodText(portrait.i18n?.[l]?.[k]))))problems.push('portrait du jour absent, périmé, non illustré ou non traduit');
 if(previous?.date&&previous.date!==edition.date){
  const oldCulture=[previous.history?.[0],previous.song,previous.film,previous.artworks?.find(x=>x.kind==='photo'),previous.artworks?.find(x=>x.kind==='classic')];
  const clean=x=>String(x||'').normalize('NFD').replace(/\p{M}/gu,'').trim().toLowerCase();
  if(cultural.some((x,i)=>x&&oldCulture[i]&&((x.sourceUrl&&x.sourceUrl===oldCulture[i].sourceUrl)||clean(x.title)===clean(oldCulture[i].title))))problems.push('rubrique culturelle de la veille recyclée au changement de date');
  if(portrait&&previous.portraitDay&&clean(portrait.name)===clean(previous.portraitDay.name))problems.push('portrait de la veille recyclé au changement de date');
 }
 return {ok:!problems.length,problems,general:general.length,displayed:displayed.length,positive:positive.length,negative:negative.length,neutral,france,monde,fresh:previous?candidate.stats.fresh:null,local:loc.length};
}
