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
  const str=(Math.abs(value)<.005?0:value).toFixed(2),sc=Math.min(1.05,h/23),len=str.replace('.','').length*(12*sc)+4*sc;let dx=x+w-18-len,dy=y+(h-17*sc)/2;
  for(const a of str){if(a==='.'){circle(c,dx+1.6*sc,dy+17*sc,1.2*sc,'#202c25');dx+=4*sc}else{lcdDigit(c,dx,dy,sc,a);dx+=12*sc}}
  label(c,'mm',x+w-7,y+6,'#293b31',6.5,'right',true);
  line(c,x+3,y+2,x+w-3,y+2,'#dce7d4',.6)
 }
 function block(c,x,y,w,h){
  shadow(c,()=>rect(c,x,y,w,h,'#8d969b'),5);
  poly(c,[[x,y],[x+5,y-5],[x+w-5,y-5],[x+w,y]],'#d0d5d6','#dee6e6');
  rect(c,x,y,w,h,gradient(c,0,y,0,y+h,[[0,'#72858d'],[.28,'#8e9ba1'],[.75,'#4c6069'],[1,'#697d86']]),'#d5e0e1');
  brushed(c,x+1,y+1,w-2,h-2);label(c,'Werkstuk',x+w/2,y+h/2,'#e1e9ed',7.4);
 }
 // The internal and external measuring faces share one geometric datum.
 // The internal blades are offset in thickness and nest at zero.
 const caliperScale=2.05,caliperDatum=55,caliperTarget=32;
 function caliperPosition(s,p,options={}){
  const inset=s===3,manual=Number.isFinite(options.opening);
  const opening=manual?Math.max(s===1||s===2?24:0,Math.min(s===3?32:s===0?16:52,options.opening)):
   inset?32*ease((p-.34)/.58):s===0?16*(1-ease(p/.94)):s===1?52-28*ease(p):24;
  const insertion=inset?(manual?1:ease(p/.34)):1;
  return {opening,insertion,value:Math.max(0,opening)+(options.offset||0)};
 }
 function caliper(c,s,p,options={}){
  const pos=caliperPosition(s,p,options),{opening,insertion,value}=pos,inside=s===3,scale=caliperScale;
  const left=caliperDatum,right=left+caliperTarget*scale,mid=(left+right)/2;
  const offsetX=inside?(32-opening)*scale/2:0,offsetY=inside?29*(1-insertion):0;
  const d=caliperDatum,x=d+opening*scale,bt=69,railEnd=363;
  if(inside){
   // Cutaway of ONE hollow cylindrical sleeve. Only the rear half and the two
   // sectioned walls are drawn, so the two internal jaws remain visible.
   const wall=15,top=21,bottom=52,cx=mid,rx=(right-left)/2+wall;
   c.save();
   ellipse(c,cx,top,rx,7,'#8fa6b0','#d3e2e8');
   rect(c,left-wall,top,2*rx,bottom-top,gradient(c,0,top,0,bottom,[[0,'#506c7a'],[.47,'#324b59'],[1,'#78929d']]));
   ellipse(c,cx,bottom,rx,7,'#3b5562','#a3bac7');
   rect(c,left,top,right-left,bottom-top,gradient(c,left,0,right,0,[[0,'#263b49'],[.5,'#4e6775'],[1,'#283f4c']]));
   ellipse(c,cx,top,(right-left)/2,4.7,'#2d424f','#a8bec8');
   for(const a of [left-wall,right]){
    rect(c,a,top,wall,bottom-top,steel(c,top,bottom-top),'#d0dce1');
    c.save();c.beginPath();c.rect(a,top,wall,bottom-top);c.clip();for(let j=-wall;j<bottom-top+wall;j+=5)line(c,a,top+j,a+wall,top+j-wall,'#55727e',.6);c.restore();
   }
   line(c,left,top,left,bottom,'#f3f6f7',1.25);line(c,right,top,right,bottom,'#f3f6f7',1.25);
   c.restore();
   label(c,'Doorsnede van een buis',155,11,C.ink,9.5,'left',true);
   arrow(c,154,17,right+7,27,C.muted);
   // Independent, perpendicular top view: same tip positions and actual hole.
   const bx=337,by=31,r=20.5,ir=15.5;
   circle(c,bx,by,r,steel(c,by-r,r*2),'#cbdde5');
   circle(c,bx,by,ir,'#223b49','#9ab4c3');
   line(c,bx-ir,by,bx+ir,by,'#8fa9bb',.7,[2,2]);
   if(insertion>.95){
    const sw=opening/32*ir;
    line(c,bx-sw,by,bx+sw,by,C.cyan,1.1);
    circle(c,bx-sw,by,2,opening>31.95?C.green:C.cyan);
    circle(c,bx+sw,by,2,opening>31.95?C.green:C.cyan);
   }
   label(c,'Bovenaanzicht boring',bx,57,C.ink,7.3);
   label(c,'Binnenmaat meten',212,24,C.ink,11.5,'center',true);
   label(c,insertion<.95?'Bekken inbrengen':opening<31.95?'Openen tot beide wanden':'Beide meetvlakken raken',212,37,opening>31.95?C.green:C.cyan,8.5);
  }
  c.save();c.translate(offsetX,offsetY);
  // Stainless main beam, with matching distances in millimetres.
  shadow(c,()=>rnd(c,29,bt,railEnd-29,23,2,steel(c,bt,23),'#d8e1e3'),4);
  brushed(c,31,bt+1,railEnd-33,22);
  for(let n=0;n<=150;n++){const q=d+n*scale;if(q>railEnd-1)break;const tall=n%10===0?10:n%5===0?7:4;line(c,q,bt+1,q,bt+1+tall,'#344950',n%10===0?.85:.45);if(n%10===0)label(c,String(n),q,bt+16,'#30434c',6.4)}
  line(c,31,bt+21,railEnd-2,bt+21,'#5e767f',.9);
  // Integral fixed head; lower right face and upper left face are the
  // measuring edges. The blade tips taper as in real M-type calipers.
  metalPoly(c,[[29,69],[35,64],[43,64],[43,58],[d,54],[d,24],[d+3,33],[d+10,47],[d+10,64],[d,70],[d,148],[d-8,157],[d-16,150],[29,114]],24,133);
  // Polished external measuring land.
  poly(c,[[d-7,112],[d,112],[d,148],[d-7,155]],gradient(c,d-7,0,d,0,[[0,'#70858f'],[1,'#c7d7dc']]),'#c6d6dc');
  if(s===1||s===2)block(c,d,105,24*scale,32);
  // The moving upper blade mirrors the fixed blade. Both distinct working
  // tips are at their common datum at zero, thickness offset in depth.
  metalPoly(c,[[x,24],[x,54],[x+11,58],[x+11,64],[x+29,68],[x+31,101],[x+24,117],[x+15,148],[x+8,157],[x,148],[x,70],[x-10,64],[x-10,47],[x-3,33]],24,133);
  poly(c,[[x,112],[x+7,112],[x+7,155],[x,148]],gradient(c,x,0,x+7,0,[[0,'#ccd8df'],[1,'#728992']]),'#c6d6dc');
  // Real slider and display move with both jaws.
  shadow(c,()=>rnd(c,x+6,53,91,55,7,'#394249','#1a262c'),5);
  rnd(c,x+5,51,91,55,6,gradient(c,x,51,x+94,106,[[0,'#494f53'],[.22,'#1d262c'],[.7,'#333b40'],[1,'#11191e']]),'#697b83');
  rnd(c,x+10,56,81,31,4,'#0e191d','#58696e');lcd(c,x+13,59,75,25,value);
  for(const [i,n] of ['OFF','ON','ZERO'].entries()){rnd(c,x+13+i*25,91,21,10,3,i===2?'#d3a855':'#72858e','#14232b');label(c,n,x+23.5+i*25,96,i===2?'#362e1c':'#f4fafb',5.9,'center',true)}
  rect(c,x+43,47,10,5,'#bbcad0','#556975');rnd(c,x+41,42,14,7,2,steel(c,42,7),'#677d85');
  shadow(c,()=>circle(c,x+82,109,9,steel(c,100,18),'#34464e'),3);
  for(let i=0;i<10;i++){const a=i*Math.PI/5;line(c,x+82+Math.cos(a)*5,109+Math.sin(a)*5,x+82+Math.cos(a)*8,109+Math.sin(a)*8,'#465a63',.65)}
  circle(c,x+82,109,3,'#748b96','#d4e0e3');
  if(s===0){
   label(c,'Nulcontrole',200,13,C.ink,12,'center',true);
   if(opening<.005){
    line(c,d,112,d,146,C.green,1.6);
    label(c,Math.abs(value)<.005?'Meetvlakken gesloten · 0,00 mm':'Bekken gesloten · druk op ZERO',218,175,Math.abs(value)<.005?C.green:C.gold,11,'center',true);
   }else{arrow(c,x+12,161,d+2,161,C.cyan);label(c,'Sluit de buitenbekken rustig',214,175,C.ink,11)}
  }else if(s===1||s===2){
   label(c,s===1?'Buitenmaat meten':'Meetwaarde aflezen',200,13,C.ink,12,'center',true);
   if(opening<24.005){
    line(c,d,112,d,137,C.green,1.1);line(c,x,112,x,137,C.green,1.1);dimension(c,d,x,165,'24,00 mm');
   }else{arrow(c,x,160,d+24*scale,160,C.cyan);label(c,'Bek beweegt naar werkstuk',244,175,C.ink,10)}
  }
  c.restore();
  if(s===2||inside){
   rnd(c,255,124,134,48,5,'#202c32','#a0b7bc');lcd(c,261,129,122,29,value);
   label(c,'digitale aflezing',322,165,Math.abs(options.offset||0)<.005?C.green:C.gold,9);
  }
  if(inside&&insertion>.98){
   const lx=d+offsetX,rx=x+offsetX;
   if(opening<31.95){
    arrow(c,lx-1,15,left,15,C.cyan);arrow(c,rx+1,15,right,15,C.cyan);
   }else{
    line(c,left,27,left,47,C.green,1.7);line(c,right,27,right,47,C.green,1.7);
    line(c,left,15,right,15,C.cyan,1);arrow(c,mid,15,left,15,C.cyan);arrow(c,mid,15,right,15,C.cyan);
    label(c,'32,00 mm',mid,7,C.cyan,8,'center',true);
   }
   label(c,opening>31.95?'Binnenbekken raken de wanden':'Beweeg de bovenbekken uit elkaar',165,181,opening>31.95?C.green:C.ink,10.5,'center',true);
  }
  return {...pos,zeroRect:[x+63+offsetX,91+offsetY,21,10]};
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
 // V20 — interactieve technische modellen. Bewegingen en contactpunten delen
 // dezelfde geometrie; schermwaarden zijn demonstratiewaarden, geen meetapparaat.
 const val=(o,def)=>Number.isFinite(o?.value)?o.value:def;
 const pick=(o,def)=>o?.choice||def;
 const grad=(c,y,h,a,b,d)=>gradient(c,0,y,0,y+h,[[0,a],[.28,b],[1,d]]);
 function badge(c,t,ok,x=200,y=176){label(c,t,x,y,ok?C.green:C.gold,10.5,'center',true)}
 function zoom(c,x,y,k,fn){c.save();c.translate(x,y);c.scale(k,k);c.translate(-x,-y);fn();c.restore()}
 function screwHead(c,x,y,r,kind){if(kind==='PH'||kind==='PZ'){recess(c,x,y,r,kind==='PZ');return}
  shadow(c,()=>circle(c,x,y,r,'#647b87'),3);
  circle(c,x,y,r,radial(c,x,y,r,[[0,'#e9edef'],[.76,'#a5bac4'],[1,'#607e8b']]),'#e5ecee');circle(c,x,y,r-3,'#b3c2c8','#778c95');profileShape(c,x,y,r*.58,kind==='torx','#20313a','#5d7783')
 }
 function endBit(c,x,y,r,kind){if(kind==='PH'||kind==='PZ'){c.save();c.translate(x,y);c.scale(r/19,r/19);bit(c,0,0,kind==='PZ');c.restore()}else profileShape(c,x,y,r,kind==='torx',steel(c,y-r,r*2),'#e1ebee')}
 const pname=k=>({PH:'PH2',PZ:'PZ2',inbus:'Inbus',torx:'Torx'})[k];
 function driverDemo(c,s,p,o,hex=false){
  const kinds=hex?['inbus','torx']:['PH','PZ'],target=kinds[s===2?1:0],chosen=pick(o,s===0?kinds[1]:target);
  if(s===0){
   const angle=val(o,p*45)*Math.PI/180;
   kinds.forEach((k,i)=>{const x=105+190*i; c.save();c.translate(x,91);c.rotate(k===chosen?angle:0);screwHead(c,0,0,49,k);c.restore();
    if(k===chosen)circle(c,x,91,54,'#00000000',C.cyan);
    label(c,pname(k),x,155,C.ink,13,'center',true)});
   label(c,hex?'Zeskant versus zes afgeronde lobben':'Kruisprofiel en vier PZ-markeringen',200,15,C.ink,11.5,'center',true);
   return;
  }
  const f=clamp(val(o,p*100)/100),correct=chosen===target,travel=f*(correct?1:.73),y=58+40*travel;
  // Left: view along the axis. Right: enlarged cutaway of driver seating.
  screwHead(c,99,102,40,target);endBit(c,99,102,21,chosen);
  if(f>.9)circle(c,99,102,45,'#00000000',correct?C.green:C.red);
  label(c,'Bovenaanzicht passing',99,155,C.ink,9.5);label(c,pname(chosen)+' / '+pname(target),99,26,C.ink,12,'center',true);
  const x=268;
  // Recess opening in a screw head; cutaway walls and thread form.
  for(const [a,w] of [[x-53,43],[x+10,43]])metalPoly(c,[[a,112],[a+w,112],[a+w,139],[a+5,139],[a,131]],112,27);
  rect(c,x-13,139,26,23,steel(c,139,23),'#c3d0d5');for(let i=0;i<5;i++)line(c,x-15,142+i*4,x+15,144+i*4,'#7d929d',1.8);
  const tip=y+25,shaftY=y-37;
  shadow(c,()=>rnd(c,x-12,shaftY,24,44,3,steel(c,shaftY,44),'#c7d7e0'),3);
  // Narrow hardened working end fits the pocket, mismatch stops short.
  metalPoly(c,[[x-12,y],[x+12,y],[x+8,tip],[x-8,tip]],y,25);
  line(c,x,y+1,x,tip-1,'#eff5f5',1);
  if(f<.99)arrow(c,x+42,tip-21,x+42,111,C.cyan);
  if(f>.9){const col=correct?C.green:C.red;line(c,x-9,correct?114:tip,x-9,correct?124:tip+5,col,1.8);line(c,x+9,correct?114:tip,x+9,correct?124:tip+5,col,1.8)}
  label(c,'Doorsnede schroefkop',x,17,C.ink,10.5);
  badge(c,f>.9?(correct?'Passend profiel · goede aansluiting':'Onjuiste combinatie · kans op beschadiging'):'Breng de gekozen punt in de kop',f>.9&&correct);
 }
 function strip20(c,s,p,o){
  if(s===0){
   const len=val(o,6+4*p),x=349-len*8.5;
   shadow(c,()=>cylinder(c,28,95,321,25,'blue'),4);
   ellipse(c,349,95,5,12.5,'#1c5f9a','#9acde8');ellipse(c,349,95,3,5,'#bd884c','#f9d1a0');
   line(c,x,65,x,129,C.gold,1,[3,3]);dimension(c,x,349,138,len+' mm');
   label(c,'Losse, niet-aangesloten oefenader',200,20,C.ink,12,'center',true);
   label(c,'Stripgrens',x,55,C.gold,10);return;
  }
  if(s===2){
   const bad=pick(o,'fout')==='fout',f=val(o,p*100)/100,k=1+.42*f;
   zoom(c,192,96,k,()=>{cylinder(c,60,96,235,12,'copper');cylinder(c,60,96,135,30,'blue');
    if(bad){poly(c,[[232,90],[243,90],[238,99]],'#273843','#594739');arrow(c,257,61,238,93,C.red)}
   });
   label(c,bad?'Inkeping in de geleider':'Geleider onbeschadigd',200,16,C.ink,12,'center',true);
   badge(c,bad?'Afgekeurd · gebruik deze ader niet':'Visuele controle: isolatie en geleider intact',!bad);return
  }
  const f=clamp(val(o,p*100)/100),close=ease(f/.38),travel=70*ease((f-.4)/.6),start=238+travel;
  // Close-up: opposed stripping jaws move no farther in than the jacket,
  // then carry the free sleeve away from the core. Real handle/pivot view.
  cylinder(c,28,96,275,10,'copper');cylinder(c,28,96,210,25,'blue');cylinder(c,start,96,65,25,'blue');
  const g=22*(1-close),jx=start+4;
  for(const sign of [-1,1]){
   const y=96+sign*(12.5+g);metalPoly(c,[[jx-15,y],[jx+15,y],[jx+30,y+sign*20],[jx-13,y+sign*20]],Math.min(y,y+sign*20),20);line(c,jx-13,y,jx+13,y,'#edf6f7',1.4);
   if(f<.99){c.save();c.translate(jx+12,y+sign*20);c.rotate(sign*(.6-.32*close));rnd(c,-55,-6,57,12,5,grad(c,-6,12,'#233a48','#ca613b','#6c3022'),'#b98d77');c.restore()}
  }
  if(f>.4)arrow(c,238,49,330,49,C.cyan);
  label(c,f<.38?'Stripbekken sluiten om de isolatie':f<.98?'Isolatiehulsje wordt afgeschoven':'Geleider blijft intact',200,17,C.ink,11.5,'center',true);
  badge(c,f>.98?'Stripresultaat controleren':'Doorsnede · bekken stoppen bij de geleider',f>.98)
 }
 function dynRoute(c,pts,color,w){c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.lineWidth=w;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();c.restore()}
 function bendSample(a){const pts=[],t=a*Math.PI/180,r=t>0?98/t:0;
  for(let i=0;i<30;i++)pts.push({x:37+i*3.2,y:142,a:0});
  for(let i=0;i<=60;i++){let th=t*i/60;pts.push({x:133+(t>0?r*Math.sin(th):98*i/60),y:142-(t>0?r*(1-Math.cos(th)):0),a:-th})}
  const q=pts.at(-1),end={...q};for(let i=1;i<=20;i++)pts.push({x:end.x+i*2.1*Math.cos(t),y:end.y-i*2.1*Math.sin(t),a:-t});return pts}
 function springs20(c,s,p,o){
  if(s===0){
   const buig=pick(o,'buig')==='buig',z=.85+.25*val(o,p*100)/100;
   zoom(c,200,94,z,()=>{if(buig){shadow(c,()=>line(c,55,94,345,94,'#665b44',21),4);for(let x=55;x<=345;x+=4.5)coil(c,x,94,0,2.1,10)}
   else{line(c,55,94,330,94,'#175980',8);line(c,55,92,330,92,'#86d2ed',2);ellipse(c,337,94,12,5,steel(c,89,10),'#c4d5dc')}});
   label(c,buig?'Spiraalvormige buigveer':'Flexibele trekveer met geleidetip',200,18,C.ink,12,'center',true);
   badge(c,buig?'Ondersteunt de wand van een geschikte buis':'Volgt een bestaande lege buisroute',true);return;
  }
  if(s===1){
   const angle=val(o,p*90),pts=bendSample(angle);
   for(const [co,w] of [['#546771',34],['#e2e4df',31],['#b9c9c7',25],['#526975',19],['#635942',12]])dynRoute(c,pts,co,w);
   let dist=0;for(let i=1;i<pts.length;i++){dist+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);if(dist>=4.5){const q=pts[i];coil(c,q.x,q.y,q.a,2,7);dist=0}}
   label(c,'Buis met ondersteunende buigveer',200,11,C.ink,12,'center',true);
   badge(c,Math.round(angle)+'° · veer volgt de bocht',true);return;
  }
  const f=clamp(val(o,p*100)/100),q=at(length*f);for(const [co,w] of [['#536772',34],['#d8dfdf',31],['#aabdc1',25],['#344751',15]])routeStroke(c,co,w);
  routeStroke(c,'#135a85',7,length*f);routeStroke(c,'#8bd6ff',2.4,length*f);
  c.save();c.translate(q.x,q.y);c.rotate(q.a);ellipse(c,0,0,7,3.8,steel(c,-4,8),'#f6e2aa');c.restore();
  label(c,'Trekveer volgt de bestaande bochten',150,15,C.ink,11,'center',true);
  badge(c,f>.99?'Geleidetip bereikt het uiteinde':Math.round(f*100)+'% van de modelroute',f>.99)
 }
 function esd20(c,s,p,o){
  const f=clamp(val(o,p*100)/100);
  if(s===0){
   const protectedWork=pick(o,'los')==='esd';
   if(protectedWork)rnd(c,60,61,280,104,7,'#315a61','#93b3b0');
   pcb(c,109,91,182,57);
   const y=24+45*f;finger(c,181,y,38,23);if(!protectedWork&&f>.8){line(c,200,y+23,190,92,C.gold,2);line(c,190,92,210,81,C.gold,2)}
   label(c,protectedWork?'Goedgekeurde ESD-werkplek':'Onbeschermde werkplek',200,14,C.ink,12,'center',true);
   badge(c,protectedWork?'Model: ESD-bescherming van componenten':f>.8?'Risico op elektrostatische ontlading':'Breng de hand naar de losse component',protectedWork);return
  }
  if(s===1){
   rnd(c,29,25,345,139,9,'#254751','#92aaae');for(let i=0;i<80;i++)line(c,35+i*4.2,32,35+i*4.2,157,'#3b6068',.5);
   pcb(c,102,61,180,57);circle(c,50,140,8,steel(c,132,16),'#e0e7e8');circle(c,50,140,3,'#47555a');
   ellipse(c,326,50,16,12,'#314b60','#8aa5b2');ellipse(c,326,50,9,6,'#627c88','#91adb6');
   const px=110-60*f,py=124+16*f;
   c.save();c.strokeStyle='#151f26';c.lineWidth=3.1;c.beginPath();c.moveTo(326,62);c.bezierCurveTo(365,151,284,151,px,py);c.stroke();c.restore();
   circle(c,px,py,6,steel(c,py-6,12),'#d7e3e7');label(c,'ESD-polsband',322,16,C.ink,10);label(c,'Aansluitpunt',62,154,C.cyan,9);
   if(f>.98)circle(c,50,140,12,'#00000000',C.green);
   badge(c,f>.98?'Aangesloten · laat de ESD-opstelling controleren':'Verbind met het daarvoor bedoelde ESD-punt',f>.98,215,181);return
  }
  pcb(c,105,66,190,65);const correct=pick(o,'rand')==='rand';
  if(correct){finger(c,28+38*f,82,39,26);finger(c,333-38*f,82,39,26,true);if(f>.9){line(c,105,82,105,108,C.green,1.5);line(c,295,82,295,108,C.green,1.5)}}
  else{finger(c,144,150-35*f,39,26);finger(c,217,150-35*f,39,26,true);if(f>.9)line(c,144,121,256,121,C.red,2)}
  label(c,'Geheugenmodule hanteren',200,21,C.ink,12,'center',true);
  badge(c,f>.9?(correct?'Goed: vasthouden bij de zijkanten':'Niet goed: raak de contactstrook niet aan'):'Beweeg de vingers naar de module',correct&&f>.9)
 }
 function plug(c,x,y,flip=false){
  c.save();c.translate(x,y);if(flip)c.rotate(Math.PI);
  rnd(c,-17,-7,31,14,2,'#809ba4','#c0d8dd');rect(c,-13,-5,18,10,'#b1c8cc','#e2eceb');for(let i=0;i<8;i++)rect(c,6,-5+i*1.4,6,1,'#cfb26b');rect(c,-24,-5,9,10,'#263f4a');c.restore();
 }
 function realTester(c,x,y,name,pin,bad,connected){
  rnd(c,x,y,343,60,8,grad(c,y,60,'#4e5860','#343f46','#171e23'),'#8296a0');rnd(c,x+7,y+7,329,46,5,'#131d22','#5c7079');
  label(c,name,x+16,y+14,C.ink,8.5,'left',true);
  for(let i=1;i<=8;i++){const xx=x+67+(i-1)*35,live=connected&&i===pin&&i!==bad;label(c,''+i,xx,y+15,C.ink,9);
   circle(c,xx,y+35,7,'#243235','#65777e');circle(c,xx,y+35,5,live?radial(c,xx,y+35,5,[[0,'#edffd7'],[.5,'#9bfa74'],[1,'#398b37']]):'#3b5148');
   if(live)circle(c,xx,y+35,8,'#00000000',C.green);
   if(i===bad&&i===pin&&connected)circle(c,xx,y+35,8,'#00000000',C.red)
  }
 }
 function wire20(c,s,p,o){
  if(s===0){
   const f=clamp(val(o,p*100)/100),x1=127-10*f,x2=273+10*f;
   for(const [x,name] of [[33,'MAIN'],[283,'REMOTE']]){rnd(c,x,42,84,108,9,grad(c,42,108,'#4f5c64','#34434c','#1d282e'),'#91a4ad');label(c,name,x+42,54,C.ink,9.5,'center',true);for(let j=0;j<8;j++){circle(c,x+42,68+j*8,2.7,'#37534b','#5b7772')}rnd(c,x===33?x+73:x-8,89,17,18,3,'#101a21','#77939d')}
   c.save();c.strokeStyle='#5184ad';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(x1,98);c.bezierCurveTo(173,98,227,98,x2,98);c.stroke();c.restore();plug(c,x1+3,98,true);plug(c,x2-3,98);
   label(c,'Losse patchkabel op beide testdelen',200,17,C.ink,12,'center',true);badge(c,f>.95?'Aangesloten · nog niet getest':'Sluit de beide uiteinden aan',f>.95);return
  }
  const pin=Math.min(8,Math.max(1,Math.round(val(o,1+p*7)))),bad=s===2?4:0;
  realTester(c,28,19,'MAIN',pin,0,true);realTester(c,28,96,'REMOTE',pin,bad,true);
  label(c,'Pin '+pin+' — '+(bad===pin?'geen verbinding':'verbinding gedetecteerd'),200,168,bad===pin?C.red:C.green,11,'center',true);
  if(bad)label(c,pin===8?'Pin 4 onderbroken · exacte foutlocatie onbekend':'Bekijk pin 4 · exacte foutlocatie onbekend',200,183,C.muted,9.5);
 }
 function tape20(c,s,p,o){
  const origin=35,y=78,cm=val(o,s===0?12*p:60*p),k=4.25,end=origin+cm*k,target=origin+60*k;
  if(s>0){shadow(c,()=>rect(c,origin,98,target-origin,39,'#9b7955'),4);rect(c,origin,98,target-origin,39,grad(c,98,39,'#dbc19b','#b89a6d','#876a46'),'#dfc4a0');for(let i=0;i<8;i++){c.save();c.strokeStyle='#8c704a70';c.beginPath();c.moveTo(origin,101+i*4);c.bezierCurveTo(origin+60,98+i*4,origin+170,105+i*4,target,101+i*4);c.stroke();c.restore()}}
  if(cm>0){rect(c,origin,y,end-origin,22,grad(c,y,22,'#fff0a7','#e8c54d','#bda338'),'#fff1a8');for(let n=0;n<=Math.floor(cm*10);n++){const x=origin+n*k/10;if(n%10===0||cm<21)line(c,x,y,x,y+(n%100===0?12:n%10===0?9:n%5===0?6:3),'#454238',n%10===0?.8:.45);if(n%100===0&&n>0)label(c,String(n/10),x> end-5?x-5:x,y+17,'#363e35',8)}}
  metalPoly(c,[[origin-4,y],[origin+7,y],[origin+7,y+6],[origin,y+6],[origin,y+26],[origin-4,y+26]],y,26);circle(c,origin+3,y+3,1.4,'#667b83');
  shadow(c,()=>rnd(c,end,60,55,72,12,'#232a2f','#9daab0'),5);rnd(c,end+4,65,47,63,9,grad(c,65,63,'#f5d365','#dfab29','#ab7819'),'#ffe3a1');rnd(c,end+11,77,32,31,9,'#35424a','#68757d');rnd(c,end+17,62,20,7,3,'#222b31');for(let j=0;j<5;j++)line(c,end+44,86+j*5,end+48,86+j*5,'#4e4934',1.2);
  if(s===0){arrow(c,94,37,origin+1,y,C.cyan);label(c,'Eindhaak bij het nulpunt',133,28,C.ink,11);badge(c,Math.round(cm)+' cm meetband buiten de behuizing',true)}
  else{label(c,s===1?'Meetband recht langs de rand':'Aflezen bij het uiteinde',200,24,C.ink,12,'center',true);line(c,target,66,target,139,Math.abs(cm-60)<.1?C.green:C.cyan,1.2,[3,3]);dimension(c,origin,target,150,'Werkstuk 60 cm');badge(c,Math.abs(cm-60)<.1?'Eindmarkering 60 cm bereikt':'Uittrekwaarde '+Math.round(cm)+' cm',Math.abs(cm-60)<.1)}
 }
 function level20(c,s,p,o){
  const angle=val(o,s===0?-4+4*p:s===1?-8+16*p:-8+8*p),a=angle*Math.PI/180;
  c.save();c.translate(200,88);c.rotate(a);
  shadow(c,()=>rect(c,-168,26,336,27,'#957650'),5);rect(c,-168,26,336,27,grad(c,26,27,'#cfb28a','#a4825b','#775b3c'),'#d7b897');
  shadow(c,()=>rnd(c,-144,-20,288,44,4,'#252e32'),3);rnd(c,-144,-20,288,44,4,grad(c,-20,44,'#ffec82','#e3b82d','#9e7319'),'#fae695');
  rect(c,-144,-18,8,40,'#303a3e');rect(c,136,-18,8,40,'#303a3e');
  // Milled metal rails, vertical vial windows and the main horizontal vial.
  line(c,-132,-16,132,-16,'#f9ea9c',1);line(c,-132,20,132,20,'#856a21',1.6);
  for(const x of [-103,103]){rnd(c,x-13,-15,26,34,8,'#3b4441','#787e4d');rnd(c,x-7,-11,14,26,7,grad(c,-11,26,'#dbe87d','#95b33c','#749629'),'#e5edd0');line(c,x-7,1,x+7,1,'#476236',1)}
  rnd(c,-65,-14,130,32,13,'#273b3d','#697c68');rnd(c,-58,-9,116,22,11,grad(c,-9,22,'#eef5a1','#bad64e','#77992e'),'#eef5bc');
  const bubble=-angle*3.4;ellipse(c,bubble,2,12,8,'#f0f9cb','#f8fad9');for(const x of [-15,15])line(c,x,-8,x,12,'#3f5530',1.8);
  c.restore();
  const ok=Math.abs(angle)<.4;label(c,'Waterpas op het oefenoppervlak',200,14,C.ink,12,'center',true);
  badge(c,ok?'Horizontaal: luchtbel tussen de strepen':'Luchtbel beweegt naar de hoge zijde',ok,200,176);
 }
 function square20(c,s,p,o){
  if(s===0){const angle=val(o,-15+15*p);c.save();c.translate(175,93);c.rotate(angle*Math.PI/180);squareTool(c,-50,-45,.9);c.restore();
   label(c,'Vaste referentiehoek: 90°',200,18,C.ink,12,'center',true);badge(c,'De twee meetvlakken bewegen als één geheel',true);return}
  if(s===1){
   const f=clamp(val(o,100*p)/100),x=44-25*(1-f);
   rect(c,69,52,207,96,grad(c,52,96,'#dac29f','#b0926c','#886842'),'#dac6a8');
   squareTool(c,x,35,1);if(f>.98){line(c,69,52,69,146,C.green,1.6);line(c,69,52,155,52,C.green,1.6)}
   label(c,'Aanslag langs de referentierand',200,16,C.ink,12,'center',true);badge(c,f>.98?'Beide meetranden sluiten aan':'Schuif de aanslag tegen het werkstuk',f>.98);return
  }
  const a=val(o,p*6),gap=Math.tan(a*Math.PI/180)*95,shift=gap<0?-gap:0,x=69+shift;
  poly(c,[[x,52],[x+202,52],[x+202,148],[x+gap,148]],grad(c,52,96,'#c9ac83','#ad8e64','#8b704d'),'#dac6a8');squareTool(c,44,35,1);
  if(Math.abs(a)>.1){const y=gap<0?55:145;arrow(c,110,y,69+Math.abs(gap),y,C.red);line(c,69,y,69+Math.abs(gap),y,C.red,1.5)}
  else{line(c,69,52,69,148,C.green,1.5);line(c,69,52,155,52,C.green,1.5)}
  label(c,'Haaksheid vergelijken',200,18,C.ink,12,'center',true);
  badge(c,Math.abs(a)<.1?'Haakse aansluiting · geen zichtbare spleet':'Zichtbare spleet · afwijking in het oefenmodel',Math.abs(a)<.1)
 }
 function deburr20(c,s,p,o){
  const f=clamp(val(o,p*100)/100);
  if(s===0||s===2){const burr=s===0||pick(o,'na')==='voor';zoom(c,200,105,1+.42*f,()=>{hole(c,77,101,246,35,burr?14:0);if(burr){arrow(c,255,67,228,88,C.gold)}});
   label(c,burr?'Opstaande braam rond boorgat':'Afgewerkte rand rond boorgat',200,17,C.ink,12,'center',true);badge(c,burr?'Scherpe rand: visueel controleren':'Rand afgewerkt · diameter blijft gelijk',!burr);return}
  // Tool is a manual hooked swivel-blade deburrer: the model shows its
  // cutting edge at the rim in cross section, not a fictional drill bit.
  const contact=ease(f/.38),done=ease((f-.38)/.62),[a,b]=hole(c,46,103,308,34,14*(1-done)),
   theta=-.53+.15*Math.sin(done*Math.PI*2),tipX=-5*Math.cos(theta)-36*Math.sin(theta),tipY=-5*Math.sin(theta)+36*Math.cos(theta),x=b-tipX+28*(1-contact),y=103-14*(1-done)-tipY-8*(1-contact);
  c.save();c.translate(x,y);c.rotate(theta);
  shadow(c,()=>rnd(c,-12,-50,24,49,11,'#3d5969','#92b4bd'),4);rnd(c,-11,-49,22,48,9,grad(c,-49,48,'#5f86a0','#37637f','#234053'),'#89afc3');rect(c,-5,-1,10,19,steel(c,-1,19),'#b2c7d1');
  metalPoly(c,[[-3,17],[3,17],[3,30],[-5,36],[-11,30],[-5,27]],17,19);c.restore();
  if(f>.38&&f<.98)arrow(c,b+35,81,b+6,91,C.cyan);
  label(c,'Handontbramer',80,13,C.ink,11,'center',true);label(c,'Draaibaar haakmes',80,27,C.muted,9.5);badge(c,done>.98?'Afgewerkte rand · gatmaat behouden':'Model: snijrand volgt de scherpe rand',done>.98)
 }
 function screwsMat20(c,s,p,o){
  const positions=[[61,55],[150,55],[61,117],[150,117]],dst=positions.map(([x,y])=>[x+187,y]),sel=Number(pick(o,'0')),f=clamp(val(o,p*100)/100);
  rnd(c,27,29,158,130,7,grad(c,29,130,'#8499a5','#5f7783','#3c535f'),'#b9c9d0');rnd(c,214,29,158,130,6,'#253d49','#9db8c6');
  for(let i=0;i<4;i++){const [x,y]=positions[i],[a,b]=dst[i],len=i%2?25:14;
   circle(c,x,y,8,'#293943','#98a9b5');label(c,'ABCD'[i],x+18,y,C.ink,10);line(c,a-20,b+18,a+20,b+18,'#8eacbb',.8);label(c,'ABCD'[i],a+17,b-14,C.ink,10);
   let t=s===0?0:s===2?1:o?.placements?.[i]??clamp(p*4-i);
   if(i===sel){circle(c,x,y,12,'#00000000',C.cyan);if(s>0)circle(c,a,b,12,'#00000000',C.cyan)}
   screwTop(c,x+(a-x)*t,y+(b-y)*t,len);
  }
  label(c,'Oorspronkelijke posities',105,17,C.ink,10.5);label(c,'Schroevenmat',293,17,C.ink,11);
  if(s===0||s===2){const [x,y]=s===0?positions[sel]:dst[sel],len=sel%2?25:14;const k=1+f*.42;zoom(c,x,y,k,()=>screwTop(c,x,y,len));if(s===2){line(c,positions[sel][0],positions[sel][1],x,y,C.green,.8,[3,3])}badge(c,'ABCD'[sel]+' · '+(sel%2?'langere':'kortere')+' schroef',true)}
  else {const all=(o?.placements||Array.from({length:4},(_,i)=>clamp(p*4-i))).every(v=>v>.98);badge(c,all?'Alle vier op overeenkomstige posities':'Verplaats '+('ABCD'[sel])+' naar de bijbehorende positie',all)}
 }
 function cables20(c,s,p,o){
  if(s===2){wire20(c,1,p,o);return}
  const f=clamp(val(o,p*100)/100),choice=Number(pick(o,'2')),yy=[52,96,140],x=s===0?84+10*(1-f):84;
  for(let i=0;i<3;i++){
   c.save();c.strokeStyle=s===1&&i===1&&f>.8&&choice===2?'#8cd9f1':'#547383';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(i===1?x:84,yy[i]);c.bezierCurveTo(143,yy[i],241,96+(i-1)*15,315,yy[i]);c.stroke();c.restore();plug(c,320,yy[i]);label(c,String(i+1),343,yy[i]-10,C.ink,9)
  }
  rnd(c,27,72,54,49,7,grad(c,72,49,'#465760','#2f3e49','#1d282e'),'#b2c5cf');label(c,'ZENDER',54,86,C.ink,9,'center',true);circle(c,54,106,5,s===1||f>.95?C.green:'#516c75');
  if(s===1){const y=yy[choice-1],px=360-11*f,signal=choice===2&&f>.65;
   rnd(c,px-4,y-8,43,17,6,'#314b60','#92b6d2');line(c,px-4,y,px-17,y,C.gold,2.4);circle(c,px+26,y,3,signal?C.green:'#6b7d83');
   if(signal){circle(c,320,y,13,'#00000000',C.green);for(let i=0;i<3;i++)rect(c,353+i*7,y+15-i*2,4,6+i*2,C.green)}
   badge(c,signal?'Signaal bij kabel 2':f>.65?'Geen bijbehorend signaal':'Probe naar gekozen uiteinde bewegen',signal)
  }else badge(c,f>.95?'Zender aangesloten op losse kabel':'Verbind de zender met de losse oefenkabel',f>.95)
  label(c,s===0?'Kabelroute identificeren':'Kies een kabeluiteinde en nader met de probe',200,16,C.ink,11.5,'center',true)
 }
 // V21 -- orthographic 3-D tool geometry. The two flutes are recessed
 // surfaces in the mesh, not stripes painted on a cylinder. Each lip
 // and the relief face are part of the end of the same model.
 const drillMeshes=new Map(),DR=15.5,DL=222,TAU=Math.PI*2;
 const dmod=(x,m)=>((x%m)+m)%m;
 function fluteProfile(q){
  const u=dmod(q,Math.PI);
  // Sharp land edge, steep rake flank, rounded groove and gradual return
  // to the next full-diameter land. Opposed flutes repeat every 180°.
  if(u<.23)return 1-.49*ease(u/.23);
  if(u<1.04)return .51-.10*Math.sin((u-.23)/.81*Math.PI);
  if(u<1.96)return .51+.49*ease((u-1.04)/.92);
  return 1;
 }
 function grooveRelief(q){const u=dmod(q,Math.PI);return u>1.96?(Math.PI-u)/(Math.PI-1.96):0}
 function lipDist(q){const u=dmod(q,Math.PI);return Math.min(u,Math.PI-u)}
 function tipAxial(kind,r,q){
  const f=r/DR,g=fluteProfile(q),rel=grooveRelief(q);
  if(kind===1){
   // Approximate 118° point envelope and ground clearance faces. The
   // central web ends in a short chisel edge rather than a needle point.
   return (1-Math.max(.09,f))*DR/Math.tan(59*Math.PI/180)-2.5*rel*f-2.7*(1-g)*f;
  }
  if(kind===0){
   // Brad point, two outer spurs at the cutting lips, flat relieved faces.
   return 11*Math.max(0,1-f/.23)+5.2*Math.max(0,(f-.76)/.24)*Math.exp(-Math.pow(lipDist(q)/.22,2))-2.3*rel*f-1.4*(1-g)*f;
  }
  // Body underneath the brazed two-cutter carbide insert.
  return 1.8*(1-f)-1.9*(1-g)*f;
 }
 function drillMesh(kind,detail=true){
  const key=kind+':'+detail,DN=detail?64:48;
  if(drillMeshes.has(key))return drillMeshes.get(key);
  const pitch=[121,145,151][kind],twist=TAU/pitch,phase=-twist*(DL-44)+.18;
  // Mesh face vertices in the fixed tool reference system. The varying
  // end stations remove material in the relief-ground tip.
  const stations=[0,24,44];for(let x=48;x<DL-12;x+=detail?3.1:4.5)stations.push(x);stations.push(DL-12,DL-8,DL-4,DL);
  const faces=[],edges=[],pts=[],qr=Array.from({length:DN},(_,j)=>j*TAU/DN);
  const radial=(q,x)=>DR*(1-(1-fluteProfile(q))*ease((x-44)/17));
  function vertex(x,q,r,tip=0){const t=q+phase+twist*Math.max(0,x-44);return [x+tip,r*Math.cos(t),r*Math.sin(t)]}
  const rings=stations.map(x=>qr.map(q=>vertex(x,q,radial(q,x),tipAxial(kind,radial(q,x),q)*clamp((x-(DL-12))/12))));
  const push=(v,m='steel',zone=0,x=0)=>faces.push({v,m,zone,x});
  for(let i=0;i<rings.length-1;i++){
   for(let j=0;j<DN;j++){
    const j2=(j+1)%DN,q=(j+.5)*TAU/DN,x=(stations[i]+stations[i+1])/2;
    push([rings[i][j],rings[i][j2],rings[i+1][j2],rings[i+1][j]],x>51&&fluteProfile(q)<.89?'flute':'steel',x>DL-32?1:0,x);
   }
  }
  // Close the shank end, and construct the separate ground end surface
  // as concentric bands sharing the final flute ring exactly.
  for(let j=0;j<DN;j++)push([[0,0,0],rings[0][(j+1)%DN],rings[0][j]],'steel',0,0);
  const capRings=[.07,.15,.23,.38,.55,.72,.88,1].map(f=>qr.map(q=>{
   const r=radial(q,DL)*f;return vertex(DL,q,r,tipAxial(kind,r,q));
  }));
  const cp=[DL+tipAxial(kind,0,0),0,0];
  for(let j=0;j<DN;j++)push([cp,capRings[0][j],capRings[0][(j+1)%DN]],'web',1,DL);
  for(let i=0;i<capRings.length-1;i++)for(let j=0;j<DN;j++){
   const j2=(j+1)%DN,u=dmod((j+.5)*TAU/DN,Math.PI);
   push([capRings[i][j],capRings[i+1][j],capRings[i+1][j2],capRings[i][j2]],fluteProfile(u)<.79?'rake':(i===0&&kind===1?'web':'relief'),1,DL);
  }
  // Two principal lips exactly at the flute-to-land boundaries. For a
  // metal bit they join the central web, for wood the spur and brad.
  if(kind!==2)for(const q of [0,Math.PI]){
   const linePts=[];
   for(let r=DR*.20;r<=DR+.01;r+=DR*.08)linePts.push(vertex(DL,q,r,tipAxial(kind,r,q)+.10));
   if(linePts.at(-1)&&Math.hypot(linePts.at(-1)[1],linePts.at(-1)[2])<DR-.01)linePts.push(vertex(DL,q,DR,tipAxial(kind,DR,q)+.10));
   edges.push(linePts);
  }
  if(kind===1)edges.push([vertex(DL,0,DR*.16,tipAxial(kind,DR*.16,0)+.13),cp.map((x,i)=>i===0?x+.16:x),vertex(DL,Math.PI,DR*.16,tipAxial(kind,DR*.16,Math.PI)+.13)]);
  if(kind===2){
   // Common two-edge masonry bit with carbide plate. This is a true
   // wedge/prism at the head; flutes terminate immediately behind it.
   const theta=.18,cs=Math.cos(theta),sn=Math.sin(theta),extent=DR+1.4,w=3.0;
   const point=(u,v,x)=>[x,u*cs-v*sn,u*sn+v*cs];
   const cutx=(u,v)=>DL+2.2+5.0*(1-Math.abs(u)/extent)-(v>0?1.5:0);
   const us=[-extent,0,extent],front=us.map(u=>[-w,w].map(v=>point(u,v,cutx(u,v)))),back=us.map(u=>[-w,w].map(v=>point(u,v,DL-5.0)));
   // Use a double-sided material only for the small carbide plate so
   // both relief and side walls remain visible during a full revolution.
   for(let i=0;i<2;i++){
    push([front[i][0],front[i+1][0],front[i+1][1],front[i][1]],'carbide',1,DL);
    push([back[i][0],back[i+1][0],front[i+1][0],front[i][0]],'carbide',1,DL);
    push([back[i][1],front[i][1],front[i+1][1],back[i+1][1]],'carbide',1,DL);
   }
   for(const i of [0,2])push([back[i][0],back[i][1],front[i][1],front[i][0]],'carbide',1,DL);
   edges.push(front.map(v=>v[0]),front.map(v=>v[1]));
  }
  const mesh={faces,edges};drillMeshes.set(key,mesh);return mesh;
 }
 function drillView(c,mesh,angle,view){
  const {cx,cy,origin=0,zoom=1,yaw=0,detail=false}=view;
  const ca=Math.cos(angle),sa=Math.sin(angle),cv=Math.cos(yaw),sv=Math.sin(yaw);
  const rotate=(v)=>[v[0]-origin,v[1]*ca-v[2]*sa,v[1]*sa+v[2]*ca];
  const project=v=>[cx+zoom*(v[0]*cv-v[2]*sv),cy+zoom*v[1],v[0]*sv+v[2]*cv];
  const projected=v=>project(rotate(v));
  const near=detail?DL-32:-1,draw=[];
  const materials={steel:[176,194,203],flute:[106,130,144],relief:[198,210,214],rake:[133,156,169],web:[177,193,201],carbide:[192,190,175]};
  for(const f of mesh.faces){
   if(f.x<near)continue;
   const v=f.v.map(rotate),a=v[0],b=v[1],e=v[2],last=v.length===4?v[3]:a,ux=e[0]-a[0],uy=e[1]-a[1],uz=e[2]-a[2],vx=last[0]-b[0],vy=last[1]-b[1],vz=last[2]-b[2];
   let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
   const m=Math.hypot(nx,ny,nz);if(m<1e-8)continue;nx/=m;ny/=m;nz/=m;
   let facing=nx*sv+nz*cv;if(facing<=.005&&f.m!=='carbide')continue;
   if(facing<0){nx=-nx;ny=-ny;nz=-nz;facing=-facing}
   // Fixed world-space illumination. The normal, actual projected shape
   // and occlusion change together as the tool rotates.
   const diff=Math.max(0,nx*.08-ny*.63+nz*.77),spec=Math.pow(Math.max(0,nx*.25-ny*.31+nz*.91),12);
   const lum=.45+.58*diff+.24*spec,base=materials[f.m],rgb=base.map(t=>Math.max(0,Math.min(255,Math.round(t*lum))));
   const vv=v.map(project),z=vv.reduce((a,p)=>a+p[2],0)/vv.length;draw.push({vv,z,col:'rgb('+rgb.join(',')+')'});
  }
  draw.sort((a,b)=>a.z-b.z);
  for(const f of draw){c.beginPath();f.vv.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f.col;c.fill();c.strokeStyle=f.col;c.lineWidth=.36;c.stroke()}
  // The actual cutting edge receives a fine reflective highlight. Use
  // the exposed edge only in the side view and both in the tip views.
  for(const e of mesh.edges){
   for(let i=1;i<e.length;i++){
    const A=rotate(e[i-1]),B=rotate(e[i]);
    if(yaw<.70&&(A[2]+B[2])*.5<0)continue;
    const a=project(A),b=project(B);line(c,a[0],a[1],b[0],b[1],'#e8eef0',detail?.95:.65);
   }
  }
 }
 function drill21(c,s,p,o){
  const degrees=val(o,p*360),angle=degrees*Math.PI/180,mesh=drillMesh(s);
  // Main view and two enlarged views use one angle and one mesh. No
  // unrelated drawing of an end cap or decorative overlaid grooves.
  label(c,['Houtboor · centreerpunt en voorsnijders','Metaalboor · twee hoofdsnijkanten','Steenboor · hardmetalen inzet'][s],200,12,C.ink,11.3,'center',true);
  c.save();
  ellipse(c,189,90,160,6,'#16242e70');
  drillView(c,drillMesh(s,false),angle,{cx:27,cy:62,zoom:1.43,yaw:.25});
  c.restore();
  label(c,'Doorlopende spaangroeven',86,32,C.muted,9.3,'center',true);
  arrow(c,127,35,142,51,C.cyan);
  label(c,['Centreerpunt / voorsnijder','Geslepen snijkanten','Hardmetalen snijplaat'][s],289,32,C.muted,9.3,'center',true);
  arrow(c,320,36,344,53,C.cyan);
  line(c,17,100,383,100,'#93b7cb55',.7);
  // Inset at nearly axial view and oblique from the point. Same rotation.
  c.save();rnd(c,26,106,108,66,5,'#132b38','#6795ac');c.beginPath();c.rect(29,109,102,60);c.clip();drillView(c,mesh,angle,{cx:80,cy:139,origin:DL,zoom:1.66,yaw:Math.PI/2,detail:true});c.restore();
  c.save();rnd(c,157,106,152,66,5,'#132b38','#6795ac');c.beginPath();c.rect(160,109,146,60);c.clip();drillView(c,mesh,angle,{cx:261,cy:139,origin:DL,zoom:1.82,yaw:.73,detail:true});c.restore();
  label(c,'Vooraanzicht',80,181,C.ink,9.5,'center',true);label(c,'Vergrote boorpunt',233,181,C.ink,9.5,'center',true);
  label(c,Math.round(degrees)+'°',350,132,C.cyan,14,'center',true);label(c,'Draaihoek',350,148,C.muted,8.5);
 }
 // V22 -- extra interactieve modellen; bestaande lesmodellen blijven intact.
 const fmt=(n,d=2)=>Number(n).toFixed(d).replace('.',',');
 const frac=(o,p)=>clamp(val(o,100*p)/100);
 function wood(c,x,y,w,h){shadow(c,()=>rect(c,x,y,w,h,'#8e734d'),3);rect(c,x,y,w,h,grad(c,y,h,'#d7c09a','#b79a6c','#886842'),'#dcc7a5');for(let i=1;i<6;i++)line(c,x+3,y+i*h/6,x+w-3,y+i*h/6,'#866f4a66',.5)}
 function hexNut(c,x,y,r,rot=0){const ps=Array.from({length:6},(_,i)=>[x+r*Math.cos(i*Math.PI/3+rot),y+r*Math.sin(i*Math.PI/3+rot)]);poly(c,ps,steel(c,y-r,r*2),'#ccdae0');profileShape(c,x,y,r*.84,false,'#879ca7','#d6e0e5');circle(c,x,y,r*.35,'#253843','#b1c2cb')}
 function hammerShape(c,x,y,type,angle=0,k=1){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);
  // Handle and head are one rigid unit; the rounded handle tapers into the eye.
  metalPoly(c,[[-7,-87],[7,-87],[9,-19],[11,1],[5,7],[-7,7],[-10,-2],[-8,-24]],-87,94);
  rnd(c,-7,-75,14,81,5,grad(c,-75,81,'#7e5740','#b17d4c','#5a3d2c'),'#c8a373');
  if(type==='claw'){
   metalPoly(c,[[-44,-115],[-26,-115],[-26,-109],[-9,-109],[4,-115],[22,-111],[38,-101],[47,-85],[33,-90],[21,-99],[11,-98],[-25,-95],[-25,-90],[-44,-90]],-115,25);
   line(c,34,-91,42,-89,'#3b505a',1.8);
  }else if(type==='rubber'){
   rnd(c,-43,-110,86,30,7,grad(c,-110,30,'#57616a','#333d45','#17262e'),'#829096');
   rect(c,-43,-106,5,22,'#1c252b');rect(c,38,-106,5,22,'#1c252b');
  }else{
   metalPoly(c,[[-42,-114],[-34,-120],[34,-120],[42,-114],[42,-83],[34,-78],[-34,-78],[-42,-83]],-120,42);
   line(c,-36,-114,-36,-83,'#e4edf0',1.3);line(c,36,-114,36,-83,'#e4edf0',1.3)
  }
  c.restore();
 }
 function hammer22(c,s,p,o){
  const f=frac(o,p);
  if(s===1){
   const angle=val(o,p*360)*Math.PI/180,view=Math.cos(angle),side=Math.sin(angle),k=.92;
   // A rectangular steel head, shown in perspective as it rotates about the handle.
   const cx=200,cy=53,w=72*Math.abs(view)+24*Math.abs(side),d=14*Math.abs(side)+3;
   shadow(c,()=>rnd(c,cx-7,cy+21,14,85,5,'#8c6241','#bfa178'),3);
   rnd(c,cx-7,cy+18,14,85,5,grad(c,cy+18,85,'#be9366','#ae7848','#6b482d'),'#c9ad84');
   poly(c,[[cx-w/2,cy-20],[cx-w/2+d,cy-26],[cx+w/2+d,cy-26],[cx+w/2,cy-20]],'#dce6e9','#d0dde2');
   rect(c,cx-w/2,cy-20,w,40,steel(c,cy-20,40),'#ccd9de');
   poly(c,[[cx+w/2,cy-20],[cx+w/2+d,cy-26],[cx+w/2+d,cy+14],[cx+w/2,cy+20]],'#7d929c','#b9ccd4');
   line(c,cx-w/2+4,cy-17,cx-w/2+4,cy+17,'#e3eaec',1.4);
   label(c,'Moker · zware, dubbelzijdige slagkop',200,15,C.ink,11.5,'center',true);
   label(c,Math.round(val(o,p*360))+'°',320,100,C.cyan,13);badge(c,'Brede slagvlakken · korte steel',true);return;
  }
  if(s===0){
   // Nail enters a fixed wooden block as the flat face approaches.
   const impact=ease((f-.62)/.38),headY=77+19*impact,nailY=104+19*impact;
   wood(c,37,126,150,29);rect(c,109,nailY,3,126-nailY+9,'#a2b6c0','#d3e2e8');rect(c,102,nailY-3,17,5,steel(c,nailY-3,5),'#d0dde3');
   // Rotate hammer 90°: flat striking face at the bottom, handle right.
   const lift=32*(1-ease(f/.62)),hx=194,hy=nailY-37-lift;
   hammerShape(c,hx,hy,'claw',-Math.PI/2,.84);
   // Distinct contact close-up avoids conflating the claw with striking face.
   if(f>.9)line(c,101,nailY-4,120,nailY-4,C.green,1.3);
   label(c,'Klauwhamer · vlak slagvlak en gebogen klauw',200,15,C.ink,11.3,'center',true);
   badge(c,f>.98?'Oefenspijker verder in het hout':'Beweeg de hamer richting het oefenwerkstuk',f>.98);return;
  }
  wood(c,50,113,303,25);wood(c,263,59,23,54);
  const x=171+38*ease(f);wood(c,x,82,54,30);
  // Rubber face meets left face of model component, then both move right.
  hammerShape(c,x-31.4,163,'rubber',0,.73);
  label(c,'Rubberhamer · positioneren tegen een aanslag',200,16,C.ink,11.4,'center',true);badge(c,f>.98?'Blok tegen de aanslag':'Beweeg het oefenblok voorzichtig',f>.98)
 }
 function jawTool(c,cx,cy,kind,opening,scale=1){
  const a=opening,sg=kind==='point'?1:kind==='cut'?0:2,tip=kind==='point'?88:kind==='cut'?44:58,gap=kind==='cut'?0:3.8;
  c.save();c.translate(cx,cy);c.scale(scale,scale);
  for(const sign of [-1,1]){
   c.save();c.scale(1,sign);c.rotate(-a);
   // Each lever crosses the pivot; the upper jaw and lower handle
   // are the same rigid piece.
   metalPoly(c,[[-138,34],[-96,21],[-31,5],[-13,-11],[9,-15],[tip-13,-15],[tip,-8],[tip,-gap],[24,-gap],[11,7],[-29,19],[-96,35],[-135,47]],-15,62);
   rnd(c,-140,23,105,24,10,grad(c,23,24,'#ed774c','#b84e31','#7b3229'),'#f5a488');
   if(kind==='cut'){poly(c,[[18,-gap],[tip,-gap],[tip-4,-10],[24,-12]],'#bfced5','#e2edf0')}
   else for(let j=25;j<tip-4;j+=5)line(c,j,-gap,j+1,-gap-4,'#526a76',1);
   c.restore()
  }
  circle(c,0,0,12,steel(c,-12,24),'#465e6a');circle(c,0,0,5,'#758c98','#d0e0e5');
  c.restore();
 }
 function pliers22(c,s,p,o){
  const f=frac(o,p),kind=['comb','point','cut'][s],x=170,cy=86,tipX=s===1?258:s===2?214:228,gapAngle=(1-ease(f))*Math.PI/8+(s===0?.054:0);
  if(s!==2){const r=s===1?3.5:6.5;circle(c,tipX-8,cy,r,steel(c,cy-r,r*2),'#d4e0e5')}
  else{const cut=f>.93,cy2=cy;line(c,tipX-10,cy2,tipX-10,cy2-40,'#d19e66',3);line(c,tipX-10+(cut?12:0),cy2+(cut?7:0),tipX-10+(cut?12:0),cy2+42,'#d19e66',3)}
  jawTool(c,x,cy,kind,gapAngle);
  label(c,['Combinatietang · gripvlak en scharnier','Punttang · lange smalle bekken','Precisiezijkniptang · snijkanten'][s],200,15,C.ink,11.5,'center',true);
  arrow(c,305,49,tipX-8,cy-5,C.cyan);
  badge(c,s===2?(f>.93?'Losse oefendraad gescheiden':'Breng beide snijkanten naar de draad'):f>.98?'Bekken sluiten rond oefenonderdeel':'Bekken en handgrepen bewegen rond het scharnier',f>.95)
 }
 function shears22(c,s,p,o){
  const f=frac(o,p),plate=s===0||(s===2&&pick(o,'staaf')==='plaat');
  if(s===2){zoom(c,200,94,.83+.17*f,()=>shears22(c,plate?0:1,1,{value:100}));return}
  if(plate){
   // Thin sheet in plan view; cut is only produced once the blades meet.
   poly(c,[[229,58],[349,58],[349,126],[229,126]],steel(c,58,68),'#d9e3e7');
   if(f>.91){line(c,229,92,349,92,C.red,.9);poly(c,[[229,92],[349,92],[349,130],[229,126]],'#899da7','#c7dadf')}
   c.save();c.translate(174,92);
   for(const sign of [-1,1]){c.save();c.scale(1,sign);c.rotate(-(.35*(1-ease(f))));
    metalPoly(c,[[-127,22],[-86,18],[-18,1],[3,-12],[80,-10],[91,-3],[72,1],[16,5],[-18,12],[-82,32],[-125,37]],-12,49);
    rnd(c,-130,15,84,24,9,'#b95735','#f3ab82');c.restore()}
   circle(c,0,0,10,steel(c,-10,20),'#5f7581');c.restore();
   label(c,'Metaalschaar · twee langs elkaar schuivende bladen',200,17,C.ink,11.1,'center',true);badge(c,f>.91?'Plaatrand gescheiden':'Knipmodel met dun plaatmateriaal',f>.91);return
  }
  // Bolt-cutter mechanism: long handles driving the short jaws via
  // two visible intermediate pivot points (schematic linkage).
  const a=.23*(1-ease(f)),cx=235,cy=92;
  const cut=f>.96;line(c,272,46,272,cy-(cut?6:0),'#9aaeb8',7);line(c,272+(cut?8:0),cy+(cut?5:0),272+(cut?8:0),143,'#9aaeb8',7);
  for(const sign of [-1,1]){
   c.save();c.translate(cx-27,cy+sign*10);c.scale(1,sign);c.rotate(-a);
   metalPoly(c,[[-160,23],[-145,13],[-25,3],[6,-8],[16,-4],[11,10],[-24,14],[-145,35],[-160,36]],-8,44);
   rnd(c,-165,20,76,19,8,grad(c,20,19,'#eb744a','#ab4b34','#732c26'),'#dba38b');circle(c,0,0,8,steel(c,-8,16),'#738b98');c.restore();
   c.save();c.translate(cx,cy);c.scale(1,sign);c.rotate(-a*.8);
   metalPoly(c,[[-25,6],[-8,-12],[14,-12],[37,-3],[28,0],[12,4],[-14,12]],-12,24);
   circle(c,-14,2,7,steel(c,-5,14),'#5c737f');c.restore()
  }
  circle(c,cx,cy,8,steel(c,cy-8,16),'#57707e');
  label(c,'Betonstaalschaar · lange armen, korte snijbekken',200,16,C.ink,11.5,'center',true);
  badge(c,cut?'Fictieve staaf gescheiden':'Extra draaipunten brengen de kracht naar de bekken',cut);
 }
 function wrenchShape(c,x,y,af,kind='open',angle=0){
  c.save();c.translate(x,y);c.rotate(angle);const g=af/2;
  metalPoly(c,[[-147,-9],[-36,-9],[-17,-19],[-6,-g-13],[22,-g-10],[26,-g],[5,-g],[-20,-g+5],[-20,g-5],[5,g],[26,g],[22,g+10],[-6,g+13],[-17,19],[-36,9],[-147,9]],-g-13,2*g+26);
  rnd(c,-145,-6,77,12,4,grad(c,-6,12,'#c9d6db','#9eb1bb','#728a96'),'#d2dee2');
  if(kind==='adj'){rnd(c,-26,-13,19,26,4,'#263f4c','#a0b5c3');rnd(c,-24,-10,15,20,4,steel(c,-10,20),'#c4d5dc');for(let j=-8;j<10;j+=3)line(c,-23,j,-10,j,'#556e7a',1.4)}
  c.restore()
 }
 function wrench22(c,s,p,o){
  const f=frac(o,p),cx=270,cy=88,nutRadius=19,af=32.9;
  if(s===0){
   const choice=Number(pick(o,'13')),opening=choice*2.53,goal=cx-(choice<13?34:0),x=goal-35*(1-ease(f));
   hexNut(c,cx,cy,nutRadius);wrenchShape(c,x,cy,opening);
   label(c,'Steeksleutel · zeskant met sleutelwijdte 13 mm',200,16,C.ink,11.4,'center',true);
   badge(c,f>.95?(choice===13?'Juiste maat · vlakke zijden sluiten aan':choice<13?'Te klein · raakt de hoek':'Te ruim · speling op de moer'):'Schuif de gekozen sleutel op de zeskant',f>.95&&choice===13);return
  }
  if(s===1){
   const mm=val(o,20-7*p),opening=mm*2.53;
   hexNut(c,cx,cy,nutRadius);wrenchShape(c,cx-(mm<13?30:0),cy+(opening-af)/2,opening,'adj');
   label(c,'Verstelbare moersleutel · wormwiel en bewegende bek',200,17,C.ink,11.2,'center',true);
   line(c,cx+46,cy-af/2,cx+46,cy-af/2+opening,C.cyan,.8);arrow(c,cx+46,cy-af/2+opening/2,cx+46,cy-af/2);arrow(c,cx+46,cy-af/2+opening/2,cx+46,cy-af/2+opening);label(c,fmt(mm,1)+' mm',cx+49,139,C.cyan,9.5);
   badge(c,Math.abs(mm-13)<.1?'Bekken op 13 mm · juiste passing':mm<13?'Te smal · moer past niet':'Nog ruimte tussen bekken en moer',Math.abs(mm-13)<.1);return
  }
  const sign=pick(o,'rechts')==='links'?-1:1,stroke=sign*Math.PI/5,drive=stroke*Math.min(1,f*2),handle=stroke*(f<=.5?f*2:2-2*f);
  hexNut(c,cx,cy,nutRadius,drive);
  c.save();c.translate(cx,cy);c.rotate(handle);
  metalPoly(c,[[-151,-8],[-29,-8],[-20,-21],[0,-25],[21,-17],[26,0],[21,17],[0,25],[-20,21],[-29,8],[-151,8]],-25,50);
  rnd(c,-151,-10,91,20,8,'#38566a','#8eafbe');circle(c,0,0,21,'#2d434d','#b6cbd3');circle(c,0,0,16,steel(c,-16,32),'#8daab7');rect(c,-5,-5,10,10,'#3b5664','#d4e1e6');c.restore();
  // Make both selected drive direction and actual nut motion visible.
  c.save();c.translate(cx,cy);c.rotate(drive);line(c,-10,0,10,0,C.green,1.7);c.restore();
  label(c,'Ratel met dop · werkende richting en terugslag',200,16,C.ink,11.5,'center',true);badge(c,f<=.5?'Werkende slag · dop draait mee':'Terugslag · dop blijft staan',true)
 }
 function mic22(c,s,p,o){
  const opening=val(o,s===0?5*(1-p):s===1?25-12.65*p:11+1.35*p),d=clamp(opening/25)*25,k=2.6,anvil=96,spindle=anvil+d*k,th=202+d*k,y=66;
  // Rigid C-frame, anvil and fixed sleeve; the whole rotating thimble
  // and spindle translate together. The lower frame leaves the sample free.
  c.save();c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(86,65);c.bezierCurveTo(25,65,21,140,75,149);c.bezierCurveTo(123,162,183,141,184,76);c.strokeStyle='#274b5d';c.lineWidth=28;c.stroke();c.strokeStyle='#528096';c.lineWidth=20;c.stroke();c.strokeStyle='#8faeb8';c.lineWidth=1.5;c.stroke();c.restore();
  rnd(c,70,y-10,26,20,3,steel(c,y-10,20),'#c4d2d7');
  if(s===1){const ww=12.35*k;rect(c,anvil,y-19,ww,38,grad(c,y-19,38,'#b4cbd3','#7b96a4','#4e6d7f'),'#e0e9ed');brushed(c,anvil+1,y-18,ww-2,36)}
  rnd(c,spindle,y-7,186-spindle,14,2,steel(c,y-7,14),'#c4d2d7');
  // Fixed barrel scale: every millimetre and half millimetre.
  rnd(c,182,y-16,89,32,4,steel(c,y-16,32),'#d0dde2');
  line(c,202,y,266,y,'#2e4653',.95);
  for(let n=0;n<=25;n++){const q=202+n*k;line(c,q,y-1,q,y-10,'#354d57',.6);if(n<25)line(c,q+k*.5,y+1,q+k*.5,y+6,'#354d57',.5);if(n%5===0)label(c,''+n,q,y-12,'#233c49',6.5)}
  // Thimble occludes exactly the unexposed part of the fixed sleeve.
  shadow(c,()=>rnd(c,th,y-22,60,44,4,'#596f7d','#879fab'),3);rnd(c,th,y-22,60,44,4,steel(c,y-22,44),'#dce4e8');
  for(let j=0;j<10;j++)line(c,th+31+j*2.6,y-19,th+31+j*2.6,y+19,'#68818d',.5);rnd(c,th+59,y-13,17,26,4,steel(c,y-13,26),'#c8d7dc');
  const hundred=Math.round(d*100)%50,coarse=Math.floor(Math.round(d*100)/50)*.5;
  for(let i=-2;i<=2;i++){const sy=y+i*8;line(c,th+1,sy,th+10,sy,'#2c4553',.7);const n=(hundred+i+50)%50;if(n%5===0||i===0)label(c,''+n,th+18,sy,'#284653',6.4)}
  const ok=s===0?d<.005:s===1?Math.abs(d-12.35)<.005:true;
  if(ok&&s<2){line(c,anvil,y-8,anvil,y+8,C.green,1.3);line(c,spindle,y-8,spindle,y+8,C.green,1.3)}
  label(c,s===0?'Nulcontrole buitenmicrometer':s===1?'Buitenmaat van het oefenblok':'Huls en trommel aflezen',200,15,C.ink,11.5,'center',true);
  // Enlarged independent reading of the same screw position.
  rnd(c,218,108,168,61,5,'#132b38','#6795ac');
  label(c,'Huls',253,119,C.muted,9);label(c,'Trommel',335,119,C.muted,9);
  label(c,fmt(coarse),253,132,C.ink,12,'center',true);label(c,'+',293,132,C.cyan,11);label(c,fmt(hundred/100),335,132,C.ink,12,'center',true);
  line(c,233,141,371,141,'#7ca8bb',.7);label(c,fmt(d)+' mm',302,154,C.green,14,'center',true);
  badge(c,s===0?(ok?'Meetvlakken gesloten · 0,00 mm':'Draai de trommel tot de meetvlakken sluiten'):s===1?(ok?'Werkstuk raakt beide meetvlakken':'Sluit de spindel tot het werkstuk'): 'Hulswaarde + trommelwaarde = aflezing',ok,200,179)
 }
 function feeler22(c,s,p,o){
  const f=frac(o,p),mm=Number(pick(o,'0.20')),ok=Math.abs(mm-.2)<.0001;
  if(s===0){
   const cx=85,cy=114;
   for(const [i,t] of [.1,.2,.3].entries()){const active=Math.abs(t-mm)<.0001,ang=active?-f*.43:-.05*i;
    c.save();c.translate(cx,cy);c.rotate(ang);rnd(c,-8,-11,202,22,10,steel(c,-11,22),'#c3d4dc');label(c,fmt(t)+' mm',142,1,'#2f4757',10,'center',true);c.restore()}
   circle(c,cx,cy,9,steel(c,cy-9,18),'#63808e');circle(c,cx,cy,3,'#607b88');
   label(c,'Voelermaat · uitklapbare gekalibreerde bladen',200,15,C.ink,11.5,'center',true);badge(c,'Gekozen blad '+fmt(mm)+' mm',true);return;
  }
  // Exaggerated cross section: a 0.20 mm model gap, scaled uniformly in
  // thickness; the thicker blade physically stops before the entrance.
  const entrance=171,gapY=91,gap=18,blade=mm/.2*gap,left=29+100*f,blocked=mm>.2;
  const x=blocked?Math.min(left,entrance-120):left;
  rect(c,entrance,44,196,gapY-gap/2-44,steel(c,44,gapY-gap/2-44),'#bfced6');
  rect(c,entrance,gapY+gap/2,196,45,steel(c,gapY+gap/2,45),'#bfced6');
  rnd(c,x,gapY-blade/2,120,blade,Math.min(3,blade/2),steel(c,gapY-blade/2,blade),'#dce7e9');
  label(c,fmt(mm)+' mm',x+55,gapY,'#263f4c',8.5,'center',true);
  line(c,355,gapY-gap/2,355,gapY+gap/2,C.cyan,1.1);arrow(c,355,gapY,355,gapY-gap/2);arrow(c,355,gapY,355,gapY+gap/2);
  label(c,'0,20 mm',315,156,C.cyan,10);
  label(c,s===1?'Blad invoeren in de oefenspleet':'Vergrote doorsnede · dikte overdreven',200,15,C.ink,11.5,'center',true);
  badge(c,f>.95?(blocked?'Te dik · blad stopt bij ingang':ok?'Passend blad · spleet 0,20 mm':'Te dun · er blijft ruimte'):'Schuif het gekozen blad naar de spleet',f>.95&&ok)
 }
 // Additional large-hole tools: one 3-D mesh per type, using the same
 // renderer and rotation control as the v21 drill models.
 const largeBits=new Map();
 function largeBitMesh(s){
  if(largeBits.has(s))return largeBits.get(s);
  const faces=[],edges=[],N=48,TAU2=Math.PI*2;
  function put(v,m='steel'){faces.push({v,m,zone:1,x:v.reduce((a,q)=>a+q[0],0)/v.length})}
  const ring=(x,r,phase=0)=>Array.from({length:N},(_,i)=>[typeof x==='function'?x(i):x,r*Math.cos(i*TAU2/N+phase),r*Math.sin(i*TAU2/N+phase)]);
  function join(a,b,m='steel',rev=false){for(let i=0;i<N;i++){const j=(i+1)%N,face=[a[i],a[j],b[j],b[i]];put(rev?face.reverse():face,m)}}
  function tube(x1,x2,r,m='steel'){const a=ring(x1,r),b=ring(x2,r);join(a,b,m);for(let i=0;i<N;i++){let j=(i+1)%N;put([[x1,0,0],a[j],a[i]],m);put([[x2,0,0],b[i],b[j]],m)}}
  function plate(poly,half,m='relief'){
   // Extrude a polygon in axial/radial plane. Faces are triangulated
   // using the known whole contour, sides form the cutting edges.
   const lo=poly.map(([x,y])=>[x,y,-half]),hi=poly.map(([x,y])=>[x,y,half]);
   // Draw both faces and the blade rim as 3D surfaces, not stickers.
   put(hi,m);put([...lo].reverse(),m);
   for(let i=0;i<lo.length;i++){let j=(i+1)%lo.length;put([lo[i],lo[j],hi[j],hi[i]],'rake')}
  }
  if(s===0){
   tube(0,164,6.8);
   const p=[[154,-6],[169,-24],[216,-24],[222,-20],[218,-19],[218,-4],[231,0],[218,4],[218,19],[222,20],[216,24],[169,24],[154,6]];
   // Polygon winding CCW for front (+z).
   plate(p,2.1,'relief');
   // Contrasting ground facets adjacent to the two cutting lips. Each
   // is on the blade face and shares the edge coordinates with its lip.
   put([[210,-19,2.17],[218,-19,2.17],[218,-4,2.17],[210,-6,2.17]],'rake');
   put([[210,6,-2.17],[210,19,-2.17],[218,19,-2.17],[218,4,-2.17]],'rake');
   put([[218,-4,2.17],[231,0,2.17],[218,4,2.17]],'relief');
   edges.push([[218,-19,2.25],[218,-4,2.25],[231,0,2.25]],[[231,0,-2.25],[218,4,-2.25],[218,19,-2.25]]);
  }else if(s===1){
   tube(0,175,8.2);tube(175,190,17);
   const a=ring(190,25),b=ring(i=>224-4*Math.max(0,Math.sin(i*TAU2/N*2)),25),bi=ring(i=>224-4*Math.max(0,Math.sin(i*TAU2/N*2)),21.7),d=ring(195,21.7);
   join(a,b,'steel');join(bi,d,'rake');join(b,bi,'relief');join(d,a,'steel');
   plate([[198,-22],[223,-22],[222,-3],[231,0],[222,3],[223,22],[198,22]],2.2,'relief');
   edges.push([[223,-22,2.2],[222,-3,2.2],[231,0,2.2]],[[231,0,-2.2],[222,3,-2.2],[223,22,-2.2]]);
  }else{
   tube(0,166,7.8);tube(166,180,22.5);
   const a=ring(180,27),b=ring(i=>220+((i%3===0)?5:0),27),bi=ring(i=>220+((i%3===0)?5:0),25),d=ring(180,25);
   join(a,b,'steel');join(bi,d,'rake');join(b,bi,'relief');join(d,a,'steel');
   // The centre drill is an actual scaled v21 twist-drill mesh.
   const pilot=drillMesh(1,false),scale=.22;
   for(const f of pilot.faces){const v=f.v.map(q=>[183+q[0]*scale,q[1]*scale,q[2]*scale]);put(v,f.m)}
   for(const line of pilot.edges)edges.push(line.map(q=>[183+q[0]*scale,q[1]*scale,q[2]*scale]));
  }
  const mesh={faces,edges};largeBits.set(s,mesh);return mesh;
 }
 function largeBit22(c,s,p,o){
  const deg=val(o,p*360),a=deg*Math.PI/180,mesh=largeBitMesh(s);
  label(c,['Speedboor · vlakke kop en centreerpunt','Forstnerboor · snijrand en binnenste snijkanten','Zevengatenzaag · één ring op de houder'][s],200,13,C.ink,11.3,'center',true);
  drillView(c,mesh,a,{cx:27,cy:66,zoom:1.39,yaw:.22});
  label(c,['Vlakke boorkop','Komvormige kop','Getande zaagring'][s],201,32,C.muted,9.5);arrow(c,251,35,329,56,C.cyan);
  line(c,17,106,383,106,'#93b7cb55',.8);
  c.save();rnd(c,30,111,118,62,5,'#132b38','#6795ac');c.beginPath();c.rect(33,114,112,56);c.clip();drillView(c,mesh,a,{cx:89,cy:142,origin:222,zoom:.97,yaw:Math.PI/2,detail:true});c.restore();
  c.save();rnd(c,164,111,148,62,5,'#132b38','#6795ac');c.beginPath();c.rect(167,114,142,56);c.clip();drillView(c,mesh,a,{cx:258,cy:142,origin:222,zoom:1.0,yaw:.8,detail:true});c.restore();
  label(c,'Vooraanzicht',89,182,C.ink,9.5);label(c,'Vergrote kop',238,182,C.ink,9.5);label(c,Math.round(deg)+'°',350,141,C.cyan,14,'center',true)
 }
 const t568=['#e5e9e9','#d9853b','#e5e9e9','#2871b6','#e5e9e9','#438958','#e5e9e9','#8a633e'];
 const stripe=['#d9853b',null,'#438958',null,'#2871b6',null,'#8a633e',null];
 function patchWire(c,x1,x2,y,i,width=4){line(c,x1,y,x2,y,t568[i],width);if(stripe[i])line(c,x1,y,x2,y,stripe[i],1.2,[4,3])}
 function rjBody(c,x,y,w,h,top=true){
  // Clear modular housing exposes contact channels, latch and boot slots.
  rnd(c,x,y,w,h,4,'#a8cbd148','#c1e0e9');
  for(let i=1;i<8;i++)line(c,x+6,y+i*h/8,x+w-5,y+i*h/8,'#a8d1dd55',.7);
  poly(c,[[x+22,y+h],[x+61,y+h],[x+86,y+h+9],[x+49,y+h+9]],'#82aab56b','#a6c9d2');
 }
 function rj22(c,s,p,o){
  const f=frac(o,p),x=164,y=50,w=182,h=91;
  if(s<2){
   const zoomFactor=s===0?1+.27*f:1;
   zoom(c,230,96,zoomFactor,()=>{
    // Top view: the eight positions keep their order. Cable advances as
    // a bundle and the outer jacket remains under the strain-relief.
    if(s===1){const end=166+170*ease(f),mantleEnd=end-154,mantleStart=Math.max(9,mantleEnd-94);for(let i=0;i<8;i++)patchWire(c,Math.max(9,mantleEnd-5),end,y+h*(i+.5)/8,i,4);if(mantleEnd>mantleStart)rnd(c,mantleStart,y+14,mantleEnd-mantleStart,63,9,'#285c80','#9bcce3')}
    rjBody(c,x,y,w,h);
    for(let i=0;i<8;i++){const yy=y+h*(i+.5)/8;rect(c,x+w-22,yy-3.1,18,6.2,grad(c,yy-3,6,'#f3d992','#b59a52','#8d743c'),'#f7e1a8');label(c,''+(i+1),x+w+8,yy,C.ink,7.5)}
    if(s===1){rect(c,x+5,y+7,17,h-14,'#91bac44f','#b7d8df');line(c,x+16,y+3,x+16,y+h-3,f>.95?C.green:C.muted,1.3)}
   });
   label(c,s===0?'RJ45 · acht contactposities en vergrendellip':'Geordende oefenaders tot de voorzijde',200,15,C.ink,11.3,'center',true);
   badge(c,s===0?'Vergroot de stekker: contacten 1 t/m 8':f>.95?'Aders aan de voorzijde · mantel onder trekontlasting':'Invoeren in het transparante model',s===0||f>.95);return
  }
  // Section through ONE contact. The crimper presses the contact blades
  // into the wire and the secondary die on the cable jacket; transparent
  // outer body stays in the same position throughout the operation.
  const act=ease(f),by=102,pressY=40+35*act;
  rnd(c,84,by-17,118,34,10,'#28668e','#8fc4df');cylinder(c,149,by,186,8,'copper');cylinder(c,148,by,185,13,'blue');
  rnd(c,163,by-29,184,55,5,'#a6c7d138','#c0dbe4');
  const contactY=by-28+18*act;
  poly(c,[[298,contactY-5],[324,contactY-5],[324,contactY+5],[317,contactY+5],[317,contactY+15],[311,contactY+7],[305,contactY+15],[305,contactY+5],[298,contactY+5]],'#d9b866','#efdc9d');
  metalPoly(c,[[275,pressY-20],[346,pressY-20],[346,pressY],[324,pressY],[324,pressY+10],[298,pressY+10],[298,pressY],[275,pressY]],pressY-20,30);
  const reliefY=by-33+17*act;rect(c,175,reliefY,17,13,'#9cc1cb','#d2e8eb');
  if(f>.96){line(c,311,by-6,311,by+4,C.green,1.6);line(c,176,by-16,192,by-16,C.green,1.5)}
  arrow(c,251,43,311,contactY-6,C.cyan);label(c,'Contactmes',245,32,C.muted,9.5);arrow(c,42,70,181,reliefY,C.cyan);label(c,'Trekontlasting',65,60,C.muted,9);
  label(c,'Doorsnede van één van de acht contacten',200,14,C.ink,11.5,'center',true);badge(c,f>.96?'Contact naar ader · mantel vastgeklemd':'Krimpbek beweegt naar de stekker',f>.96)
 }
 function rivet22(c,s,p,o){
  const f=frac(o,p),cx=201,top=82,bot=113;
  // Cutaway plates; openings remain fixed and both sheets are joined by
  // the expanding body of the blind rivet.
  for(const [y,col] of [[top,'#a9bfc8'],[top+15,'#8ca5b4']]){
   rect(c,56,y,133,15,grad(c,y,15,col,'#9baeb8','#667f8e'),'#d5dee4');rect(c,213,y,131,15,grad(c,y,15,col,'#9baeb8','#667f8e'),'#d5dee4')
  }
  const insert=s===0?ease(f):1,expand=s===0?0:s===1?ease(f):1,breakF=s===2?ease((f-.25)/.75):0,dy=-30*(1-insert),tail=bot+27-15*expand;
  // A solid flanged sleeve, shown in section with hollow bore.
  const flangeY=top-5+dy,tailY=tail+dy,bulge=12+9*expand;
  for(const sign of [-1,1]){
   c.save();c.translate(cx,0);c.scale(sign,1);
   metalPoly(c,[[4,flangeY],[27,flangeY],[27,flangeY+5],[12,flangeY+6],[12,bot+dy],[bulge,tailY-7],[bulge,tailY],[5,tailY],[4,flangeY+6]],flangeY,tailY-flangeY);
   c.restore()
  }
  // The mandrel's lower head pulls up, deforming the blind end; visible
  // separation at the marked break point appears only at the end.
  const headY=tailY+1;
  ellipse(c,cx,headY,8,4,steel(c,headY-4,8),'#d0e0e7');rect(c,cx-3,breakF>.01?flangeY:29+dy,6,headY-(breakF>.01?flangeY:29+dy),'#9aaeb8','#d0dce1');
  if(s===2){rect(c,cx-3,32-6*breakF,6,Math.max(0,flangeY-32-14*breakF),'#a6b8bf','#e3edf0');if(breakF>.9)line(c,cx-4,flangeY-2,cx+4,flangeY-2,C.green,1.3)}
  if(s===1){metalPoly(c,[[cx-32,21],[cx+32,21],[cx+32,45],[cx+8,51],[cx-8,51],[cx-32,45]],21,30);arrow(c,238,63,238,36,C.cyan);label(c,'Trekpen',270,41,C.muted,10)}
  label(c,['Blindklinknagel plaatsen','Trekpen vormt achterkop','Trekpen breekt op breekpunt'][s],200,15,C.ink,11.5,'center',true);
  if(s===1||s===2){arrow(c,289,148,cx+bulge,tailY-4,C.cyan);label(c,'Achterkop',322,147,C.muted,9.5)}
  badge(c,s===0?(f>.95?'Flens blijft aan de bereikbare zijde':'Schuif de nagel in de opening'):s===1?(f>.95?'Achterzijde gevormd':'Huls vervormt tijdens trekken'):f>.95?'Blindklinkverbinding in doorsnede':'Trekpen wordt losgemaakt',f>.95)
 }
 function testers22(c,s,p,o){
  const f=frac(o,p),scale=.92+.14*f;
  if(s===0){
   zoom(c,200,94,scale,()=>{
    // One-point screwdriver-style indicator, transparent body and
    // finger-contact cap, shown unconnected to anything.
    metalPoly(c,[[35,91],[119,87],[119,101],[35,96]],87,14);
    rnd(c,116,82,125,24,8,'#bed2c969','#c7e0d9');rnd(c,137,87,18,14,4,'#637c7c','#a3c0bf');rnd(c,157,87,52,14,3,'#6d8d8a','#c1d5ce');rect(c,238,87,18,14,steel(c,87,14),'#d1e0e4');for(let i=0;i<7;i++)line(c,174+i*7,87,174+i*7,101,'#8aa39b',.5)
   });
   label(c,'Enkelpolige spanningszoeker · niet aangesloten',200,17,C.ink,11.5,'center',true);label(c,'Eén meetpunt',73,55,C.muted,9.5);arrow(c,74,60,54,91);label(c,'Aanraakcontact',277,53,C.muted,9.5);arrow(c,277,59,256,89);
   badge(c,'Niet geschikt als bewijs van spanningsloosheid',false);return
  }
  if(s===1){
   zoom(c,200,94,scale,()=>{
    rnd(c,53,78,246,33,12,grad(c,78,33,'#f2d879','#ddad32','#987018'),'#f4d781');
    poly(c,[[22,90],[53,80],[68,80],[68,109],[53,109],[22,99]],'#cbd8db','#e3ecef');
    rnd(c,98,82,45,24,5,'#253a45','#677f8d');for(let i=0;i<4;i++)line(c,215+i*12,84,215+i*12,105,'#947b38',1);
    circle(c,119,94,7,pick(o,'aan')==='aan'?C.red:'#43545d','#cbd7d9');rnd(c,296,83,16,23,5,'#273b47','#aebdc3');
   });
   label(c,'Contactloze zoeker · alleen fictieve indicatie',200,16,C.ink,11.5,'center',true);
   badge(c,pick(o,'aan')==='aan'?'Indicatie is een waarschuwing, geen volledige meting':'Geen indicatie ≠ spanningsloos',false);return
  }
  zoom(c,200,94,scale*.88,()=>{
   for(const [i,x] of [126,257].entries()){
    metalPoly(c,[[x-3,28],[x+3,28],[x+3,61],[x-3,61]],28,33);rnd(c,x-14,55,28,21,6,'#273945','#a0b7c3');
    rnd(c,x-20,68,40,70,9,grad(c,68,70,'#e1ca67','#cfae39','#997829'),'#f2db80');
    rnd(c,x-15,74,30,44,4,'#20343d','#a0b6bc');if(i===0){for(let j=0;j<5;j++)circle(c,x,82+j*7,2.1,'#4e6368','#9ab0b5')}else label(c,'PROBE',x,92,C.muted,7,'center',true)
   }
   c.save();c.strokeStyle='#121d25';c.lineWidth=4;c.beginPath();c.moveTo(126,138);c.bezierCurveTo(127,170,255,170,257,138);c.stroke();c.restore();
  });
  label(c,'Tweepolige spanningstester · twee meetpennen',200,16,C.ink,11.5,'center',true);badge(c,'Alleen bevoegde meting volgens veiligheidsprocedure',true)
 }
 const drawers={schuifmaat:caliper,schroefprofiel:(c,s,p,o)=>driverDemo(c,s,p,o,false),strippen:strip20,veren:springs20,esd:esd20,wiremap:wire20,rolmaat:tape20,waterpas:level20,winkelhaak:square20,profielen:(c,s,p,o)=>driverDemo(c,s,p,o,true),ontbramen:deburr20,schroeven:screwsMat20,kabelzoeken:cables20,boortypes:drill21,hamers:hammer22,tangen:pliers22,scharenmetaal:shears22,sleutels:wrench22,micrometer:mic22,voelermaat:feeler22,gatenboren:largeBit22,rj45krimpen:rj22,popnagelen:rivet22,spanningszoekers:testers22};
 return {draw(canvas,id,step,p,options){if(!canvas||!drawers[id])return;const c=canvas.getContext('2d');if(!c)return;const d=canvas.width/400;c.setTransform(d,0,0,d,0,0);bg(c);return drawers[id](c,step,clamp(p),options)}};
})();
