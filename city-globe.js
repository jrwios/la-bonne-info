'use strict';
// Orthographic globe; true WGS84 positions, continuously rotating. Reduced motion is respected.
(function(){
 const canvas=document.getElementById('city-globe');
 if(!canvas||!Array.isArray(window.LBI_GLOBE_LAND))return;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const D=Math.PI/180, coords={toronto:[-79.38,43.65],'bangkok-street-food':[100.50,13.76],shanghai:[121.47,31.23],'chicago-metro':[-87.63,41.88],dubai:[55.27,25.20],rome:[12.50,41.90],'new-york-taxi':[-74.01,40.71],tokyo:[139.69,35.68],'mexico-street':[-99.13,19.43],rio:[-43.17,-22.91],'new-york':[-74.01,40.71],'london-offices':[-0.13,51.51],'cape-town':[18.42,-33.92],'hong-kong-tram':[114.17,22.32],singapore:[103.82,1.35],london:[-0.13,51.51],'new-york-park':[-74.01,40.71],sydney:[151.21,-33.87]};
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const size=164,center=size/2,radius=size/2-5;
 canvas.width=canvas.height=size;
 const vector=([lon,lat])=>{let a=lon*D,b=lat*D;return [Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b)]};
 const lines=window.LBI_GLOBE_LAND.map(p=>p.map(vector));
 const graticule=[];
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
  const p=project(vector(position));
  if(p[2]>=0){ctx.beginPath();ctx.arc(p[0],p[1],6,0,2*Math.PI);ctx.fillStyle='rgba(255,215,128,.25)';ctx.fill();ctx.beginPath();ctx.arc(p[0],p[1],3.2,0,2*Math.PI);ctx.fillStyle='#ffdc8d';ctx.fill();ctx.strokeStyle='#fff4c2';ctx.lineWidth=1;ctx.stroke();}
 }
 function tick(now){if(document.hidden||reduced.matches){frame=0;return;}if(now-last>50){draw(now);last=now;}frame=requestAnimationFrame(tick);}
 function resume(){if(frame)cancelAnimationFrame(frame);frame=0;draw(performance.now());if(!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick);}
 document.addEventListener('visibilitychange',resume);reduced.addEventListener?.('change',resume);
 // When the daily city switches at Paris midnight, the normal animation picks it up.
 if(reduced.matches)setInterval(()=>draw(performance.now()),60000);
 resume();
})();
