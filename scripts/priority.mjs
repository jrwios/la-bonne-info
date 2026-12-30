// The priority strip is exceptional. It never uses an unverified raw headline,
// never extends its expiry just because yesterday's article is retained.
export const PRIORITY_CATEGORIES=new Set(['disaster','kidnapping','climate','political','economic','military']);
const LANGS=['en','es','de','it','ar','zh'];
const URGENCY_MS=3*3600e3;
const outlet=n=>String(n||'').trim().normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/^le monde.*$/,'le monde').replace(/^(france\s*24|rfi)(?:\b|\s|$).*$/,'france medias monde');
const clean=t=>typeof t==='string'&&t.trim()&&t.trim().length<=150&&!/[<>!！\r\n]/.test(t);
export function classifyPriority(value,title,urgent=false){
 if(urgent!==true)return {};
 if(!PRIORITY_CATEGORIES.has(value)||!clean(title)||/[0-9]/.test(title)||title.trim().split(/\s+/).length>16)return {};
 return {priorityCategory:value,priorityTitle:title.trim(),priorityUrgent:true};
}
export function choosePriority(stories,now=new Date()){
 const t=+now,eligible=[];
 for(const s of stories||[]){
  if(!s||s.priorityUrgent!==true||s.valence==='positive'||!s.id||!PRIORITY_CATEGORIES.has(s.priorityCategory)||!clean(s.priorityTitle)||!LANGS.every(l=>clean(s.i18n?.[l]?.priorityTitle)))continue;
  const recent=(s.sources||[]).filter(a=>/^https:\/\//.test(a.link||'')&&/T\d{2}:\d{2}/.test(String(a.publishedAt))&&Number.isFinite(Date.parse(a.publishedAt))&&Date.parse(a.publishedAt)<=t+5*60e3&&Date.parse(a.publishedAt)>t-URGENCY_MS);
  const names=new Set(recent.map(a=>outlet(a.name)).filter(Boolean));if(names.size<3)continue;
  const latest=Math.min(t,Math.max(...recent.map(a=>Date.parse(a.publishedAt))));
  eligible.push({storyId:s.id,category:s.priorityCategory,checkedAt:new Date(t).toISOString(),expiresAt:new Date(latest+URGENCY_MS).toISOString(),sourceCount:names.size,coverage:s.coverage?.count||0});
 }
 eligible.sort((a,b)=>b.coverage-a.coverage||b.sourceCount-a.sourceCount||Date.parse(b.expiresAt)-Date.parse(a.expiresAt));
 const top=eligible[0];return top?{storyId:top.storyId,category:top.category,checkedAt:top.checkedAt,expiresAt:top.expiresAt,sourceCount:top.sourceCount}:null;
}
