'use strict';
// Orthographic globe; true WGS84 positions, continuously rotating. Reduced motion is respected.
(function(){
 const canvas=document.getElementById('city-globe');
 if(!canvas||!Array.isArray(window.LBI_GLOBE_LAND))return;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const D=Math.PI/180, coords={havana:[-82.3666,23.1136],toronto:[-79.38,43.65],'bangkok-street-food':[100.50,13.76],shanghai:[121.47,31.23],'chicago-metro':[-87.63,41.88],dubai:[55.27,25.20],rome:[12.50,41.90],'new-york-taxi':[-74.01,40.71],tokyo:[139.69,35.68],'mexico-street':[-99.13,19.43],rio:[-43.17,-22.91],'new-york':[-74.01,40.71],'london-offices':[-0.13,51.51],'cape-town':[18.42,-33.92],'hong-kong-tram':[114.17,22.32],singapore:[103.82,1.35],london:[-0.13,51.51],'new-york-park':[-74.01,40.71],sydney:[151.21,-33.87]};
 // On phones, detect two nearby taps without intercepting a scroll or pinching.
 const zoom=document.getElementById('city-globe-zoom');
 if(zoom){
  const words={
   fr:['Agrandir le globe de 50 % (double-tap)','Réduire le globe (double-tap)'],
   en:['Enlarge the globe by 50% (double tap)','Restore globe size (double tap)'],
   es:['Ampliar el globo un 50 % (doble toque)','Restaurar el tamaño (doble toque)'],
   de:['Globus um 50 % vergrößern (Doppeltippen)','Globus verkleinern (Doppeltippen)'],
   it:['Ingrandisci il globo del 50% (doppio tocco)','Ripristina dimensioni (doppio tocco)'],
   ar:['تكبير الكرة الأرضية بنسبة 50٪ (نقرتان)','إعادة حجم الكرة الأرضية (نقرتان)'],
   zh:['将地球仪放大50%（双击）','恢复地球仪大小（双击）']
  };
  let lastTap=null,down=null,lastTouch=-Infinity;
  const label=()=>{const l=(document.documentElement.lang||'fr').split('-')[0],s=(words[l]||words.fr)[zoom.getAttribute('aria-pressed')==='true'?1:0];zoom.setAttribute('aria-label',s);zoom.title=s;};
  const toggle=()=>{zoom.setAttribute('aria-pressed',String(zoom.getAttribute('aria-pressed')!=='true'));label();};
  zoom.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&e.isPrimary){down={x:e.clientX,y:e.clientY,id:e.pointerId};}});
  zoom.addEventListener('pointercancel',()=>{down=null;lastTap=null;});
  zoom.addEventListener('pointerup',e=>{
   if(e.pointerType==='mouse'||!e.isPrimary||!down||down.id!==e.pointerId)return;
   const now=performance.now(),p={x:e.clientX,y:e.clientY,t:now};lastTouch=now;
   const moved=Math.hypot(p.x-down.x,p.y-down.y)>12;down=null;
   if(moved){lastTap=null;return;}
   if(lastTap&&now-lastTap.t<=400&&Math.hypot(p.x-lastTap.x,p.y-lastTap.y)<=30){lastTap=null;toggle();}
   else lastTap=p;
  });
  zoom.addEventListener('dblclick',e=>{e.preventDefault();if(performance.now()-lastTouch>700)toggle();});
  zoom.addEventListener('click',e=>{if(e.detail===0)toggle();}); // keyboard / assistive activation
  label();
  if(typeof MutationObserver!=='undefined')new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const size=164,center=size/2,radius=size/2-5;
 canvas.width=canvas.height=size*2;ctx.scale(2,2);
 const vector=([lon,lat])=>{let a=lon*D,b=lat*D;return [Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b)]};
 const lines=window.LBI_GLOBE_LAND.map(p=>p.map(vector));
 const graticule=[],equator=[];for(let lon=-180;lon<=180;lon+=2)equator.push(vector([lon,0]));
 for(let lon=-180;lon<180;lon+=30){const p=[];for(let lat=-90;lat<=90;lat+=4)p.push(vector([lon,lat]));graticule.push(p);}
 for(let lat=-60;lat<=60;lat+=30){const p=[];for(let lon=-180;lon<=180;lon+=4)p.push(vector([lon,lat]));graticule.push(p);}
 let id='',position=null,started=0,frame=0,last=0;
 function paint(ctx,position,now,started,article=false,marker=true,route=null,highlight=null){
  // Same renderer and rotation direction on both surfaces. Flights are shown
  // with a slow forward rotation, then the globe completes the turn without reversing.
  const seconds=Math.max(0,(now-started)/1000),flightSeconds=6.2,slowRate=.45,fastRate=12;
  const cycleSeconds=flightSeconds+(360-flightSeconds*slowRate)/fastRate;
  const cycle=seconds%cycleSeconds,turns=Math.floor(seconds/cycleSeconds);
  const rotation=reduced.matches?0:article&&route?turns*360+Math.min(cycle,flightSeconds)*slowRate+Math.max(0,cycle-flightSeconds)*fastRate:seconds*12;
  const angle=(position[0]+rotation)*D;
  const tilt=position[1]*D*(route?1:.45),sin=Math.sin(angle),cos=Math.cos(angle),st=Math.sin(tilt),ct=Math.cos(tilt);
  const project=v=>{const x=-sin*v[0]+cos*v[1],depth=cos*v[0]+sin*v[1],y=ct*v[2]-st*depth,z=ct*depth+st*v[2];return [center+radius*x,center-radius*y,z]};
  ctx.clearRect(0,0,size,size);
  const g=ctx.createRadialGradient(center-22,center-30,4,center,center,radius);g.addColorStop(0,'#262522');g.addColorStop(1,'#080909');
  ctx.beginPath();ctx.arc(center,center,radius,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#c9a96d';ctx.lineWidth=1.6;ctx.stroke();
  function stroke(paths,color,width){ctx.beginPath();for(const line of paths){let prev=null;for(const v of line){const p=project(v);if(p[2]>=0){if(prev&&prev[2]>=0)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);}prev=p;}}ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
  if(highlight&&window.LBI_GLOBE_COUNTRIES?.[highlight]){
   // Clip country polygons to the visible hemisphere. The red region is actual Natural Earth geometry.
   const polygons=window.LBI_GLOBE_COUNTRIES[highlight];
   ctx.save();ctx.beginPath();ctx.arc(center,center,radius,0,Math.PI*2);ctx.clip();
   for(const poly of polygons){ctx.beginPath();for(const ring of poly){
    const verts=ring.map(vector),clipped=[];
    for(let i=0;i<verts.length;i++){const a=verts[i],b=verts[(i+1)%verts.length],pa=project(a),pb=project(b);
     if(pa[2]>=0)clipped.push(pa);
     if((pa[2]>=0)!==(pb[2]>=0)){const t=pa[2]/(pa[2]-pb[2]),v=a.map((x,j)=>x+(b[j]-x)*t),n=Math.hypot(...v);if(n)clipped.push(project(v.map(x=>x/n)));}
    }
    if(clipped.length>2){ctx.moveTo(clipped[0][0],clipped[0][1]);for(const q of clipped.slice(1))ctx.lineTo(q[0],q[1]);ctx.closePath();}
   }ctx.fillStyle='rgba(194,48,57,.82)';ctx.fill('evenodd');}
   ctx.restore();
  }
  stroke(graticule,'rgba(205,174,113,.25)',.7);stroke(lines,'#d7b778',1.45);
  stroke([equator],'rgba(226,197,138,.72)',1.15);
  const badge=project(vector([angle/D,0]));ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 11px system-ui, sans-serif';ctx.lineWidth=3.3;ctx.strokeStyle='#101112';ctx.strokeText('LBI',badge[0],badge[1]);ctx.fillStyle='#E2C58A';ctx.fillText('LBI',badge[0],badge[1]);ctx.restore();
  if(route?.length===2){
   const a=vector(route[0]),b=vector(route[1]),dot=Math.max(-1,Math.min(1,a.reduce((n,x,i)=>n+x*b[i],0))),arc=Math.acos(dot);
   const vAt=t=>{if(arc<1e-5)return a;const p=a.map((x,i)=>(Math.sin((1-t)*arc)*x+Math.sin(t*arc)*b[i])/Math.sin(arc));return p;};
   const progress=reduced.matches?1:Math.min(1,cycle/5.6);
   ctx.save();ctx.beginPath();let drawing=false;
   for(let i=0;i<=Math.max(1,Math.floor(progress*80));i++){const q=project(vAt(Math.min(progress,i/80)));if(q[2]<0){drawing=false;continue;}if(!drawing){ctx.moveTo(q[0],q[1]);drawing=true;}else ctx.lineTo(q[0],q[1]);}
   ctx.strokeStyle='#ff4b55';ctx.lineWidth=2.4;ctx.setLineDash([3,4]);ctx.stroke();ctx.restore();
   if(!reduced.matches){const q=project(vAt(progress)),q2=project(vAt(Math.min(1,progress+.025))),q1=project(vAt(Math.max(0,progress-.025)));if(q[2]>0){
    ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(Math.atan2(q2[1]-q1[1],q2[0]-q1[0]));ctx.scale(1.25,1.25);
    ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(1,-2);ctx.lineTo(-2,-8);ctx.lineTo(-4,-8);ctx.lineTo(-3,-2);ctx.lineTo(-7,-3);ctx.lineTo(-8,-5);ctx.lineTo(-9,-5);ctx.lineTo(-8,0);ctx.lineTo(-9,5);ctx.lineTo(-8,5);ctx.lineTo(-7,3);ctx.lineTo(-3,2);ctx.lineTo(-4,8);ctx.lineTo(-2,8);ctx.lineTo(1,2);ctx.closePath();
    ctx.fillStyle='#ffefdb';ctx.fill();ctx.strokeStyle='#c9a96d';ctx.lineWidth=.6;ctx.stroke();ctx.restore();
   }}
  }
  for(const loc of (route?.length===2?route:marker?[position]:[])){
   const p=project(vector(loc));if(p[2]<0)continue;
   // Slow breathing halo: visible, not flashing.
   const beat=reduced.matches?0.35:(1-Math.cos(2*Math.PI*(now-started)/2400))/2;
   ctx.save();
   ctx.beginPath();ctx.arc(p[0],p[1],6+4*beat,0,2*Math.PI);
   ctx.fillStyle='rgba(255,65,75,'+(0.14+0.20*beat)+')';ctx.fill();
   ctx.beginPath();ctx.arc(p[0],p[1],3.2+0.35*beat,0,2*Math.PI);
   ctx.globalAlpha=0.82+0.18*beat;ctx.fillStyle='#ff4b55';ctx.fill();
   ctx.strokeStyle='#fff4f3';ctx.lineWidth=0.8;ctx.stroke();ctx.restore();
  }
 }
 let articleCanvas=null,articleContext=null,articleStart=0;
 function draw(now){
  const city=window.LBI_CITY?.selectCity();
  if(city&&coords[city.id]){
   if(city.id!==id){id=city.id;position=coords[id];started=now;}
   paint(ctx,position,now,started);
  }
  const item=document.getElementById('article-globe');
  if(item!==articleCanvas){articleCanvas=item;articleStart=now;articleContext=null;if(item){item.width=item.height=size*2;articleContext=item.getContext('2d');articleContext?.scale(2,2);}}
  if(item&&articleContext){
   const lon=Number(item.dataset.lon),lat=Number(item.dataset.lat);
   if(Number.isFinite(lon)&&Number.isFinite(lat)){let route=null;try{const r=JSON.parse(item.dataset.route||'null');if(Array.isArray(r)&&r.length===2&&r.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))route=r;}catch(_){}paint(articleContext,[lon,lat],now,articleStart,true,item.dataset.pin==='1',route,item.dataset.country||null);}
  }
 }
 // The same 50% double tap as on the home globe, without consuming swipe gestures.
 const zoomSelector='.article-globe-zoom';let articleDown=null,articleTap=null,articleTouch=-Infinity;
 function articleZoom(button){const next=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(next));button.setAttribute('aria-label',next?button.dataset.restore:button.dataset.enlarge);}
 document.addEventListener('pointerdown',e=>{const b=e.target.closest?.(zoomSelector);if(b&&e.pointerType!=='mouse'&&e.isPrimary)articleDown={b,id:e.pointerId,x:e.clientX,y:e.clientY};});
 document.addEventListener('pointercancel',()=>{articleDown=null;articleTap=null;});
 document.addEventListener('pointerup',e=>{const b=e.target.closest?.(zoomSelector);if(!b||e.pointerType==='mouse'||!articleDown||articleDown.b!==b||articleDown.id!==e.pointerId)return;const down=articleDown;articleDown=null;if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>12){articleTap=null;return;}const now=performance.now();articleTouch=now;if(articleTap&&articleTap.b===b&&now-articleTap.t<=400&&Math.hypot(e.clientX-articleTap.x,e.clientY-articleTap.y)<=30){articleTap=null;articleZoom(b);e.preventDefault();}else articleTap={b,x:e.clientX,y:e.clientY,t:now};});
 document.addEventListener('dblclick',e=>{const b=e.target.closest?.(zoomSelector);if(b){e.preventDefault();if(performance.now()-articleTouch>700)articleZoom(b);}});
 document.addEventListener('click',e=>{const b=e.target.closest?.(zoomSelector);if(b&&e.detail===0)articleZoom(b);});
 function tick(now){if(document.hidden||reduced.matches){frame=0;return;}if(now-last>50){draw(now);last=now;}frame=requestAnimationFrame(tick);}
 function resume(){if(frame)cancelAnimationFrame(frame);frame=0;draw(performance.now());if(!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick);}
 document.addEventListener('visibilitychange',resume);reduced.addEventListener?.('change',resume);
 // When the daily city switches at Paris midnight, the normal animation picks it up.
 if(reduced.matches)setInterval(()=>draw(performance.now()),60000);
 if(typeof MutationObserver!=='undefined'){const app=document.getElementById('app');if(app)new MutationObserver(()=>{if(reduced.matches)draw(performance.now());}).observe(app,{childList:true});}
 resume();
})();
