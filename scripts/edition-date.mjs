// La production du numéro de minuit commence avant le changement de date.
// L'horodatage des faits et de leur collecte, lui, reste toujours réel.
const parisDay=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'});
const parisTime=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
export const actualParisDay=(now=new Date())=>parisDay.format(now);
export function editionDate(now=new Date()){
 const day=actualParisDay(now),[hours,minutes]=parisTime.format(now).split(':').map(Number);
 if(hours*60+minutes<22*60+45)return day;
 const next=new Date(day+'T12:00:00Z');next.setUTCDate(next.getUTCDate()+1);
 return next.toISOString().slice(0,10);
}

// Les créneaux sont définis en heure de Paris ; les délais réels sont des
// instants UTC. Aucun retard de cron ne doit se transformer en édition fantôme.
export function publicationWindow(now=new Date()){
 const [h,m]=parisTime.format(now).split(':').map(Number), minute=h*60+m;
 const target=[7*60,12*60,19*60,24*60].find(t=>minute>=t-75&&minute<t);
 if(target===undefined)return null;
 const deadline=now.getTime()+((target-minute)*60-now.getUTCSeconds())*1000-now.getUTCMilliseconds();
 return {date:editionDate(now),startMs:deadline-75*60000,deadlineMs:deadline,cutoffMs:deadline-25*60000};
}
export function alreadyPublishedForWindow(edition,window){
 const stamp=Date.parse(edition?.storiesAt||'');
 return !!window&&edition?.date===window.date&&Number.isFinite(stamp)&&stamp>=window.startMs&&stamp<window.deadlineMs&&edition?.renewal?.stats?.fresh>=10;
}
