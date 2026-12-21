'use strict';
// V17 – gedetailleerde 2,5D-demonstraties. Illustratieve modellen, geen echte metingen.
window.GereedschapDemonstraties=(()=>{
 const C={bg:'#1b2731',ink:'#d8ebf3',muted:'#b5c9d5',cyan:'#9ce6ff',gold:'#ffd58b',green:'#98efb5',red:'#ff9d8b'};
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 function gradient(c,x,y,a,b,stops){const g=c.createLinearGradient(x,y,a,b);stops.forEach(([n,k])=>g.addColorStop(n,k));return g}
 function radial(c,x,y,r,stops){const g=c.createRadialGradient(x-r*.26,y-r*.28,1,x,y,r);stops.forEach(([n,k])=>g.addColorStop(n,k));return g}
 function label(c,s,x,y,color=C.muted,size=11,align='center',bold=false){c.fillStyle=color;c.font=(bold?'600 ':'')+size+'px Arial, sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
 function rect(c,x,y,w,h,fill,stroke){c.fillStyle=fill;c.fillRect(x,y,w,h);if(stroke){c.strokeStyle=stroke;c.lineWidth=.85;c.strokeRect(x+.4,y+.4,w-.8,h-.8)}}
 function roundPath(c,x,y,w,h,r=4){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath()}
 function rnd(c,x,y,w,h,r,fill,stroke){roundPath(c,x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=.9;c.stroke()}}
 function poly(c,points,fill,stroke){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=.85;c.stroke()}}
 function line(c,x,y,a,b,color=C.cyan,width=1.5,dash=[]){c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();c.setLineDash([])}
 function circle(c,x,y,r,fill,stroke){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}}
 function ellipse(c,x,y,rx,ry,fill,stroke){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=.8;c.stroke()}}
 function shadow(c,fn,blur=5){c.save();c.shadowColor='#03090dc9';c.shadowBlur=blur;c.shadowOffsetX=1;c.shadowOffsetY=3;fn();c.restore()}
 function arrow(c,x,y,a,b,color=C.cyan){line(c,x,y,a,b,color,1.3);const t=Math.atan2(b-y,a-x);line(c,a,b,a-6*Math.cos(t-.52),b-6*Math.sin(t-.52),color);line(c,a,b,a-6*Math.cos(t+.52),b-6*Math.sin(t+.52),color)}
 function bg(c){
  rect(c,0,0,400,190,gradient(c,0,0,400,190,[[0,'#40535c'],[.46,'#293943'],[1,'#17242d']]));
  // Deterministic fine bench texture, never flickers as parts move.
  c.save();c.globalAlpha=.11;
  for(let i=0;i<320;i++){let x=(i*113.7)%400,y=(i*71.3)%190;line(c,x,y,x+((i%5)+2),y+.22,i%2?'#c5d3da':'#09141c',.4)}
  c.restore();
 }
 function steel(c,y,h){return gradient(c,0,y,0,y+h,[[0,'#f1f5f5'],[.09,'#abb8bf'],[.25,'#dbe1e3'],[.49,'#b3c2c9'],[.65,'#82959e'],[.9,'#c7d2d7'],[1,'#6e858f']])}
 function brushed(c,x,y,w,h){c.save();c.globalAlpha=.12;for(let i=0;i<h*2;i++){let a=y+i*.5;line(c,x,a,x+w,a,i%3?'#f7ffff':'#405862',.28)}c.restore()}
 function metalPoly(c,points,y,h){
  shadow(c,()=>poly(c,points.map(([x,z])=>[x+1,z+2]),'#637b85','#475b64'),3);
  poly(c,points,steel(c,y,h),'#d0dbdf');
  c.save();c.clip();const xs=points.map(a=>a[0]);brushed(c,Math.min(...xs),y,Math.max(...xs)-Math.min(...xs),h);c.restore();
  for(let i=0;i<points.length-1;i++){const [x,z]=points[i],[a,b]=points[i+1];if(z===b)line(c,x,z,a,b,'#f1f6f7',.5)}
 }
 function dimension(c,x1,x2,y,text){
  line(c,x1,y-7,x1,y+7,C.cyan,.8);line(c,x2,y-7,x2,y+7,C.cyan,.8);
  arrow(c,(x1+x2)/2,y,x1,y,C.cyan);arrow(c,(x1+x2)/2,y,x2,y,C.cyan);
  label(c,text,(x1+x2)/2,y+12,C.cyan,10,'center',true)
 }
 // An LCD with segmented digits (not an arbitrary label painted over the tool).
 const segs={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg'};
 function lcdDigit(c,x,y,scale,d){const t=scale,w=9*t,h=17*t,z=1.4*t;
  const lines={a:[x+z,y,x+w-z,y],b:[x+w,y+z,x+w,y+h/2-z],c:[x+w,y+h/2+z,x+w,y+h-z],d:[x+z,y+h,x+w-z,y+h],e:[x,y+h/2+z,x,y+h-z],f:[x,y+z,x,y+h/2-z],g:[x+z,y+h/2,x+w-z,y+h/2]};
  c.lineCap='round';for(const [k,l] of Object.entries(lines))line(c,...l,segs[d]?.includes(k)?'#202c25':'#91a391',1.8*t);c.lineCap='butt';
 }
 function lcd(c,x,y,w,h,value){
  rnd(c,x,y,w,h,3,gradient(c,0,y,0,y+h,[[0,'#a2b9a2'],[.16,'#c4d2ba'],[.45,'#becfb7'],[.95,'#a7bba5']]),'#43584f');
  const str=value.toFixed(2),sc=Math.min(1.05,h/23),len=str.replace('.','').length*(12*sc)+4*sc;let dx=x+w-18-len,dy=y+(h-17*sc)/2;
  for(const a of str){if(a==='.'){circle(c,dx+1.6*sc,dy+17*sc,1.2*sc,'#202c25');dx+=4*sc}else{lcdDigit(c,dx,dy,sc,a);dx+=12*sc}}
  label(c,'mm',x+w-7,y+6,'#293b31',6.5,'right',true);
  line(c,x+3,y+2,x+w-3,y+2,'#dce7d4',.6)
 }
 function block(c,x,y,w,h){
  shadow(c,()=>rect(c,x,y,w,h,'#8d969b'),5);
  poly(c,[[x,y],[x+5,y-5],[x+w+5,y-5],[x+w,y]],'#d0d5d6','#dee6e6');
  poly(c,[[x+w,y],[x+w+5,y-5],[x+w+5,y+h-5],[x+w,y+h]],'#526772','#b9c9cf');
  rect(c,x,y,w,h,gradient(c,0,y,0,y+h,[[0,'#72858d'],[.28,'#8e9ba1'],[.75,'#4c6069'],[1,'#697d86']]),'#d5e0e1');
  brushed(c,x+1,y+1,w-2,h-2);label(c,'Werkstuk',x+w/2,y+h/2,'#e1e9ed',7.4);
 }
 function caliper(c,s,p){
  // Scale geometry: 2.25 drawing pixels per mm, so the 24 mm sample = 54 pixels.
  const scale=2.25,datum=59,inside=s===3,opening=inside?6+26*ease(p):s===0?16*(1-ease(p)):s===1?52-28*ease(p):24;
  const x=datum+opening*scale,bt=69,railEnd=392;
  // Flat stainless beam behind the moving carriage. Printed ticks correspond to its mk/mm scale.
  shadow(c,()=>rnd(c,29,bt,railEnd-29,23,2,steel(c,bt,23),'#d8e1e3'),4);
  brushed(c,31,bt+1,railEnd-33,22);
  for(let n=0;n<=147;n++){const q=datum+n*scale;if(q>railEnd-1)break;const tall=n%10===0?10:n%5===0?7:4;line(c,q,bt+1,q,bt+1+tall,'#344950',n%10===0?.85:.45);if(n%10===0)label(c,String(n),q,bt+16,'#30434c',6.4)}
  line(c,31,bt+21,railEnd-2,bt+21,'#5e767f',.9);
  // Fixed jaw: working face right at datum. Inside jaw has a pointed outward-facing nose.
  metalPoly(c,[[29,70],[36,61],[45,60],[59,72],[59,144],[52,151],[42,147],[36,131],[29,112]],60,91);
  // The narrow tips face OUTWARDS. The left working face lies at datum, the right at x.
  // The overlapping tips at zero are depth-offset on an M-type caliper.
  if(inside){
   const right=datum+32*scale;
   // Cross-section of a slotted block: the two inner walls are exactly 32 mm apart.
   for(const [a,w] of [[datum-25,25],[right,25]]){
    shadow(c,()=>rect(c,a,21,w,23,'#68808a'),3);
    rect(c,a,21,w,23,gradient(c,0,21,0,44,[[0,'#a5bac1'],[.4,'#748e98'],[1,'#4e646e']]),'#c6d4da');
    brushed(c,a+1,22,w-2,21);
   }
   line(c,datum,21,datum,44,'#dae9ec',1.3);line(c,right,21,right,44,'#dae9ec',1.3);
  }
  metalPoly(c,[[39,72],[39,58],[49,47],[59,42],[59,26],[64,26],[64,43],[59,52],[59,72]],26,46);
  if(s===1||s===2)block(c,datum,105,24*scale,32);
  // The moving jaw, small inside jaw, slider, LCD and thumb wheel are one translating assembly.
  metalPoly(c,[[x,73],[x+18,64],[x+31,71],[x+31,107],[x+21,129],[x+13,148],[x+7,151],[x,145]],64,87);
  metalPoly(c,[[x,72],[x,54],[x-5,43],[x-5,26],[x,26],[x,42],[x+10,47],[x+20,58],[x+20,73]],26,47);
  // Movable housing with beveled edges and locking screw.
  shadow(c,()=>rnd(c,x+6,53,91,55,7,'#394249','#1a262c'),5);
  rnd(c,x+5,51,91,55,6,gradient(c,x,51,x+94,106,[[0,'#494f53'],[.22,'#1d262c'],[.7,'#333b40'],[1,'#11191e']]),'#697b83');
  rnd(c,x+10,56,81,31,4,'#0e191d','#58696e');lcd(c,x+13,59,75,25,opening);
  // Three physical buttons and a small lock nut.
  for(const [i,n] of ['OFF','ON','ZERO'].entries()){rnd(c,x+13+i*25,91,21,10,3,i===2?'#d3a855':'#72858e','#14232b');label(c,n,x+23.5+i*25,96,i===2?'#362e1c':'#f4fafb',5.9,'center',true)}
  rect(c,x+43,47,10,5,'#bbcad0','#556975');rnd(c,x+41,42,14,7,2,steel(c,42,7),'#677d85');
  shadow(c,()=>circle(c,x+82,109,9,steel(c,100,18),'#34464e'),3);
  for(let i=0;i<10;i++){const a=i*Math.PI/5;line(c,x+82+Math.cos(a)*5,109+Math.sin(a)*5,x+82+Math.cos(a)*8,109+Math.sin(a)*8,'#465a63',.65)}
  circle(c,x+82,109,3,'#748b96','#d4e0e3');
  // Contact and measuring annotations outside the geometry; the jaws never pass through the sample.
  if(s===0){
   label(c,'Nulcontrole',200,13,C.ink,12,'center',true);
   if(p>.96){line(c,datum,111,datum,145,C.green,1.4);label(c,'Meetvlakken gesloten · 0,00 mm',215,171,C.green,11,'center',true)}
   else{arrow(c,x+12,160,datum+2,160,C.cyan);label(c,'Sluit de buitenbekken rustig',214,171,C.ink,11)}
  }else if(s===1){
   label(c,'Buitenmaat meten',200,13,C.ink,12,'center',true);
   if(p>.96){line(c,datum,105,datum,137,C.green,1.1);line(c,x,105,x,137,C.green,1.1);dimension(c,datum,x,159,'24,00 mm')}
   else{arrow(c,x,158,datum+24*scale,158,C.cyan);label(c,'Bek beweegt naar werkstuk',244,173,C.ink,10)}
  }else if(s===2){
   // Zoomed readable LCD, separate from the real moving display.
   label(c,'Meetwaarde aflezen',200,13,C.ink,12,'center',true);
   dimension(c,datum,x,159,'24,00 mm');
   c.save();c.globalAlpha=.45+.55*ease(p);rnd(c,253,119,135,51,6,'#202c32','#a0b7bc');lcd(c,259,125,123,30,24);label(c,'digitale aflezing',320,163,C.green,9);c.restore();
   line(c,x+78,83,275,119,C.cyan,.8,[3,3])
  }else{
   const right=datum+32*scale;
   label(c,'Binnenmaat meten',277,14,C.ink,12,'center',true);
   label(c,'Opening in werkstuk',220,36,C.muted,9.5,'left');arrow(c,215,36,right+15,34,C.cyan);
   if(p>.96){
    line(c,datum,27,datum,41,C.green,1.8);line(c,right,27,right,41,C.green,1.8);
    line(c,datum,11,right,11,C.cyan,1);
    arrow(c,(datum+right)/2,11,datum,11,C.cyan);arrow(c,(datum+right)/2,11,right,11,C.cyan);
    label(c,'32,00 mm',(datum+right)/2,5,C.cyan,8,'center',true);
    rnd(c,253,119,135,51,6,'#202c32','#a0b7bc');lcd(c,259,125,123,30,32);
    label(c,'digitale aflezing',320,163,C.green,9);
   }else{arrow(c,x+2,49,right-1,49,C.cyan);label(c,'Open de kleine bekken in de opening',222,171,C.ink,10.5)}
   if(p>.96)label(c,'Buitenste meetvlakken raken de binnenwanden',190,181,C.green,10.5,'center',true);
  }
 }
 // Recesses have bevelled walls and a dark floor. Pozidriv's four extra marks are visible.
 function recess(c,x,y,r,pz){
  shadow(c,()=>circle(c,x,y,r+2,'#30444d'),5);
  circle(c,x,y,r,radial(c,x,y,r,[[0,'#f4f6f5'],[.34,'#c8d2d6'],[.64,'#82949d'],[.82,'#dce3e4'],[1,'#607782']]),'#dce5e6');
  circle(c,x,y,r-3,radial(c,x,y,r,[[0,'#dde4e7'],[.55,'#acbac0'],[.95,'#bdc9ce'],[1,'#788c94']]),'#a6b6bf');
  const a=r*.63,b=r*.13,pts=[[-b,-a],[b,-a],[b,-b],[a,-b],[a,b],[b,b],[b,a],[-b,a],[-b,b],[-a,b],[-a,-b],[-b,-b]].map(([u,v])=>[x+u,y+v]);
  if(pz){for(let i=0;i<4;i++){const th=Math.PI/4+i*Math.PI/2;const x1=x+Math.cos(th)*r*.52,y1=y+Math.sin(th)*r*.52,x2=x+Math.cos(th)*r*.82,y2=y+Math.sin(th)*r*.82;line(c,x1+1,y1+1,x2+1,y2+1,'#e3eaeb',2.7);line(c,x1,y1,x2,y2,'#4a626c',2)}}
  poly(c,pts,gradient(c,0,y-a,0,y+a,[[0,'#141c22'],[.45,'#334853'],[.72,'#536874'],[1,'#202e36']]),'#8297a0');
  // Slight bright lip around the upper recess.
  line(c,x-a,y-b,x-b,y-b,'#f0f3f4',.8);line(c,x-b,y-a,x+b,y-a,'#e0e8e9',.8)
 }
 function bit(c,x,y,pz){
  // End-on representation of matching driver tip, not a second screw head.
  const g=radial(c,x,y,19,[[0,'#eff3f3'],[.4,'#a9b9c0'],[1,'#657c87']]);
  if(pz)for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;line(c,x,y,x+Math.cos(a)*18,y+Math.sin(a)*18,'#8b9fa9',3)}
  const a=19,b=3.4;poly(c,[[-b,-a],[b,-a],[b,-b],[a,-b],[a,b],[b,b],[b,a],[-b,a],[-b,b],[-a,b],[-a,-b],[-b,-b]].map(([u,v])=>[x+u,y+v]),g,'#cbd7dd')
 }
 function screws(c,s,p){
  if(s===0){
   recess(c,105,88,48,false);recess(c,295,88,48,true);label(c,'PH · Phillips',105,151,C.ink,13,'center',true);label(c,'PZ · Pozidriv',295,151,C.ink,13,'center',true);
   if(p>.2){arrow(c,362,26,326,58,C.gold);label(c,'Vier extra markeringen',298,15,C.gold,10.5)}
  }else{
   for(const [i,x] of [101,299].entries()){
    recess(c,x,109,38,!!i);const y=s===1?31+17*ease(p):32+77*ease(p);
    c.save();c.globalAlpha=s===2&&p>.9?.88:1;bit(c,x,y,!!i);c.restore();
    if(s===1)arrow(c,x,52,x,66,C.green);if(s===2&&p>.9)circle(c,x,109,42,'#00000000',C.green);
    label(c,i?'PZ2 → PZ2':'PH2 → PH2',x,165,C.green,12,'center',true)
   }
   label(c,s===1?'Herken de punt en schroefkop':'Passende punt sluit aan op het profiel',200,14,C.ink,11.5,'center',true)
  }
 }
 function cylinder(c,x,y,w,h,type){
  if(w<=0)return;const copper=type==='copper',base=copper?'#a95f35':'#16578e';
  const g=gradient(c,0,y-h/2,0,y+h/2,copper?[[0,'#7c3e21'],[.2,'#cb8d50'],[.38,'#f6c995'],[.64,'#ba6e3d'],[1,'#754423']]:[[0,'#123b63'],[.22,'#318cd5'],[.4,'#66b4eb'],[.65,'#2677be'],[1,'#124575']]);
  rect(c,x,y-h/2,w,h,g);ellipse(c,x+w,y,Math.min(4,h*.3),h/2,base,copper?'#dba470':'#6aa8d8');
  line(c,x+1,y-h*.28,x+w-1,y-h*.28,copper?'#ffd4aa':'#72bdf0',.7)
 }
 function stripJaw(c,x,y,side,close){
  // Simplified close-up of the two opposed stripping blades, not a particular tool model.
  const h=12+26*(1-close),q=y+side*h;
  const pts=side<0?[[x-23,q-32],[x+25,q-32],[x+14,q-12],[x+5,q],[x-5,q],[x-15,q-12]]:[[x-23,q+32],[x+25,q+32],[x+14,q+12],[x+5,q],[x-5,q],[x-15,q+12]];
  metalPoly(c,pts,Math.min(...pts.map(p=>p[1])),32)
 }
 function strip(c,s,p){
  if(s===0){
   shadow(c,()=>cylinder(c,36,99,290,27,'blue'),4);ellipse(c,326,99,5,13,'#286aa6','#7fb7e7');ellipse(c,326,99,3,6,'#c78c54','#f4be84');
   line(c,245,65,245,128,C.gold,1,[3,3]);label(c,'Stripgrens',245,54,C.gold,11);label(c,'Losse oefenader',200,17,C.ink,12,'center',true);
   arrow(c,105,140,105,111);label(c,'Isolatie',105,151,C.ink,10)
  }else if(s===1){
   const close=ease(p*2),travel=86*ease((p-.36)/.64),start=238+travel;
   shadow(c,()=>{cylinder(c,33,96,272,10,'copper');cylinder(c,33,96,205,27,'blue');cylinder(c,start,96,67,27,'blue')},3);
   // Blades stop at the insulation boundary. They travel only with the sleeve.
   if(p<.94){stripJaw(c,start,96,-1,close);stripJaw(c,start,96,1,close)}
   arrow(c,251,43,352,43,C.gold);label(c,'Isolatiehulsje',302,30,C.gold,11);
   label(c,p>.9?'Geleider blijft intact':'Schematisch close-up van de stripbekken',200,176,C.ink,11,'center',true)
  }else{
   for(let i=0;i<2;i++){
    const y=62+i*71;shadow(c,()=>{cylinder(c,37,y,154,10,'copper');cylinder(c,37,y,92,25,'blue')},3);
    if(i===1){poly(c,[[154,y-5],[163,y-5],[159,y+1]],'#2a3841','#5d4a3e');arrow(c,181,y-26,159,y-3,C.red)}
    label(c,i?'Afgekeurd: inkeping':'Intacte geleider',220,y,i?C.red:C.green,12,'left',true)
   }
   label(c,'Vergelijk het resultaat',200,15,C.ink,12,'center',true)
  }
 }
 // Arc-length-sampled bend: the tip follows the center of the actual conduit.
 function bez(a,b,d,t){const u=1-t;return [u*u*a[0]+2*u*t*b[0]+t*t*d[0],u*u*a[1]+2*u*t*b[1]+t*t*d[1]]}
 const route=(()=>{
  let pts=[[34,142],[111,142]];
  for(let i=1;i<=40;i++)pts.push(bez([111,142],[176,142],[176,90],i/40));
  for(let i=1;i<=40;i++)pts.push(bez([176,90],[176,40],[243,40],i/40));
  pts.push([363,40]);let total=0;return pts.map((v,i)=>{if(i)total+=Math.hypot(v[0]-pts[i-1][0],v[1]-pts[i-1][1]);return {x:v[0],y:v[1],d:total}})
 })();
 const length=route.at(-1).d;
 function at(d){d=Math.max(0,Math.min(length,d));let k=route.findIndex(r=>r.d>=d);if(k<1)k=1;const a=route[k-1],b=route[k],f=(d-a.d)/(b.d-a.d);return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,a:Math.atan2(b.y-a.y,b.x-a.x)}}
 function routeStroke(c,color,width,until=length){
  c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(route[0].x,route[0].y);for(const r of route){if(r.d>until)break;c.lineTo(r.x,r.y)}const t=at(until);c.lineTo(t.x,t.y);c.stroke();c.restore()
 }
 function coil(c,x,y,a,rx=2.3,ry=9){
  c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.ellipse(0,0,rx,ry,0,0,Math.PI*2);c.strokeStyle='#4b4c42';c.lineWidth=2.4;c.stroke();c.strokeStyle='#e2d4ad';c.lineWidth=1.2;c.stroke();c.restore()
 }
 function springs(c,s,p){
  if(s===0){
   label(c,'Buigveer',101,22,C.ink,13,'center',true);label(c,'Trekveer',299,22,C.ink,13,'center',true);
   shadow(c,()=>{line(c,35,92,168,92,'#8c8260',17);for(let x=36;x<169;x+=4)coil(c,x,92,0,2,9)},4);
   shadow(c,()=>{line(c,219,92,349,92,'#164f84',5);line(c,219,90.5,349,90.5,'#7fc4ee',1.3);ellipse(c,352,92,9,4,steel(c,87,10),'#c3d2d8')},3);
   label(c,'Ondersteunt de buis',101,132,C.gold,11);label(c,'Geleidt draad of kabel',299,132,C.cyan,11)
  }else{
   // Cutaway conduit with layered rounded PVC wall and exposed inner route.
   shadow(c,()=>routeStroke(c,'#526570',34),6);routeStroke(c,'#dadfda',31);routeStroke(c,'#b5c4c6',26);routeStroke(c,'#667b83',20);routeStroke(c,'#344751',15);
   if(s===1){
    routeStroke(c,'#817658',11);for(let d=0;d<length;d+=4.4){const q=at(d);coil(c,q.x,q.y,q.a,2,7)}
    arrow(c,243,120,194,88,C.gold);label(c,'Veer ondersteunt de bocht',270,132,C.gold,10.5);label(c,'Doorsnede van de buis',200,14,C.ink,11.5,'center',true)
   }else{
    const f=length*ease(p),q=at(f);routeStroke(c,'#16689b',5.9,f);routeStroke(c,'#79c9ff',2.4,f);
    c.save();c.translate(q.x,q.y);c.rotate(q.a);ellipse(c,0,0,7,3.8,steel(c,-4,8),'#f6e2aa');c.restore();
    label(c,'Trekveer in de bestaande buisroute',200,176,C.ink,11,'center',true)
   }
  }
 }
 function pcb(c,x,y,w=182,h=58){
  shadow(c,()=>rnd(c,x,y,w,h,3,'#1c483c','#abc5a0'),4);
  rnd(c,x,y,w,h,2,gradient(c,x,y,x+w,y+h,[[0,'#49825c'],[.35,'#2d6b49'],[1,'#21543e']]),'#98b79a');
  // Circuit traces, plated through-holes, surface-mount components and contacts.
  for(let i=0;i<15;i++){const a=x+8+i*(w-18)/15,b=y+4+(i%4)*3;line(c,a,b,a+8,b,'#98a65d',.5);line(c,a+8,b,a+8,y+h-12,'#91a96c',.45);circle(c,a,b,1.1,'#b6b66c')}
  for(let i=0;i<5;i++){const a=x+9+i*(w-18)/5,ww=(w-18)/5-5,hh=h-22;
   rnd(c,a,y+7,ww,hh,1.7,gradient(c,0,y+7,0,y+7+hh,[[0,'#343c40'],[.1,'#111a20'],[.8,'#171c1e'],[1,'#303a3e']]),'#6d7f79');
   label(c,'IC',a+ww/2,y+7+hh/2,'#a3aba9',5)
  }
  for(let i=0;i<32;i++){const a=x+5+i*(w-10)/32;if(i===18||i===19)continue;rect(c,a,y+h-10,(w-10)/32-1.3,9,gradient(c,0,y+h-10,0,y+h,[[0,'#9a7436'],[.4,'#e8c879'],[1,'#ad873d']]))}
  rect(c,x+w*.58,y+h-7,8,7,'#263941');
 }
 function finger(c,x,y,w,h,flip=false){
  shadow(c,()=>rnd(c,x,y,w,h,h*.44,gradient(c,0,y,0,y+h,[[0,'#e6bda1'],[.4,'#c58e72'],[1,'#996448']]),'#dbaf93'),3);
  rnd(c,x+(flip?2:w-13),y+4,11,h-9,3,'#dec0ad','#b98675')
 }
 function esd(c,s,p){
  if(s===0){
   pcb(c,109,91,182,57);if(p>.25){c.save();c.shadowColor='#ffe18d';c.shadowBlur=10;line(c,205,32,188,57,C.gold,2);line(c,188,57,211,56,C.gold,2);line(c,211,56,192,83,C.gold,2);c.restore();label(c,'Statische ontlading',278,29,C.gold,11)}
   label(c,'Gevoelige elektronische componenten',200,165,C.ink,11)
  }else if(s===1){
   shadow(c,()=>rnd(c,29,28,345,139,9,'#142d37','#92aaae'),5);rnd(c,32,31,339,133,7,gradient(c,32,32,371,165,[[0,'#497078'],[.45,'#315760'],[1,'#254751']]),'#75a5a9');
   c.save();c.globalAlpha=.1;for(let i=0;i<90;i++)line(c,35+i*3.7,35,35+i*3.7,160,'#abcad0',.4);c.restore();
   pcb(c,103,63,182,57);circle(c,51,141,8,steel(c,133,16),'#e0e7e8');circle(c,51,141,3,'#47555a');
   // Coiled wrist strap cord connects to the depicted common point; no mains procedure.
   const band=radial(c,332,58,14,[[0,'#4e6d7b'],[.7,'#283f4d'],[1,'#20343d']]);
   ellipse(c,331,58,16,12,band,'#8aa5b2');ellipse(c,331,58,9,6,'#335962','#91adb6');
   c.save();c.strokeStyle='#141e25';c.lineWidth=2.9;c.beginPath();c.moveTo(331,70);c.bezierCurveTo(373,151,284,149,51,141);c.stroke();c.restore();
   label(c,'ESD-polsband',316,20,C.ink,10);label(c,'ESD-mat',298,153,C.ink,10);label(c,'Aansluitpunt',76,178,C.cyan,10)
  }else{
   pcb(c,105,66,190,65);const dx=20*(1-ease(p));finger(c,66-dx,82,39,26);finger(c,295+dx,82,39,26,true);
   arrow(c,75,39,105,82,C.green);arrow(c,325,39,295,82,C.green);
   label(c,'Vasthouden bij de zijkanten',200,21,C.green,12,'center',true);label(c,'Contactstrook niet aanraken',200,159,C.gold,11)
  }
 }
 function tester(c,y,name,s,p,remote){
  shadow(c,()=>rnd(c,32,y,336,58,8,'#20262b','#8b9ba0'),4);
  rnd(c,32,y,336,58,8,gradient(c,0,y,0,y+58,[[0,'#494f56'],[.17,'#30383e'],[.7,'#242a2f'],[1,'#151c20']]),'#6d8089');
  rnd(c,40,y+8,320,40,4,'#111a1e','#515f65');
  label(c,name,48,y+13,'#d8dedf',8,'left',true);
  const current=Math.min(7,Math.floor(p*8));
  for(let i=0;i<8;i++){
   const x=105+i*32,bad=s===2&&remote&&i===3,lit=s>0&&i<=current&&!bad,now=s>0&&i===current&&!bad;
   label(c,String(i+1),x,y+16,'#d5e0e3',9);
   circle(c,x,y+33,7,'#263739','#536568');
   if(lit){c.save();if(now){c.shadowColor='#b6ff9c';c.shadowBlur=9}circle(c,x,y+33,5,radial(c,x,y+33,5,[[0,'#e2ffd4'],[.5,'#83ec65'],[1,'#307c2e']]),'#a9d8a1');c.restore()}
   else circle(c,x,y+33,5,radial(c,x,y+33,5,[[0,'#495f56'],[1,'#1d322d']]),'#3d5751');
   if(bad&&p>.36){circle(c,x,y+33,9,'#00000000',C.red)}
  }
 }
 function wiremap(c,s,p){
  tester(c,19,'MAIN',s,p,false);tester(c,96,'REMOTE',s,p,true);
  label(c,s===0?'Losse oefenkabel · nog niet getest':s===1?'Pin 1 t/m 8 worden gedetecteerd':'Pin 4 ontbreekt · plaats van de fout onbekend',200,175,s===2?C.red:C.ink,11,'center',true)
 }
 // Additional lessons: practical, illustrative models, with real tool photos below the canvas.
 function tape(c,s,p){
  const origin=35,y=78,cm=s===0?8:s===1?10+50*ease(p):60,end=origin+cm*4.5;
  if(s>0){shadow(c,()=>rect(c,origin,98,270,39,'#9b7955'),4);rect(c,origin,98,270,39,gradient(c,0,98,0,137,[[0,'#c7ab7b'],[.5,'#96734c'],[1,'#bd9868']]),'#d5b79b');for(let i=0;i<8;i++)line(c,origin+2,101+i*4,origin+268,102+i*4,'#826647',.5)}
  shadow(c,()=>rect(c,origin,y,end-origin,22,'#ecc947'),3);
  rect(c,origin,y,end-origin,22,gradient(c,0,y,0,y+22,[[0,'#ffe898'],[.5,'#e7c24c'],[1,'#c6a337']]),'#fff1a8');
  for(let n=0;n<=Math.floor(cm);n++){const x=origin+n*4.5;line(c,x,y,x,y+(n%10===0?12:n%5===0?8:4),'#414333',n%5===0?1:.6);if(n%10===0)label(c,String(n),x,y+16,'#333b37',8)}
  metalPoly(c,[[origin-4,y],[origin+7,y],[origin+7,y+6],[origin,y+6],[origin,y+25],[origin-4,y+25]],y,25);
  shadow(c,()=>rnd(c,end,60,55,72,12,'#232a2f','#9daab0'),5);rnd(c,end+4,65,47,63,9,'#d3a82b','#ffe3a1');rnd(c,end+11,77,32,31,9,'#343b40','#686e71');rnd(c,end+17,62,20,7,3,'#222b31');
  if(s===0){arrow(c,94,37,origin+1,y,C.cyan);label(c,'Eindhaak bij het nulpunt',133,28,C.ink,11);label(c,'Meetband in behuizing',240,150,C.muted,11)}
  else if(s===1){label(c,'Meetband recht langs de rand',200,25,C.ink,12,'center',true);if(p>.96)dimension(c,origin,305,150,'60 cm')}
  else{label(c,'Aflezen bij het uiteinde',200,25,C.ink,12,'center',true);dimension(c,origin,305,151,'60 cm');line(c,305,66,305,139,C.green,1.3)}
 }
 function level(c,s,p){
  const angle=s===0?-4:s===1?-9:s===2?-9*(1-ease(p)):0;
  const a=angle*Math.PI/180;
  c.save();c.translate(200,100);c.rotate(a);
  shadow(c,()=>rect(c,-168,26,336,26,'#957650'),4);rect(c,-168,26,336,26,gradient(c,0,26,0,52,[[0,'#d2ba92'],[.5,'#9d805b'],[1,'#816c53']]),'#d7b897');
  shadow(c,()=>rnd(c,-144,-19,288,44,4,'#252e32'),4);rnd(c,-144,-20,288,44,4,gradient(c,0,-20,0,24,[[0,'#f4df63'],[.5,'#dcb331'],[1,'#a67e21']]),'#fae695');
  rect(c,-144,-18,8,40,'#303a3e');rect(c,136,-18,8,40,'#303a3e');
  rnd(c,-65,-14,130,32,13,'#273b3d','#697c68');rnd(c,-58,-9,116,22,11,gradient(c,0,-9,0,13,[[0,'#d8ea70'],[.5,'#adc940'],[1,'#7f9d38']]),'#eef5bc');
  const bubble=-angle*3.2;ellipse(c,bubble,2,12,8,'#ecf6c2','#f8fad9');
  for(const x of [-15,15])line(c,x,-8,x,12,'#3f5530',1.8);
  c.restore();
  label(c,s===0?'Waterpas op het oefenoppervlak':s===1?'Luchtbel beweegt naar de hoge zijde':'Oppervlak horizontaal',200,19,s===2&&p>.96?C.green:C.ink,12,'center',true);
  if(s!==0){if(s===2&&p>.96)label(c,'Luchtbel tussen de twee referentiestrepen',200,169,C.green,11,'center',true);else label(c,'Niet in het midden',200,169,C.gold,11)}
 }
 function squareTool(c,x,y,k=1){
  c.save();c.translate(x,y);c.scale(k,k);
  shadow(c,()=>rect(c,0,0,25,117,'#628395'),3);rect(c,0,0,25,117,gradient(c,0,0,25,117,[[0,'#5e839d'],[.5,'#335b72'],[1,'#243b4c']]),'#94b4c7');
  rect(c,25,0,111,17,steel(c,0,17),'#d7e2e8');for(let i=0;i<=10;i++)line(c,27+i*10,1,27+i*10,i%5===0?9:5,'#344e5c',.6);
  c.restore()
 }
 function square(c,s,p){
  if(s<2){
   const x=s===0?44:44-25*(1-ease(p)),y=35;
   rect(c,69,52,181,94,gradient(c,0,52,0,146,[[0,'#c4a277'],[.6,'#a58861'],[1,'#8a6e4a']]),'#dcc7a5');
   squareTool(c,x,y,1);
   if(s===1&&p>.95){line(c,69,y+17,69,146,C.green,1.4);label(c,'Aanslag en meetrand aansluiten',214,164,C.green,10.5)}
   else{label(c,s===0?'Vaste referentiehoek: 90°':'Aanslag tegen referentierand',230,17,C.ink,12)}
  }else{
   for(let i=0;i<2;i++){const x=26+187*i;poly(c,[[x+22,47],[x+156,47],[x+156,145],[x+22+(i?18:0),145]],'#a58b6a','#d5c3a5');squareTool(c,x,32,.88);if(i){arrow(c,x+74,130,x+35,130,C.red);label(c,'Zichtbare spleet',x+88,162,C.red,11)}else label(c,'Haakse aansluiting',x+88,162,C.green,11)}
  }
 }
 function profileShape(c,x,y,r,torx,fill,stroke){
  const pts=torx?Array.from({length:96},(_,i)=>{const a=i*Math.PI/48,rr=r*(.83+.17*Math.cos(6*a));return [x+rr*Math.cos(a),y+rr*Math.sin(a)]}):Array.from({length:6},(_,i)=>[x+r*Math.cos(i*Math.PI/3),y+r*Math.sin(i*Math.PI/3)]);
  poly(c,pts,fill,stroke)
 }
 function profiles(c,s,p){
  for(const [i,x] of [105,295].entries()){
   const y=s===0?88:106,r=s===0?43:36;shadow(c,()=>circle(c,x,y,r,'#899fa9'),4);circle(c,x,y,r,radial(c,x,y,r,[[0,'#dbe5e7'],[.5,'#a0b4be'],[1,'#6a8795']]),'#e4edef');
   profileShape(c,x,y,r*.58,!!i,'#1b2b35','#607c8b');
   if(s>0){const d=s===1?34+14*ease(p):34+(y-34)*ease(p);profileShape(c,x,d,r*.55,!!i,steel(c,d-15,30),'#dce7eb');if(s===1)arrow(c,x,53,x,64,C.cyan);if(s===2&&p>.95)circle(c,x,y,r+3,'#00000000',C.green)}
   label(c,i?'Torx · zes lobben':'Inbus · zeskant',x,159,s===2&&p>.95?C.green:C.ink,12,'center',true)
  }
  label(c,s===0?'Verschillende schroefprofielen':s===1?'Kies het overeenkomstige profiel':'Passende vorm en juiste maat',200,15,C.ink,11.5,'center',true)
 }
 function hole(c,x,y,w,h,burr){
  const a=x+w*.39,b=x+w*.61;
  for(const [left,width] of [[x,a-x],[b,x+w-b]]){rect(c,left,y,width,h,steel(c,y,h),'#dae3e7');brushed(c,left+1,y+1,width-2,h-2)}
  if(burr>0){poly(c,[[a-10,y],[a,y-burr],[a+3,y],[a,y+4]],'#b8c5cb','#e3edf0');poly(c,[[b+10,y],[b,y-burr*.75],[b-3,y],[b,y+4]],'#b8c5cb','#e3edf0')}
  return [a,b]
 }
 function deburr(c,s,p){
  if(s<2){
   const [a,b]=hole(c,43,98,314,35,s===0?14:14*(1-ease(p)));
   if(s===0){arrow(c,270,47,b,85,C.gold);label(c,'Opstaande braam',281,35,C.gold,11);label(c,'Doorsnede van het boorgat',200,160,C.ink,11)}
   else{const x=(a+b)/2,y=38+23*ease(p);shadow(c,()=>rect(c,x-7,17,14,y-17,'#798f9c'),3);rect(c,x-7,17,14,y-17,steel(c,17,y-17),'#c4d2da');poly(c,[[x-39,y],[x+39,y],[x+4,y+38],[x-4,y+38]],steel(c,y,38),'#e3eaed');label(c,'Vereenvoudigde ontbraamkop',284,27,C.ink,10);label(c,'Braam verwijderen · maat behouden',200,163,C.green,11)}
  }else{hole(c,32,96,150,30,12);hole(c,218,96,150,30,0);label(c,'Vóór',107,43,C.gold,13,'center',true);label(c,'Na',293,43,C.green,13,'center',true);label(c,'Scherpe rand',107,150,C.red,11);label(c,'Afgewerkte rand',293,150,C.green,11)}
 }
 function screwTop(c,x,y,length){
  shadow(c,()=>rect(c,x-3,y,6,length,'#607684'),2);rect(c,x-3,y,6,length,steel(c,y,length),'#8299a5');for(let j=2;j<length;j+=4)line(c,x-4,y+j,x+4,y+j+2,'#b3c4d1',.8);circle(c,x,y,7,steel(c,y-7,14),'#d5e0e5');line(c,x-4,y,x+4,y,'#2b424d',1.5);line(c,x,y-4,x,y+4,'#2b424d',1.5)
 }
 function screwsMat(c,s,p){
  const positions=[[61,55],[150,55],[61,117],[150,117]],dst=positions.map(([x,y])=>[x+187,y]);
  rnd(c,27,29,158,130,6,'#687d88','#b8c6ce');rnd(c,214,29,158,130,5,'#263f4b','#9db8c6');
  for(const [i,[x,y]] of positions.entries()){
   circle(c,x,y,8,'#293943','#98a9b5');label(c,'ABCD'[i],x+18,y,C.ink,10);
   const [a,b]=dst[i];line(c,a-20,b+18,a+20,b+18,'#8eacbb',.8);label(c,'ABCD'[i],a+17,b-14,C.ink,10);
   if(s===0)screwTop(c,x,y,i%2?25:14);
   else{const f=s===1?ease(clamp(p*2-i*.25)):1;screwTop(c,x+(a-x)*f,y+(b-y)*f,i%2?25:14)}
  }
  label(c,'Oorspronkelijke posities',105,17,C.ink,10.5);label(c,'Schroevenmat',293,17,C.ink,11);
  if(s===2){line(c,150,55,337,55,C.green,1.3,[3,3]);label(c,'B hoort bij B',200,175,C.green,11)}
  else label(c,s===0?'Posities A, B, C en D':'Bewaar de positie en lengte',200,175,C.ink,11)
 }
 function cableSearch(c,s,p){
  if(s===2){wiremap(c,1,p);return}
  const yy=[52,96,140];
  for(let i=0;i<3;i++){c.save();c.strokeStyle=s===1&&i===1?'#83d6f1':'#536e7e';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(84,yy[i]);c.bezierCurveTo(150,yy[i],235,96+(i-1)*15,315,yy[i]);c.stroke();c.restore();rnd(c,315,yy[i]-6,22,12,3,steel(c,yy[i]-6,12),'#afc4ce');label(c,String(i+1),351,yy[i],C.muted,11)}
  rnd(c,27,72,54,49,7,'#2a353d','#b2c5cf');label(c,'ZENDER',54,86,C.ink,9,'center',true);circle(c,54,106,5,s===1?C.green:'#516c75');if(s===1){const y=52+44*Math.min(1,ease(p)*1.7);rnd(c,341,y-8,43,17,6,'#314b60','#92b6d2');line(c,341,y,333,y,C.gold,2);if(p>.75){circle(c,326,96,13,'#00000000',C.green);label(c,'Signaal',355,120,C.green,10)}}
  label(c,s===0?'Drie mogelijke kabeluiteinden':'Probe herkent het bijbehorende uiteinde',200,174,C.ink,11,'center',true)
 }
 function drill(c,s,p){
  const x=43,y=94,r=16,end=319,tip=end+25;
  shadow(c,()=>rect(c,x,y-r,end-x,r*2,'#708692'),4);
  rect(c,x,y-r,end-x,r*2,steel(c,y-r,r*2),'#c1d0d6');
  // Helical flutes indicated by shaded curved grooves; tool remains stationary.
  for(let n=95;n<end-9;n+=38){c.save();c.beginPath();c.moveTo(n,y-r);c.bezierCurveTo(n+28,y-r,n+5,y+r,n+34,y+r);c.lineWidth=9;c.strokeStyle='#4b626e';c.stroke();c.restore()}
  if(s===0){poly(c,[[end,y-r],[end+12,y-r],[end+12,y-5],[tip,y],[end+12,y+5],[end+12,y+r],[end,y+r]],steel(c,y-r,r*2),'#d9e3e7');label(c,'Centreerpunt',300,34,C.gold,11);arrow(c,305,43,tip,y-2,C.gold)}
  if(s===1){poly(c,[[end,y-r],[tip,y],[end,y+r]],steel(c,y-r,r*2),'#d9e3e7');line(c,end+2,y,tip,y,'#d8e6e9',1);label(c,'Geslepen snijkanten',294,34,C.gold,11);arrow(c,298,44,tip-5,y-3,C.gold)}
  if(s===2){poly(c,[[end,y-r],[end+12,y-r-2],[tip,y],[end+12,y+r+2],[end,y+r]],'#879faa','#d2e0e3');poly(c,[[end+7,y-r-1],[end+13,y-r-3],[tip,y],[end+13,y+r+3],[end+7,y+r+1]],'#c0b9a2','#f2e7ca');label(c,'Hardmetalen inzet',292,34,C.gold,11);arrow(c,292,44,tip-6,y-2,C.gold)}
  label(c,['Houtboor met centreerpunt','Metaalspiraalboor','Steenboor met hardmetalen punt'][s],200,163,C.ink,12,'center',true);
  if(p>.4)circle(c,tip-8,y,27,'#00000000',C.cyan)
 }
 const drawers={schuifmaat:caliper,schroefprofiel:screws,strippen:strip,veren:springs,esd,wiremap,rolmaat:tape,waterpas:level,winkelhaak:square,profielen:profiles,ontbramen:deburr,schroeven:screwsMat,kabelzoeken:cableSearch,boortypes:drill};
 return {draw(canvas,id,step,p){if(!canvas||!drawers[id])return;const c=canvas.getContext('2d');if(!c)return;const d=canvas.width/400;c.setTransform(d,0,0,d,0,0);bg(c);drawers[id](c,step,clamp(p))}};
})();
