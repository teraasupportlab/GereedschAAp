'use strict';
// Schematische animaties in Canvas; vaste coördinaten 400 × 190. Geen echte meetwaarden.
window.GereedschapDemonstraties=(()=>{
 const C={bg:'#142d43',metal:'#d6e5ec',edge:'#8caec0',dark:'#183348',cyan:'#8eeeff',muted:'#b1d1e4',gold:'#ffd58b',green:'#8cf2c3',red:'#ffad9a',blue:'#3c9ce3'};
 function label(c,s,x,y,color=C.muted,size=12,align='center',bold=false){c.fillStyle=color;c.font=(bold?'600 ':'')+size+'px Arial';c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
 function rect(c,x,y,w,h,fill,stroke){c.fillStyle=fill;c.fillRect(x,y,w,h);if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.strokeRect(x+.5,y+.5,w-1,h-1)}}
 function line(c,x,y,a,b,color=C.cyan,width=2,dash=[]){c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();c.setLineDash([])}
 function circle(c,x,y,r,fill,stroke){c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5;c.stroke()}}
 function arrow(c,x,y,a,b,color=C.cyan){line(c,x,y,a,b,color,1.8);const t=Math.atan2(b-y,a-x);line(c,a,b,a-7*Math.cos(t-.52),b-7*Math.sin(t-.52),color);line(c,a,b,a-7*Math.cos(t+.52),b-7*Math.sin(t+.52),color)}
 function bg(c){rect(c,0,0,400,190,C.bg);c.globalAlpha=.12;for(let x=10;x<400;x+=20)line(c,x,0,x,190,C.edge,.5);for(let y=10;y<190;y+=20)line(c,0,y,400,y,C.edge,.5);c.globalAlpha=1}
 function caliper(c,s,p){
  const pos=s===0?65+(42*(1-p)):s===1?238-72*p:166;
  rect(c,35,77,330,16,C.metal,C.edge);for(let i=0;i<32;i++)line(c,38+i*10,78,38+i*10,78+(i%5===0?10:5),'#52798d',1);
  // Upper inside jaws and lower outside jaws (schematic).
  rect(c,50,48,15,37,C.metal,C.edge);rect(c,pos,48,15,37,C.metal,C.edge);
  rect(c,47,83,18,74,C.metal,C.edge);rect(c,pos,83,18,74,C.metal,C.edge);
  if(s>0){rect(c,65,112,101,36,'#748e9e','#b7d2e0');label(c,'Oefenblok',115,130,'#e6f4fb',11)}
  rect(c,pos-12,65,87,38,'#263b4b',C.edge);rect(c,pos-3,72,65,22,'#d0edc1','#6b9687');
  label(c,s===0?(p>.93?'0,00':'—'):s===2?'24,00':p>.95?'24,00':'—',pos+29,83,'#284d38',14,'center',true);
  label(c,'mm',pos+60,107,C.muted,9);
  if(s===0){label(c,'Buitenbekken',113,167);arrow(c,113,157,65,143)}
  if(s===1){label(c,'Meetvlakken tegen het werkstuk',200,170,C.cyan,12);arrow(c,235,156,169,141)}
  if(s===2){rect(c,247,118,116,39,'#cfeac1','#86beaa');label(c,'24,00 mm',305,137,'#244c38',18,'center',true);label(c,'Afgelezen waarde',305,169,C.green,11)}
  label(c,s===0?'Nulcontrole':s===1?'Buitenmaat meten':'De digitale aflezing',200,20,C.gold,13,'center',true)
 }
 function screwHead(c,x,y,pz){
  const g=c.createRadialGradient(x-13,y-17,2,x,y,45);g.addColorStop(0,'#e6eff3');g.addColorStop(1,'#7896a8');circle(c,x,y,44,g,'#c4dbe8');
  if(pz){for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;line(c,x+Math.cos(a)*25,y+Math.sin(a)*25,x+Math.cos(a)*37,y+Math.sin(a)*37,'#41576b',3)}}
  rect(c,x-29,y-6,58,12,'#293c4a');rect(c,x-6,y-29,12,58,'#293c4a');
 }
 function screws(c,s,p){
  const x1=105,x2=295,y=84;
  screwHead(c,x1,y,false);screwHead(c,x2,y,true);
  label(c,'PH · Phillips',x1,147,C.metal,13,'center',true);label(c,'PZ · Pozidriv',x2,147,C.metal,13,'center',true);
  if(s===0){if(p>.25){arrow(c,362,29,321,58,C.gold);label(c,'Extra markeringen',311,17,C.gold,11)}}
  if(s===1){label(c,'PH2 → PH2',x1,169,C.green,12);label(c,'PZ2 → PZ2',x2,169,C.green,12);if(p>.45){circle(c,156,47,11,'#316b60');label(c,'✓',156,47,C.green,14,'center',true);circle(c,346,47,11,'#316b60');label(c,'✓',346,47,C.green,14,'center',true)}}
  if(s===2){label(c,'Passend profiel',x1,20,C.cyan,12);label(c,'Controleer profiel en maat',x2,20,C.gold,11);c.globalAlpha=.32+.68*p;circle(c,x1,y,49,'#ffffff00',C.green);circle(c,x2,y,49,'#ffffff00',C.green);c.globalAlpha=1}
 }
 function wire(c,x,y,damage=false){
  rect(c,x,y-5,150,10,'#b97542','#edb78c');rect(c,x,y-13,107,26,'#3379b8','#70b8ea');if(damage){rect(c,x+118,y-5,8,7,C.bg);arrow(c,x+145,y-28,x+122,y-3,C.red)}
 }
 function strip(c,s,p){
  if(s<2){const x=53,y=97;rect(c,x,y-5,246,10,'#b97542','#ecc7a2');rect(c,x,y-16,s===0?246:174,32,'#377fbc','#77b6ed');
   if(s===0){line(c,227,57,227,141,C.gold,1.6,[5,4]);label(c,'Stripgrens',227,45,C.gold,12);label(c,'Isolatie',114,120,C.metal,12);label(c,'Losse oefenader',200,20,C.cyan,13,'center',true)}
   else{const sleeve=227+70*p;rect(c,sleeve,y-16,72,32,'#377fbc','#77b6ed');arrow(c,258,58,337,58,C.gold);label(c,'Isolatiehulsje',306,42,C.gold,12);label(c,'Geleider',259,125,C.metal,12);label(c,'Schematische werking',200,20,C.cyan,13,'center',true)}
  }else{wire(c,45,63);wire(c,45,132,true);label(c,'Intact',260,63,C.green,14,'left',true);label(c,'Afgekeurd: inkeping',217,132,C.red,12,'left',true);label(c,'Visuele controle',200,20,C.gold,13,'center',true)}
 }
 function path(c,color,width,dash=[]){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.setLineDash(dash);c.beginPath();c.moveTo(40,147);c.lineTo(115,147);c.quadraticCurveTo(180,147,180,90);c.quadraticCurveTo(180,40,245,40);c.lineTo(350,40);c.stroke();c.setLineDash([])}
 function routePoint(p){const pts=[[40,147],[115,147],[155,132],[177,108],[180,90],[190,59],[215,44],[245,40],[350,40]];const q=Math.min(pts.length-1.00001,p*(pts.length-1)),i=Math.floor(q),t=q-i;return [pts[i][0]+(pts[i+1][0]-pts[i][0])*t,pts[i][1]+(pts[i+1][1]-pts[i][1])*t]}
 function springs(c,s,p){
  if(s===0){label(c,'Buigveer',105,25,C.gold,13,'center',true);label(c,'Trekveer',295,25,C.cyan,13,'center',true);rect(c,34,72,142,31,'#548496','#bbd3e2');for(let x=39;x<175;x+=7)line(c,x,75,x,100,C.metal,2);line(c,225,89,355,89,C.cyan,5);circle(c,355,89,5,C.metal);label(c,'Ondersteunen',105,135,C.metal,12);label(c,'Doorvoeren',295,135,C.metal,12)}
  else{path(c,'#7595a2',31);path(c,'#243d50',19);if(s===1){path(c,'#e6d7a4',11,[2,6]);label(c,'Veer ondersteunt de bocht',230,153,C.gold,12);arrow(c,231,141,189,106,C.gold)}
   else{const [x,y]=routePoint(p);c.save();c.beginPath();c.rect(22,20,Math.max(1,x-10),155);c.clip();path(c,C.cyan,4);c.restore();circle(c,x,y,6,C.gold);label(c,'Trekveertip beweegt door de lege buis',200,174,C.cyan,12)}}
 }
 function pcb(c,x,y,w=182,h=62){rect(c,x,y,w,h,'#34766b','#91c6aa');for(let i=0;i<5;i++)rect(c,x+12+i*32,y+12,24,28,'#192e39','#7899a0');for(let i=0;i<18;i++)rect(c,x+8+i*9,y+h-10,6,9,'#ddb66d')}
 function esd(c,s,p){
  if(s===0){pcb(c,110,96);label(c,'Gevoelige componenten',200,169,C.metal,12);if(p>.25){line(c,191,40,179,59,C.gold,3);line(c,179,59,201,60,C.gold,3);line(c,201,60,185,83,C.gold,3);label(c,'Statische ontlading',275,35,C.gold,12)}}
  if(s===1){rect(c,35,38,330,126,'#355e66','#8eb7bc');pcb(c,110,65);circle(c,55,142,9,C.metal);line(c,55,142,20,142,C.cyan,3);line(c,20,142,20,172,C.cyan,3);label(c,'Goedgekeurde ESD-werkplek',200,17,C.gold,13,'center',true);label(c,'ESD-mat',275,149,C.metal,11);label(c,'Aansluitvoorziening',101,177,C.cyan,10);circle(c,332,58,12,'#557383',C.metal);line(c,332,70,332,136,C.cyan,2);line(c,332,136,55,142,C.cyan,2);label(c,'Polsband',315,30,C.metal,11)}
  if(s===2){pcb(c,105,66,190,67);const dx=14*(1-p);rect(c,77-dx,82,28,34,'#c4a188','#edd2bd');rect(c,295+dx,82,28,34,'#c4a188','#edd2bd');arrow(c,55,45,105,83,C.green);arrow(c,345,45,295,83,C.green);label(c,'Vasthouden bij de randen',200,21,C.green,13,'center',true);label(c,'Contactstrook niet aanraken',200,157,C.gold,12)}
 }
 function wiremap(c,s,p){
  label(c,'MAIN',34,48,C.metal,11,'left',true);label(c,'REMOTE',34,143,C.metal,11,'left',true);
  for(let i=0;i<8;i++){const x=102+i*36;const bad=s===2&&i===3;
   rect(c,x-13,36,26,25,'#355a69',C.edge);label(c,String(i+1),x,49,C.metal,13,'center',true);
   rect(c,x-13,131,26,25,bad?'#63464c':'#355a69',C.edge);label(c,s===0?'–':bad?'–':String(i+1),x,143,bad?C.red:C.metal,13,'center',true);
   if(s>0&&p>i/9){if(bad){line(c,x,61,x,85,C.red,2,[5,4]);line(c,x,105,x,131,C.red,2,[5,4]);label(c,'×',x,95,C.red,15,'center',true)}else line(c,x,61,x,131,C.green,2)}
  }
  label(c,s===0?'Losse oefenkabel · nog niet getest':s===1?'Alle verbindingen één-op-één':'Onderbreking op pin 4 · locatie onbekend',200,175,s===2?C.red:C.cyan,12,'center',true)
 }
 const drawers={schuifmaat:caliper,schroefprofiel:screws,strippen:strip,veren:springs,esd,wiremap};
 return {draw(canvas,id,step,p){if(!canvas||!drawers[id])return;const c=canvas.getContext('2d');if(!c)return;const d=canvas.width/400;c.setTransform(d,0,0,d,0,0);bg(c);drawers[id](c,step,p)}};
})();
