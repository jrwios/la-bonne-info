/* Sélection commune au générateur et au lecteur. Le fichier est volontairement
 * sans dépendances : navigateur (script différé), Node (CommonJS). */
(function(root){
  'use strict';
  const SIZE=20, MIN_FRESH=10, MAX_AGE_H=36;
  const normalize=x=>String(x||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const outletKey=name=>{
    const n=normalize(name);
    if(!n)return '';
    if(n.startsWith('le monde'))return 'le monde';
    if(/^(bfm(?: ?tv)?|rmc)(?: |$)/.test(n))return 'bfmtv';
    if(/^france ?info(?: |$)/.test(n))return 'franceinfo';
    if(/^(tf1(?: info)?|lci)(?: |$)/.test(n))return 'tf1 info';
    if(/^(france ?24|rfi)(?: |$)/.test(n))return 'france medias monde';
    if(/^cnews(?: |$)/.test(n))return 'cnews';
    if(/^europe ?1(?: |$)/.test(n))return 'europe 1';
    if(n.startsWith('bbc news'))return 'bbc news';
    if(n.startsWith('the guardian'))return 'the guardian';
    return n;
  };
  function canonicalLink(value){
    try{
      const u=new URL(String(value));
      if(!/^https?:$/.test(u.protocol))return '';
      u.hash='';
      for(const k of [...u.searchParams.keys()])if(/^(?:utm_|xtor|fbclid|gclid|ocid|at_medium|at_campaign|ref$)/i.test(k))u.searchParams.delete(k);
      u.searchParams.sort();
      return u.hostname.replace(/^www\./,'')+u.pathname.replace(/\/$/,'')+u.search;
    }catch(_){return '';}
  }
  const stop=new Set('a au aux avec ce ces cet cette dans de des du elle en est et eux il ils je la le les leur lui ma mais me mes mon ne nos notre nous on ou par pas pour qu que qui sa se ses si son sont sur ta te tes ton tu un une vos votre vous y apres avant selon nouveau nouvelle nouveaux nouvelles plus moins sur direct live aujourd hui jour jours france francais francaise francaises monde annee annees mois news the this that those these there here were was with from after before about says said will into over under have has had their they them could would what when where which who why how some more most first last'.split(' '));
  function tokens(text){
    return new Set(normalize(text).split(' ').filter(x=>x.length>=4&&!stop.has(x)).map(x=>x.replace(/(?:es|s)$/,'')).filter(x=>x.length>=3));
  }
  function similarity(a,b){
    if(!a.size||!b.size)return {n:0,min:0,jaccard:0};
    const n=[...a].filter(v=>b.has(v)).length;
    return {n,min:n/Math.min(a.size,b.size),jaccard:n/(a.size+b.size-n)};
  }
  const sourceLinks=s=>new Set([...(s?.sources||[]),...(s?.coverage?.media||[])].map(x=>canonicalLink(x.link)).filter(Boolean));
  const titleSets=s=>[s?.title,...(s?.sources||[]).map(x=>x.title)].filter(Boolean).map(tokens).filter(x=>x.size>=3);
  const eventCache=new WeakMap();
  function eventInfo(s){
    if(!eventCache.has(s))eventCache.set(s,{links:sourceLinks(s),titles:titleSets(s),key:normalize(s.eventKey),headline:tokens(s.title)});
    return eventCache.get(s);
  }
  // Un changement de titre, d'identifiant ou de média ne renouvelle pas un sujet.
  // Deux reportages détaillés sur une même crise ne valent pas deux articles
  // si leurs sources décrivent le même fait. On évite les rapprochements sur
  // un nom de personne ou de pays seul.
  function sameEvent(a,b){
    if(!a||!b)return false;
    if(a.id&&a.id===b.id)return true;
    const A=eventInfo(a),B=eventInfo(b);
    if(A.key&&B.key&&A.key===B.key)return true;
    if([...A.links].some(x=>B.links.has(x)))return true;
    const main=similarity(A.headline,B.headline);
    if(main.n>=3&&main.min>=.67||main.n>=2&&main.min===1&&main.jaccard>=.5)return true;
    let corroborating=0;
    for(const x of A.titles)for(const y of B.titles){
      const o=similarity(x,y);
      if(o.n>=4&&o.min>=.72&&o.jaccard>=.45)return true;
      if(o.n>=3&&o.min>=.43&&o.jaccard>=.20)corroborating++;
      if(corroborating>=2)return true;
    }
    return false;
  }
  const tone=s=>['positive','negative','neutral'].includes(s.valence)?s.valence:'neutral';
  function scope(s){
    // L'événement international placé par la synthèse dans la réserve française
    // compte bien comme international, sauf angle explicitement national.
    return s.scope==='monde'||(s.scope==='france'&&s.topic==='international'&&!/\bfranc(?:e|ais|aise|aises)\b/i.test(s.title||''))?'monde':'france';
  }
  function citedFrench(s){
    return new Set((s.sources||[]).filter(x=>x?.country==='FR'&&x.name).map(x=>outletKey(x.name)).filter(Boolean)).size;
  }
  function coverage(s){
    const measured=Array.isArray(s.coverage?.media)?new Set(s.coverage.media.map(x=>outletKey(x.name)).filter(Boolean)).size:Number(s.coverage?.count)||0;
    return Math.max(measured,citedFrench(s));
  }
  const sourceCount=s=>new Set((s.sources||[]).map(x=>outletKey(x.name)).filter(Boolean)).size;
  const domesticDebate=s=>scope(s)==='france'&&['politique','justice'].includes(s.topic)&&coverage(s)>=2;
  const score=s=>coverage(s)*10+Math.min(sourceCount(s),5)+Number(domesticDebate(s))*8;
  const compare=(a,b)=>score(b)-score(a);
  function articles(edition){
    // L'ordre des réserves ne doit pas influencer le classement, excepté les
    // ex aequo. Le front reçoit les identifiants de ce même calcul.
    const all=[...(edition?.stories?.france||[]).map(x=>x.scope?x:{...x,scope:'france'}),...(edition?.stories?.monde||[]).map(x=>x.scope?x:{...x,scope:'monde'})];
    return all.filter(x=>x?.id&&x?.title&&x.sources?.some(y=>canonicalLink(y?.link)));
  }
  function available(edition){
    const all=articles(edition);
    const lead=all.find(s=>s.id===edition?.lead?.storyId), urgent=all.find(s=>s.id===edition?.priority?.storyId);
    const ordered=[lead,urgent,...all.sort(compare)].filter(Boolean);
    const chosen=[];
    for(const s of ordered)if(!chosen.some(t=>sameEvent(s,t)))chosen.push(s);
    return chosen;
  }
  function previousVisible(edition){
    if(!edition)return [];
    const all=articles(edition), ids=edition.generalOrder;
    if(Array.isArray(ids)&&ids.length===SIZE&&new Set(ids).size===SIZE){
      const byId=new Map(all.map(x=>[x.id,x])), ordered=ids.map(x=>byId.get(x)).filter(Boolean);
      if(ordered.length===SIZE)return ordered;
    }
    // Première migration : même calcul que l'écran pour une édition antérieure
    // (qui ne stockait pas encore le tableau d'identifiants affichés).
    return selectGeneral(edition).stories;
  }
  function isFresh(story,prior,now){
    if(!prior.length)return true;
    if(prior.some(s=>sameEvent(s,story)))return false;
    // Ce n'est pas une nouvelle date de mise en page : il faut une source
    // encore récente et datée. Les faits de la réserve restent possibles si
    // le lecteur ne les avait pas encore vus.
    return (story.sources||[]).some(a=>Number.isFinite(Date.parse(a.publishedAt))&&Date.parse(a.publishedAt)>=now-MAX_AGE_H*3600e3&&Date.parse(a.publishedAt)<=now+3600e3);
  }
  function selectGeneral(edition,previous=null,options={}){
    const now=options.now??(Date.parse(edition?.generatedAt??'')||Date.now()); // date réelle de l'édition
    const prior=previousVisible(previous), fresh=new Map();
    const pool=available(edition), lead=pool.find(s=>s.id===edition?.lead?.storyId), urgent=pool.find(s=>s.id===edition?.priority?.storyId);
    for(const s of pool)fresh.set(s.id,isFresh(s,prior,now));
    const picked=[], used=new Set(), locked=new Set();
    function take(s,lock=false){
      if(!s||used.has(s.id)||picked.length>=SIZE)return false;
      used.add(s.id);picked.push(s);if(lock)locked.add(s.id);return true;
    }
    take(lead,true);take(urgent,true);
    // Politique, élections et justice : au maximum trois principaux dossiers
    // français corroborés, y compris si leur tonalité est réellement neutre.
    for(const s of pool.filter(domesticDebate).sort(compare).slice(0,3))take(s,true);
    const count=(arr,fn)=>arr.filter(fn).length;
    const n=()=>count(picked,s=>tone(s)==='neutral');
    const countryGoal=Math.max(SIZE-count(pool,s=>scope(s)==='monde'),Math.min(10,count(pool,s=>scope(s)==='france')));
    function penalty(arr){
      const fr=count(arr,s=>scope(s)==='france'), pos=count(arr,s=>tone(s)==='positive'), neg=count(arr,s=>tone(s)==='negative'), neu=arr.length-pos-neg;
      // Chercher une répartition géographique et tonale équilibrée. L'actualité
      // neutre majeure n'est jamais transformée artificiellement en bonne/mauvaise.
      const essentialNeutral=count(arr,s=>tone(s)==='neutral'&&locked.has(s.id));
      return Math.abs(fr-countryGoal)*12+Math.abs(pos-neg)*5+Math.max(0,neu-essentialNeutral)*14;
    }
    while(picked.length<SIZE){
      const goalPos=Math.ceil((SIZE-n())/2),goalNeg=Math.floor((SIZE-n())/2);
      const candidates=pool.filter(x=>!used.has(x.id));
      if(!candidates.length)break;
      const limits=s=>scope(s)==='france'?countryGoal:SIZE-countryGoal;
      const withinScope=s=>count(picked,x=>scope(x)===scope(s))<limits(s);
      const withinTone=s=>tone(s)==='positive'?count(picked,x=>tone(x)==='positive')<goalPos:tone(s)==='negative'?count(picked,x=>tone(x)==='negative')<goalNeg:false;
      let layer=candidates.filter(s=>withinScope(s)&&withinTone(s));
      if(!layer.length)layer=candidates.filter(withinScope);
      if(!layer.length)layer=candidates.filter(withinTone);
      if(!layer.length)layer=candidates;
      layer.sort((a,b)=>Number(tone(a)==='neutral')-Number(tone(b)==='neutral')||compare(a,b));
      take(layer[0]);
    }
    // Réparation déterministe : remplacer uniquement les sujets non imposés,
    // d'abord dans le même groupe/tonalité, puis par le moindre écart réel.
    // Les dix nouveautés priment sur un classement fondé sur la popularité.
    const freshCount=()=>picked.filter(s=>fresh.get(s.id)).length;
    if(prior.length)while(freshCount()<MIN_FRESH){
      let best=null;
      for(const s of pool.filter(x=>!used.has(x.id)&&fresh.get(x.id))){
        for(let i=0;i<picked.length;i++){
          const old=picked[i];
          if(locked.has(old.id)||fresh.get(old.id))continue;
          const trial=picked.slice();trial[i]=s;
          const delta=penalty(trial)*1000-score(s)+score(old);
          if(!best||delta<best.delta)best={s,i,delta};
        }
      }
      if(!best)break;
      used.delete(picked[best.i].id);picked[best.i]=best.s;used.add(best.s.id);
    }
    // Corriger au mieux l'équilibre final sans réduire le renouvellement et
    // sans sacrifier la Une ou les dossiers nationaux essentiels.
    let improved=true;
    while(improved){
      improved=false;
      const base=penalty(picked);
      let best=null;
      for(const s of pool.filter(x=>!used.has(x.id))){
        for(let i=0;i<picked.length;i++){
          const old=picked[i];
          if(locked.has(old.id))continue;
          if(prior.length&&freshCount()-Number(fresh.get(old.id))+Number(fresh.get(s.id))<MIN_FRESH)continue;
          const trial=picked.slice();trial[i]=s;const p=penalty(trial);
          if(p<base&&(!best||p<best.p||p===best.p&&score(s)>score(best.s)))best={s,i,p};
        }
      }
      if(best){used.delete(picked[best.i].id);picked[best.i]=best.s;used.add(best.s.id);improved=true;}
    }
    const ordered=picked.slice().sort(compare);
    const li=lead?ordered.findIndex(x=>x.id===lead.id):-1;if(li>0)ordered.unshift(...ordered.splice(li,1));
    const stats={total:ordered.length,france:count(ordered,s=>scope(s)==='france'),monde:count(ordered,s=>scope(s)==='monde'),positive:count(ordered,s=>tone(s)==='positive'),negative:count(ordered,s=>tone(s)==='negative'),neutral:count(ordered,s=>tone(s)==='neutral'),fresh:count(ordered,s=>fresh.get(s.id)),previous:prior.length};
    return {stories:ordered,ids:ordered.map(x=>x.id),freshIds:ordered.filter(s=>fresh.get(s.id)).map(x=>x.id),stats};
  }
  const api={SIZE,MIN_FRESH,outletKey,canonicalLink,sameEvent,scope,coverage,domesticDebate,available,previousVisible,selectGeneral};
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.LBISelection=api;
})(typeof globalThis!=='undefined'?globalThis:this);
