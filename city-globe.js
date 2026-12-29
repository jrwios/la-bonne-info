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
 function draw(now){
  const city=window.LBI_CITY?.selectCity();
  if(!city||!coords[city.id])return;
  if(city.id!==id){id=city.id;position=coords[id];started=now;}
  const angle=(position[0]+(reduced.matches?0:(now-started)/1000*12))*D;
  const tilt=position[1]*D*.45,sin=Math.sin(angle),cos=Math.cos(angle),st=Math.sin(tilt),ct=Math.cos(tilt);
  const project=v=>{const x=-sin*v[0]+cos*v[1],depth=cos*v[0]+sin*v[1],y=ct*v[2]-st*depth,z=ct*depth+st*v[2];return [center+radius*x,center-radius*y,z]};
  ctx.clearRect(0,0,size,size);
  const g=ctx.createRadialGradient(center-22,center-30,4,center,center,radius);g.addColorStop(0,'#262522');g.addColorStop(1,'#080909');
  ctx.beginPath();ctx.arc(center,center,radius,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#c9a96d';ctx.lineWidth=1.6;ctx.stroke();
  function stroke(paths,color,width){ctx.beginPath();for(const line of paths){let prev=null;for(const v of line){const p=project(v);if(p[2]>=0){if(prev&&prev[2]>=0)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);}prev=p;}}ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
  stroke(graticule,'rgba(205,174,113,.25)',.7);stroke(lines,'#d7b778',1.45);
  stroke([equator],'rgba(226,197,138,.72)',1.15);
  const badge=project(vector([angle/D,0]));ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 11px system-ui, sans-serif';ctx.lineWidth=3.3;ctx.strokeStyle='#101112';ctx.strokeText('LBI',badge[0],badge[1]);ctx.fillStyle='#E2C58A';ctx.fillText('LBI',badge[0],badge[1]);ctx.restore();
  const p=project(vector(position));
  if(p[2]>=0){
   // A slow breathing halo keeps the geographic marker legible. Never flash or hide it.
   const beat=reduced.matches?0.35:(1-Math.cos(2*Math.PI*(now-started)/2400))/2;
   ctx.save();
   ctx.beginPath();ctx.arc(p[0],p[1],6+4*beat,0,2*Math.PI);
   ctx.fillStyle='rgba(255,215,128,'+(0.13+0.17*beat)+')';ctx.fill();
   ctx.beginPath();ctx.arc(p[0],p[1],3.2+0.35*beat,0,2*Math.PI);
   ctx.globalAlpha=0.82+0.18*beat;ctx.fillStyle='#ffdc8d';ctx.fill();
   ctx.strokeStyle='#fff4c2';ctx.lineWidth=0.8;ctx.stroke();ctx.restore();
  }
 }
 function tick(now){if(document.hidden||reduced.matches){frame=0;return;}if(now-last>50){draw(now);last=now;}frame=requestAnimationFrame(tick);}
 function resume(){if(frame)cancelAnimationFrame(frame);frame=0;draw(performance.now());if(!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick);}
 document.addEventListener('visibilitychange',resume);reduced.addEventListener?.('change',resume);
 // When the daily city switches at Paris midnight, the normal animation picks it up.
 if(reduced.matches)setInterval(()=>draw(performance.now()),60000);
 resume();
})();
