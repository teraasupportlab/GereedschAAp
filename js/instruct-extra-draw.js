'use strict';
// V23 — interactieve doorsneden, bewegings- en inspectiemodellen. Geen echte machinebediening.
window.GereedschapExtraDraw=(()=>{
const K={ink:'#edf6fa',dim:'#afc8d6',cyan:'#8ce8ff',green:'#98edb0',amber:'#ffda96',red:'#f5a090',black:'#121d25'};
const pi=Math.PI,clamp=x=>Math.max(0,Math.min(1,x)),lerp=(a,b,p)=>a+(b-a)*p;
const grad=(c,x,y,w,h,colors)=>{let g=c.createLinearGradient(x,y,x+w,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g};
const steel=(c,y,h)=>grad(c,0,y,0,h,['#e9f2f6','#8c9ea8','#dbe7e9','#60737f']);
const rubber=(c,y,h)=>grad(c,0,y,0,h,['#4d6876','#182b35','#354e5c','#13252e']);
const amber=(c,y,h)=>grad(c,0,y,0,h,['#ffe0a2','#cf841f','#a2530c']);
function rect(c,x,y,w,h,f,s){c.fillStyle=f;c.fillRect(x,y,w,h);if(s){c.strokeStyle=s;c.lineWidth=.9;c.strokeRect(x,y,w,h)}}
function box(c,x,y,w,h,r,f,s){r=Math.min(r,w/2,h/2);c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=1;c.stroke()}}
function poly(c,ps,f,s){c.beginPath();ps.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=1;c.stroke()}}
function line(c,x,y,a,b,f=K.cyan,w=1,dash=[]){c.strokeStyle=f;c.lineWidth=w;c.setLineDash(dash);c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();c.setLineDash([])}
function circle(c,x,y,r,f,s){c.beginPath();c.arc(x,y,r,0,2*pi);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=1;c.stroke()}}
function ell(c,x,y,rx,ry,f,s){c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*pi);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=1;c.stroke()}}
function arc(c,x,y,r,a,b,f,w=2){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.arc(x,y,r,a,b);c.stroke()}
function curve(c,ps,f,w=2){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(...ps[0]);c.bezierCurveTo(...ps[1],...ps[2],...ps[3]);c.stroke()}
function label(c,s,x,y,color=K.dim,size=11,align='center',bold=false){c.font=(bold?'600 ':'')+size+'px Arial,sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y,380)}
function arrow(c,x,y,a,b,color=K.cyan){line(c,x,y,a,b,color,1.4);let q=Math.atan2(b-y,a-x);line(c,a,b,a-7*Math.cos(q-.5),b-7*Math.sin(q-.5),color,1.4);line(c,a,b,a-7*Math.cos(q+.5),b-7*Math.sin(q+.5),color,1.4)}
function rotate(c,x,y,a,fn){c.save();c.translate(x,y);c.rotate(a);fn();c.restore()}
function hex(c,x,y,r,a=0,f){poly(c,Array.from({length:6},(_,i)=>[x+r*Math.cos(i*pi/3+a),y+r*Math.sin(i*pi/3+a)]),f||steel(c,y-r,r*2),'#cadce3')}
function wood(c,x,y,w,h){rect(c,x,y,w,h,grad(c,0,y,0,h,['#ddbc8b','#b58e58','#957549']),'#ebc998');for(let i=1;i<5;i++)curve(c,[[x,y+h*i/5],[x+w*.25,y+h*i/5-3],[x+w*.65,y+h*i/5+3],[x+w,y+h*i/5]],'#8f724d',.6)}
function block(c,x,y,w,h){rect(c,x,y,w,h,steel(c,y,h),'#d8e6e9');poly(c,[[x,y],[x+10,y-8],[x+w+10,y-8],[x+w,y]],'#bacbd1','#e2f0f3');poly(c,[[x+w,y],[x+w+10,y-8],[x+w+10,y+h-8],[x+w,y+h]],'#627883','#98aeb7')}
function PCB(c,x,y,w,h){box(c,x,y,w,h,4,'#285d4f','#99cf9c');for(let j=0;j<4;j++){line(c,x+8,y+12+j*12,x+w*.53,y+12+j*12,'#ba9b57',1);circle(c,x+8,y+12+j*12,2.4,'#e5bf75');circle(c,x+w-9,y+12+j*12,2.4,'#e5bf75')}box(c,x+w*.52,y+13,26,34,2,'#192a31','#8c9aa1')}
function ruler(c,x,y,w,h,max=30){rect(c,x,y,w,h,steel(c,y,h),'#effaff');for(let i=0;i<=max;i++){const xx=x+i*w/max;line(c,xx,y,xx,y+(i%5===0?13:7),'#293b45',.75);if(i%5===0)label(c,String(i),xx,y+19,'#233842',7)}}
function screen(c,x,y,w,h,text,unit=''){box(c,x,y,w,h,5,'#b3c9b0','#435948');label(c,String(text),x+w/2,y+h/2,'#203d30',Math.min(21,h*.57),'center',true);if(unit)label(c,unit,x+w-5,y+h-6,'#293b36',8,'right')}
function ring(c,x,y,r,inner,fill){circle(c,x,y,r,fill||steel(c,y-r,2*r),'#d9e8ef');circle(c,x,y,inner,'#21323b','#607783')}
function shaft(c,x,y,w,h=10){rect(c,x,y-h/2,w,h,steel(c,y-h/2,h),'#bcced6')}
function cable(c,x,y,a,b,f='#e6a14a',w=6){line(c,x,y,a,b,'#1b2c32',w+2);line(c,x,y,a,b,f,w);line(c,x,y-1,a,b-1,'#f1c985',.8)}
function tooth(c,x,y,w,h,n){let pts=[[x,y],[x+w,y],[x+w,y+h]];for(let i=n-1;i>=0;i--)pts.push([x+(i+.5)*w/n,y+h+5],[x+i*w/n,y+h]);poly(c,pts,steel(c,y,h),'#c9dae1')}
const one=(v,...a)=>a.includes(v);
function profile(c,x,y,v,r=19,a=0,cut=true){rotate(c,x,y,a,()=>{let f=cut?'#25313a':'#dce7ec';if(one(v,'hex','precision'))hex(c,0,0,r*.8,0,f);else if(one(v,'torx','security')){let pts=Array.from({length:24},(_,i)=>{let t=i*pi/12,q=i%4===0?r*.8:i%4===2?r*.48:r*.69;return[q*Math.cos(t),q*Math.sin(t)]});poly(c,pts,f,'#b2c4cd');if(v==='security')circle(c,0,0,r*.2,cut?'#bcccce':'#263943')}else if(one(v,'ph','pz')){if(v==='pz')rotate(c,0,0,pi/4,()=>{rect(c,-r*.55,-2,r*1.1,4,f);rect(c,-2,-r*.55,4,r*1.1,f)});rect(c,-r*.8,-r*.15,r*1.6,r*.3,f);rect(c,-r*.15,-r*.8,r*.3,r*1.6,f)}else rect(c,-r*.8,-r*.14,r*1.6,r*.28,f)})}
function drive(c,v,p,m){
 let a=p*(m.max===80?80*pi/180:pi*.7);
 if(one(v,'holder','magnet','extension','angleadapter')){shaft(c,72,97,103,13);box(c,64,78,100,38,8,rubber(c,78,38),'#7294a2');if(v==='angleadapter'){box(c,145,78,37,42,6,steel(c,78,42),'#b5c8cf');shaft(c,160,119,15,66);rotate(c,167,119,pi/2,()=>shaft(c,0,0,36,12));circle(c,163,97,14,'#5e7682','#c3d8e2');for(let i=0;i<8;i++)rotate(c,163,97,i*pi/4+p*1.6,()=>rect(c,-2,-17,4,6,'#e1e9ed'));arc(c,167,119,23,-pi/2,-pi/2+p*2.7,K.cyan,2);arrow(c,201,146,201,106)}else{box(c,147,81,v==='extension'?119:60,31,5,steel(c,81,31),'#d2dee4');let x=lerp(300,v==='extension'?258:198,p);shaft(c,x,96,64,12);poly(c,[[x+64,90],[x+83,96],[x+64,102]],steel(c,90,12),'#d9e5e9');arrow(c,300,65,215,65);if(v==='magnet'){arc(c,203,96,27,-.8,.8,K.cyan,1.4);arc(c,202,96,36,-.65,.65,K.cyan,1)}}return}
 let x=lerp(40,76,Math.min(p*3,1)),ph=one(v,'slot','hex','torx','security','ph','pz')?v:'slot';box(c,x,77,v==='precision'?72:103,36,13,one(v,'vdescrew')?amber(c,77,36):rubber(c,77,36),'#839eaa');
 for(let i=0;i<5;i++)line(c,x+13,83+i*5,x+62,83+i*5,'#77909c80',1.2);
 shaft(c,x+94,95,78,8);poly(c,[[x+168,90],[x+184,92],[x+184,98],[x+168,100]],steel(c,90,10),'#c9d9e1');
 block(c,269,82,52,25);circle(c,266,95,8,steel(c,87,16),'#e6f3f5');line(c,265,77,265,112,K.cyan,1,[3,3]);
 circle(c,332,58,27,steel(c,31,54),'#e8f3f7');profile(c,332,58,ph,21,a);label(c,'Kopprofiel',332,24,K.cyan,10);
 arc(c,119,95,31,-1.7,-1.7+a,K.cyan,2);arrow(c,127,64,143,72,K.cyan);
 if(v==='ratchet'||v==='impact'){circle(c,164,95,15,'#596b76','#bbcbd3');for(let i=0;i<9;i++)rotate(c,164,95,i*2*pi/9+a,()=>rect(c,-2,-18,4,5,'#b8cbd3'));label(c,v==='ratchet'?'Palmechanisme':'Draaipuls',160,140)}
}
function jaw(c,v,p,m){
 if(v==='crowbar'){wood(c,107,117,185,20);line(c,224,113,224,94,'#cdd8dd',5);rect(c,216,93,16,5,steel(c,93,5));rotate(c,222,115,-p*.44,()=>{poly(c,[[-128,-28],[0,-9],[29,-4],[23,7],[0,2],[-130,-18]],steel(c,-30,37),'#b7cad5')});arrow(c,240,96,240,68);return}
 let d=lerp(28,5,p),a=lerp(.30,.055,p),round=one(v,'round','pincer','puller','cable','pump','bolt','vdecombo'),snip=one(v,'side','vdeside','cable','bolt'),narrow=one(v,'vdeneedle','circlip');
 if(v==='circlip'){ring(c,286,95,24+p*8,17+p*8,steel(c,64,60));rect(c,257,89,13,12,'#293b45');circle(c,268,83,3,'#26343b');circle(c,268,107,3,'#26343b')}
 else if(snip)cable(c,281,70,281,120,'#bf965d',10);else if(v==='round'){curve(c,[[267,60],[289,72],[270,97+p*15],[296,107]],'#e4b578',4)}else if(one(v,'pincer','puller')){wood(c,267,116,75,15);shaft(c,282,106,4,25);rect(c,276,101,17,5,steel(c,101,5))}else hex(c,290,95,18,0);
 for(let t of [-1,1]){rotate(c,202,95,t*a,()=>{poly(c,[[-125,t*13],[-29,t*5],[0,t*8],[55,t*(narrow?4:6)],[76,t*(round?12:5)],[76,t*1],[35,t*0],[0,t*4],[-28,t*15],[-123,t*26]],steel(c,-26,52),'#cfdee5');box(c,-128,t===1?10:-28,96,18,8,one(v,'vdecombo','vdeside','vdeneedle')?amber(c,t===1?10:-28,18):rubber(c,t===1?10:-28,18),'#839ba9');if(round&&!snip)for(let i=0;i<5;i++)line(c,39+i*5,t*2,39+i*5,t*7,'#35454d',1)})}
 circle(c,202,95,11,steel(c,84,22),'#465964');circle(c,202,95,3,'#687d88');
 if(v==='pump'){for(let i=0;i<4;i++)circle(c,184+i*7,95,3,'#30434c');label(c,'verstelbaar draaipunt',182,135)}
 if(v==='lock')line(c,76,118,116,138,'#d7e2e8',5);
 arrow(c,305,45,305,71);arrow(c,305,145,305,119);label(c,snip?'snijkanten':'bekken',342,95,K.cyan,9);
}
function wrench(c,v,p,m){
 let q=(m.variant==='torque'?p*.65:p*pi/3),x=245,y=94;hex(c,x,y,23,q*.65);
 rotate(c,x,y,q-pi*.07,()=>{let tube=one(v,'tube','tapkey','basin'),closed=!one(v,'gland');if(tube){box(c,-25,-25,50,50,9,steel(c,-25,50),'#dbe6ea');hex(c,0,0,18,0,'#2b3940');shaft(c,-159,0,135,12)}else{poly(c,[[-160,-9],[-27,-12],[-12,-20],[0,-30],[20,-26],[31,-11],[31,11],[20,26],[0,30],[-12,20],[-27,12],[-160,9]],steel(c,-30,60),'#d6e5ea');hex(c,0,0,21,0,'#24363e');hex(c,0,0,16,0,steel(c,-20,40));if(v==='gland')rect(c,18,-20,24,40,'#293b46');if(v==='combination'){ring(c,-160,0,15,10,steel(c,-15,30));rect(c,-180,-7,15,14,'#293b46')}}if(v==='torque'){box(c,-171,-14,93,28,8,rubber(c,-14,28),'#9bb2bf');for(let i=0;i<8;i++)line(c,-162+i*7,-5,-162+i*7,5,'#aec1c9',.7)}});arc(c,x,y,42,-pi+.15,-pi+.15+q,K.cyan);label(c,v==='torque'?'Oefenschaal: '+Math.round(p*60)+' Nm':'Draai om de moer-as',200,151,v==='torque'&&p>=.67?K.amber:K.cyan,12,'center',true);
}
function clampView(c,v,p,m){
 if(v==='corner'){wood(c,116,55,30,95);wood(c,146,120,125,30);rect(c,100,145,195,9,steel(c,145,9));rect(c,96,46,9,108,steel(c,46,108));let n=lerp(294,268,p);rect(c,n,111,12,43,steel(c,111,43));shaft(c,n+12,132,49,8);arrow(c,315,94,270,94);return}
 block(c,157,89,69,34);let x=lerp(314,226,p);rect(c,69,137,264,12,steel(c,137,12),'#d6e4e9');
 if(v==='spring'){for(let s of [-1,1])rotate(c,192,129,s*lerp(.45,.1,p),()=>{box(c,s===1?0:-17,-75,17,105,6,rubber(c,-75,105),'#b6c6d0')});circle(c,192,129,12,steel(c,117,24));return}
 box(c,128,63,29,75,5,steel(c,63,75),'#d9e6ea');box(c,x,63,29,75,5,steel(c,63,75),'#d9e6ea');shaft(c,x+29,103,47,10);
 if(v!=='quick'){for(let i=0;i<8;i++)line(c,x+32+i*5,98,x+35+i*5,108,'#516873',1);line(c,x+72,82,x+72,124,'#ccdce3',5);circle(c,x+72,82,4,'#7c909c');circle(c,x+72,124,4,'#7c909c')}else box(c,x+17,95,40,47,8,rubber(c,95,47),'#a7bac5');
 arrow(c,318,51,234,51);label(c,'werkstuk',193,78,K.cyan,10);label(c,p>.96?'Bekken sluiten aan':'Klemkracht illustratief',193,162,p>.96?K.green:K.dim);
}
function cut(c,v,p,m){
 if(one(v,'sheath','cableknife','netcut')){cable(c,60,106,328,106,'#416c9d',25);for(let i=0;i<4;i++)line(c,190,96+i*6,327,96+i*6,['#f6d29a','#6eb496','#6b9fdf','#e59975'][i],3);box(c,60,93,lerp(268,129,p),26,5,'#416c9d','#8cadcd');line(c,192,88,192,122,K.cyan,1,[3,3]);if(v==='netcut'){line(c,186,61,195,102,steel(c,70,70),10);line(c,218,61,195,109,steel(c,70,70),10)}else{rotate(c,194,88,-.3,()=>{box(c,-9,-50,17,35,5,rubber(c,-50,35),'#8fa6b1');poly(c,[[-7,-15],[8,-15],[0,8]],steel(c,-15,23),'#dbe8ed')})}label(c,'Mantel en geleiders afzonderlijk zichtbaar',200,147,K.cyan);return}
 if(one(v,'knife','snap','scraper','paintscraper','putty','woodchisel','gouge','plane','blockplane')){wood(c,57,116,286,26);let x=lerp(76,258,p);if(one(v,'plane','blockplane')){box(c,x-36,90,92,27,4,steel(c,90,27),'#d5e0e5');box(c,x-17,64,37,27,6,rubber(c,64,27),'#78919d');poly(c,[[x+12,75],[x+22,75],[x+5,118],[x-3,118]],steel(c,75,43),'#bcced6')}else{rotate(c,x,113,-.46,()=>{box(c,-105,-10,69,20,7,rubber(c,-10,20),'#adbdc5');poly(c,[[-37,-7],[7,-5],[18,0],[7,5],[-37,7]],steel(c,-7,14),'#dce9ef');if(v==='snap')for(let j=0;j<4;j++)line(c,-29+j*8,-6,-25+j*8,6,'#4c646f',1)})}line(c,67,115,x,115,K.amber,2);arrow(c,65,153,338,153);return}
 if(one(v,'scissors','tin','sheetmetal','nipper','tilecutter')){let y=lerp(59,115,p);block(c,112,111,181,13);if(v==='tilecutter'){line(c,77,71,324,71,'#a6bdc7',7);let x=lerp(87,301,p);line(c,x,71,x,103,'#b7c8ce',7);circle(c,x,107,6,steel(c,101,12),'#e6f1f5');line(c,114,111,x,111,K.amber,2)}else{rotate(c,202,101,lerp(-.36,-.03,p),()=>{poly(c,[[-127,-19],[-21,-9],[0,-5],[94,-3],[95,3],[0,8],[-127,0]],steel(c,-19,27),'#c9dbe4');box(c,-130,-25,93,24,9,rubber(c,-25,24),'#8ca5b0')});rotate(c,202,101,lerp(.32,.02,p),()=>{poly(c,[[-127,0],[-21,9],[0,5],[94,3],[95,-3],[0,-8],[-127,19]],steel(c,-19,38),'#c9dbe4');box(c,-130,1,93,24,9,rubber(c,1,24),'#8ca5b0')});circle(c,202,101,8,steel(c,93,16));line(c,202,111,285,111,K.cyan,1,[3,3])}return}
 if(one(v,'file','rasp','woodfile','sandblock','flatfile','roundfile','halffile','trianglefile','needlefile')){block(c,120,116,168,18);let x=lerp(36,119,p);box(c,x,83,72,24,8,rubber(c,83,24),'#77939f');if(v==='sandblock'){box(c,x+70,86,120,29,4,'#ad8f64','#debb8c')}else{let h=v==='needlefile'?8:v==='roundfile'?12:20;box(c,x+70,115-h,166,h,3,steel(c,115-h,h),'#bfcdd4');for(let i=0;i<28;i++)line(c,x+75+i*5,116-h,x+81+i*5,114,'#485c67',.8);if(v==='rasp')for(let i=0;i<17;i++)circle(c,x+77+i*9,108,1.9,'#354c56')}if(one(v,'roundfile','halffile','trianglefile')){circle(c,334,62,20,'#20343d','#a9c5d3');if(v==='trianglefile')poly(c,[[334,45],[317,76],[351,76]],steel(c,45,31));else if(v==='halffile'){c.beginPath();c.arc(334,65,16,pi,2*pi);c.closePath();c.fillStyle=steel(c,49,16);c.fill()}else circle(c,334,62,14,steel(c,48,28));label(c,'Doorsnede',334,34,K.cyan,9)}arrow(c,80,150,304,150);return}
 wood(c,123,116,173,25);let x=lerp(44,100,p),small=one(v,'hacksaw','junior','fret'),narrow=one(v,'keyhole','fret');if(small){c.strokeStyle='#8c9faa';c.lineWidth=9;c.beginPath();c.moveTo(x+25,107);c.lineTo(x+25,57);c.lineTo(x+239,57);c.lineTo(x+239,108);c.stroke();tooth(c,x+25,101,214,11,32)}else if(narrow)poly(c,[[x+60,85],[x+238,109],[x+238,113],[x+60,113]],steel(c,85,28),'#dcebf0');else{tooth(c,x+55,67,188,43,25);if(v==='backsaw')rect(c,x+55,63,188,7,'#334c58','#c3d6e0')}box(c,x,80,60,31,8,rubber(c,80,31),'#91a7b3');line(c,208,117,208,141,K.cyan,1,[3,3]);arrow(c,120,151,287,151);
}
function strike(c,v,p,m){
 wood(c,92,125,216,21);let hit=lerp(51,109,p),x=185;let isTool=one(v,'nailset','drift','punch','chisel');if(isTool){poly(c,[[193,70],[207,70],[205,112],[v==='chisel'?211:200,124],[v==='chisel'?188:200,124],[195,112]],steel(c,70,54),'#dce9ee');if(v==='drift'){block(c,162,117,76,19);rect(c,197,117,6,19,'#1b2b35');shaft(c,197,128+p*10,6,5)}hit=lerp(31,56,p)}else{shaft(c,193,113+p*7,5,22);rect(c,187,110+p*7,17,5,steel(c,110,5))}
 rotate(c,x,hit,-.08*(1-p),()=>{box(c,-9,-6,144,14,6,grad(c,0,-6,0,14,['#c3a97a','#957148','#644d35']),'#d1b78e');let fill=v==='wood'?grad(c,0,-23,0,46,['#d8be8b','#9c744b']):v==='plastic'?grad(c,0,-23,0,46,['#f9dabb','#cbaa73','#e1bf8c']):steel(c,-23,46);box(c,-24,-23,48,46,5,fill,'#d7dce0');if(v==='steel')poly(c,[[24,-16],[48,-10],[49,10],[24,16]],steel(c,-16,32),'#c5d8e2')});arrow(c,100,57,100,114);label(c,isTool?'Slagstuk op oefenwerkstuk':'Slagvlak en werkstuk',200,155,K.cyan);
}
function measure(c,v,p,m,o){
 let val=o?.value??lerp(m.min,m.max,p);
 if(one(v,'bevel','protractor','digitalangle')){let a=val*pi/180,x=200,y=119;rect(c,74,y,250,10,steel(c,y,10),'#d5e5e9');if(v!=='bevel'){arc(c,x,y,80,pi,2*pi,'#cddce3',2);for(let d=0;d<=180;d+=10){let q=pi+d*pi/180;line(c,x+Math.cos(q)*70,y+Math.sin(q)*70,x+Math.cos(q)*80,y+Math.sin(q)*80,'#afc9d6');if(d%30===0)label(c,String(180-d),x+Math.cos(q)*59,y+Math.sin(q)*59,K.dim,8)}}rotate(c,x,y,-a,()=>{box(c,-9,-6,114,12,3,steel(c,-6,12),'#e2edf0')});circle(c,x,y,6,'#8a9eaa','#d4e4eb');if(v==='digitalangle')screen(c,269,43,84,33,Math.round(val)+'°');else label(c,Math.round(val)+'°',200,151,K.cyan,14,'center',true);return}
 if(v==='vernier'){let off=val*4.1;rect(c,63,75,278,15,steel(c,75,15),'#e1ecef');for(let i=0;i<=60;i++){let x=87+i*4.1;line(c,x,75,x,75+(i%10===0?10:5),'#283a43',.65);if(i%10===0)label(c,String(i/10),x,71,K.dim,8)}poly(c,[[66,74],[87,74],[87,127],[74,127],[74,98],[66,98]],steel(c,74,53),'#e1ecef');poly(c,[[74,74],[74,58],[87,43],[87,74]],steel(c,43,31),'#e1ecef');let x=87+off;poly(c,[[x,80],[x+56,80],[x+56,97],[x+13,97],[x+13,127],[x,127]],steel(c,80,47),'#dfebee');poly(c,[[x,75],[x,43],[x+13,58],[x+13,75]],steel(c,43,32),'#e1ecef');for(let i=0;i<=10;i++){line(c,x+i*3.69,81,x+i*3.69,88,'#243740',.75);if(i%5===0)label(c,String(i),x+i*3.69,93,'#243740',6.5)}label(c,'Nonius',x+28,107,K.cyan,10);line(c,87,137,x,137,K.cyan);label(c,val.toFixed(1).replace('.',',')+' mm · model',200,153,K.cyan,12,'center',true);return}
 if(v==='laser'){box(c,59,80,49,40,6,rubber(c,80,40),'#98b2bd');screen(c,67,86,34,17,val.toFixed(1));let x=118+p*218;line(c,108,100,x,100,K.red,1.4,[4,3]);rect(c,x,54,10,91,'#b4c5cd','#d5e3e7');circle(c,x,100,3,K.red);label(c,'referentievlak',x,153,K.cyan,10);return}
 wood(c,63,111,280,29);let len=lerp(4,269,p);if(v==='tape'){box(c,45,63,49,43,9,amber(c,63,43),'#f5d6a5');rect(c,91,85,len,19,'#e5ba55','#ffe099');for(let i=0;i<=100;i+=5){let xx=91+i*2.69;if(xx>91+len)break;line(c,xx,86,xx,96,'#373532',.9)}}else if(v==='fold'){let xx=62,yy=84;for(let i=0;i<5;i++){let z=clamp(p*5-i),a=(1-z)*(i%2?-1:1)*.8;rotate(c,xx,yy,a,()=>{rect(c,0,-8,55,16,'#e4d7a3','#796d4c');for(let j=0;j<10;j++)line(c,j*5,-8,j*5,-3,'#6c634b',.6);circle(c,1,0,3,'#9b7955')});xx+=53*Math.cos(a);yy+=53*Math.sin(a)}}else ruler(c,63,78,270,24,30);
 let end=63+len;line(c,63,74,63,141,K.cyan,1,[3,3]);line(c,end,74,end,141,K.cyan,1,[3,3]);label(c,Math.round(val)+m.unit,200,155,K.cyan,13,'center',true);
}
function mark(c,v,p,m,o){
 wood(c,74,49,252,95);let x=74+p*252;let y=98;
 if(v==='compass'){let r=15+p*70;arc(c,200,98,r,0,2*pi,K.cyan,1.3);line(c,200,98,200+r,98,'#dde4e7',3);line(c,200,98,200+r*.5,42,'#d4e4e9',5);line(c,200+r,98,200+r*.5,42,'#d4e4e9',5);circle(c,200+r*.5,42,6,steel(c,36,12));return}
 if(v==='plumb'){line(c,200,35,200,139,K.cyan,1,[4,3]);let xx=200+34*(1-p);line(c,200,35,xx,119,'#d4e7eb',1.4);poly(c,[[xx-13,109],[xx+13,109],[xx,142]],steel(c,109,33),'#dfe8eb');return}
 if(v==='laserlevel'){box(c,51,76,45,35,5,rubber(c,76,35),'#8ba9b7');line(c,97,94,320,94,K.red,1.5);line(c,98,94,320,94-29*(1-p),'#f0a08d',1,[4,3]);return}
 if(v==='chalk'){line(c,76,103,324,103,K.cyan,1,[4,3]);curve(c,[[76,103],[145,103-54*(1-p)],[254,103-54*(1-p)],[324,103]],'#ded4ae',2.4);if(p>.8)line(c,76,103,324,103,'#72b9e8',2);return}
 if(v==='gauge'){let yy=59+p*70;rect(c,67,45,13,104,steel(c,45,104));shaft(c,80,yy,90,9);circle(c,166,yy,2,K.black);line(c,80,yy,321,yy,K.cyan,1.5);return}
 if(v==='scribe')block(c,74,52,252,87);line(c,78,y,x,y,v==='scribe'?K.cyan:'#564d3d',1.6);rotate(c,x,y,-pi*.28,()=>{poly(c,[[-102,-6],[-10,-6],[0,0],[-10,6],[-102,6]],v==='pencil'?'#dca846':steel(c,-6,12),'#c7dce2');poly(c,[[-12,-5],[0,0],[-12,5]],'#d4b895')});arrow(c,80,153,320,153);
}
function machine(c,v,p,m){
 let a=p*2*pi;
 if(one(v,'circular','mitre','table','plunge','grinder','wallchaser')){wood(c,72,125,255,21);let x=v==='mitre'?200:lerp(150,235,p),y=v==='table'?133:90;if(v==='table'){rect(c,54,119,288,8,steel(c,119,8),'#d0e1e9');rect(c,76,108,253,8,'#748e9b','#bed0d9')}if(v==='plunge')rect(c,68,124,263,7,'#8ca9ba','#d1e4ee');rotate(c,x,y,a,()=>{circle(c,0,0,42,steel(c,-42,84),'#cfdee5');for(let i=0;i<32;i++)rotate(c,0,0,i*pi/16,()=>poly(c,[[39,-2],[46,0],[39,4]],'#cbdce2','#738b99'));circle(c,0,0,10,'#4e6774','#cadbe2');for(let i=0;i<3;i++)circle(c,23*Math.cos(i*2*pi/3),23*Math.sin(i*2*pi/3),3,'#6a8795')});c.beginPath();c.arc(x,y,49,pi,2*pi);c.closePath();c.fillStyle=rubber(c,y-49,49);c.fill();arc(c,x,y,49,pi,2*pi,'#aac4d0',1.2);if(v==='wallchaser')arc(c,x+12,y,42,.35,pi-.3,'#b2c4cd',3);box(c,x-31,y-57,63,16,6,amber(c,y-57,16),'#e7bd72');label(c,'Beschermkap / geleiding',200,156,K.amber);return}
 if(one(v,'jigsaw','recip','multi')){wood(c,77,122,250,23);let x=160+25*p;box(c,x-53,49,105,47,10,rubber(c,49,47),'#a2bdc9');box(c,x-24,33,59,25,8,'#637e8a','#aabfc8');if(v==='recip'){tooth(c,x+52,75+4*Math.sin(a),119,12,16)}else if(v==='multi'){rotate(c,x+43,95,.18*Math.sin(a),()=>tooth(c,0,-6,95,11,15))}else{rect(c,x-28,96,98,6,steel(c,96,6));let y=lerp(97,116,(Math.sin(a)+1)/2);tooth(c,x+10,y,6,24,4)}label(c,'Beweging van het hulpstuk (model)',200,157,K.cyan);return}
 if(one(v,'sheet','belt','orbital','delta','router','planer')){wood(c,64,125,270,20);let x=lerp(125,236,p);box(c,x-49,66,98,54,12,rubber(c,66,54),'#9db6c1');box(c,x-31,49,63,24,8,amber(c,49,24),'#e6b76a');if(v==='orbital'){ell(c,x+3*Math.sin(a),119,48,9,'#b38a58','#d9be8c')}else if(v==='delta')poly(c,[[x-46,119],[x+47,119],[x,139]],'#b69a72','#e9cfa3');else if(v==='belt'){box(c,x-57,107,114,19,7,'#a88051','#e7c89c');for(let i=0;i<8;i++)line(c,x-48+(i*14+p*14)%96,108,x-48+(i*14+p*14)%96,124,'#634f37',1)}else if(v==='router'){shaft(c,x-4,120,8,21);rect(c,x-60,119,120,5,steel(c,119,5))}else{rect(c,x-53,119,106,7,v==='planer'?steel(c,119,7):'#b7a079','#d8c29e');if(v==='planer')circle(c,x,121,7,steel(c,114,14),'#d0dee5')}arrow(c,75,154,325,154);return}
 if(v==='heat'){box(c,64,67,103,49,11,rubber(c,67,49),'#9ab2bf');box(c,86,111,30,40,8,'#384f5c','#869ea9');shaft(c,163,91,53,22);for(let i=0;i<5;i++){let yy=73+i*9;curve(c,[[218,yy],[241,yy-3],[260+p*30,yy+3],[288+p*23,yy]],i%2?'#ffcf91':'#f3a681',1.5)}return}
 if(v==='pillar'){rect(c,85,143,239,8,steel(c,143,8),'#d7e5ec');shaft(c,127,81,12,116);box(c,91,34,136,35,7,rubber(c,34,35),'#97b5c3');box(c,188,68,32,24,5,steel(c,68,24));let y=lerp(103,122,p);shaft(c,200,97,8,18);line(c,204,92,204,y,'#bfcdd5',7);block(c,157,126,91,17);arrow(c,246,79,246,y);return}
 block(c,305,85,35,42);let x=lerp(48,85,p*.35);box(c,x,65,112,54,11,rubber(c,65,54),'#9db7c4');box(c,x+16,107,38,43,9,'#354f5d','#91aebc');box(c,x+8,143,68,14,5,amber(c,143,14),'#dfbd80');box(c,x+105,78,40,28,5,steel(c,78,28),'#dbe6e9');for(let i=0;i<5;i++)line(c,x+110+i*6,80,x+110+i*6,104,'#49616b',1.3);
 shaft(c,x+145,92,100,one(v,'impactwrench')?16:9);if(one(v,'drill','hammerdrill','rotaryhammer','rotary')){for(let i=0;i<6;i++)line(c,x+151+i*14,87+3*Math.sin(a+i),x+158+i*14,97+3*Math.sin(a+i),'#3b525f',2)}else hex(c,290,92,15,a);
 if(one(v,'hammerdrill','rotaryhammer')){arrow(c,257,62,281,62);arrow(c,281,68,257,68)}else arc(c,268,92,20,-1.7,-1.7+a,K.cyan,1.3);label(c,'Afgeschermde demonstratie · geen echte bediening',200,164,K.amber,10);
}
function bit(c,v,p,m){
 let a=p*2*pi,x=54,y=96;
 if(v==='chuck'){box(c,80,62,150,68,9,steel(c,62,68),'#dce7eb');for(let i=0;i<9;i++)line(c,89+i*14,67,89+i*14,125,'#4b626e',1.6);shaft(c,238,96,92,12);let o=lerp(24,7,p);for(let t of [-1,1])poly(c,[[216,96+t*22],[251,96+t*o],[251,96+t*(o-7)],[216,96+t*14]],steel(c,70,53),'#c9dce4');return}
 if(v==='stop'){shaft(c,55,96,278,12);let xx=lerp(120,276,p);box(c,xx,78,27,36,5,steel(c,78,36),'#e3edf1');circle(c,xx+13,81,4,'#455b67');line(c,xx,123,333,123,K.cyan);label(c,'Aanslag op boorlichaam',213,143,K.cyan);return}
 if(one(v,'holesaw','box','diamond')){shaft(c,64,y,89,13);rect(c,150,57,120,78,steel(c,57,78),'#dce7ed');ell(c,150,96,17,39,steel(c,57,78),'#d5e4ec');ell(c,270,96,25,39,'#546d79','#d8e6eb');ell(c,271,96,19,31,'#1d303a','#a8c0ca');for(let i=0;i<10;i++){let q=i*pi/5+a;let xx=270+25*Math.cos(q),yy=96+39*Math.sin(q);box(c,xx-3,yy-3,8,6,1,i===0?K.cyan:v==='diamond'?'#d8c6a9':'#e0e9ed','#a9bcc5')}if(v!=='diamond'){shaft(c,151,96,151,6);poly(c,[[301,93],[312,96],[301,99]],'#dce8ed')}return}
 shaft(c,x,96,84,12);
 if(v==='step'){let xx=137;for(let i=0;i<6;i++){let r=26-i*3.4;rect(c,xx+i*25,96-r,25,2*r,steel(c,96-r,r*2),'#cadde4');ell(c,xx+i*25+25,96,4,r,steel(c,96-r,r*2),'#d9e7ea');line(c,xx+i*25,96+r*.65*Math.sin(a),xx+i*25+24,96+r*.65*Math.sin(a+.7),'#415b67',2.4)}poly(c,[[287,89],[306,96],[287,103]],steel(c,89,14));return}
 if(v==='countersink'){poly(c,[[137,91],[175,65],[195,65],[223,96],[195,127],[175,127],[137,101]],steel(c,65,62),'#dce9ec');for(let i=0;i<3;i++){let z=Math.sin(a+i*2*pi/3);line(c,178,96+22*z,223,96,'#3b5662',3)}return}
 if(one(v,'glass','tile')){poly(c,[[138,91],[231,91],[250,72],[302,96],[250,120],[231,101],[138,101]],steel(c,72,48),'#dce8ec');line(c,250,96+21*Math.sin(a),302,96,'#405764',2.1);return}
 let rr=v==='center'?10:v==='auger'?19:12,w=v==='center'?90:162;box(c,136,96-rr,w,rr*2,3,steel(c,96-rr,rr*2),'#d3e2e8');c.save();c.beginPath();c.rect(136,96-rr,w,rr*2);c.clip();for(let i=-1;i<9;i++){let xx=136+i*30+p*30;curve(c,[[xx-12,96-rr],[xx+12,82],[xx+15,110],[xx+30,96+rr]],'#3b5261',rr*.63);curve(c,[[xx-10,96-rr],[xx+14,82],[xx+17,110],[xx+32,96+rr]],'#a7bdc8',1.4)}c.restore();if(v==='masonry')poly(c,[[296,79],[314,96],[296,113],[292,105],[299,96],[292,87]],steel(c,79,34),'#e4f0f3');else if(v==='auger'){poly(c,[[297,88],[322,96],[297,104]],steel(c,88,16),'#e1ecef');for(let i=0;i<4;i++)line(c,299+i*5,94,303+i*5,98,'#566c77',1)}else poly(c,[[136+w,96-rr],[136+w+15,96],[136+w,96+rr]],steel(c,96-rr,rr*2),'#d9e7ec');label(c,'Snijkant en veranderende kijkhoek',200,150,K.cyan);
}
function join(c,v,p){
 if(v==='mitrebox'){wood(c,75,107,255,35);wood(c,75,62,255,26);line(c,128,62,169,88,'#364c56',3);line(c,232,62,191,88,'#364c56',3);rotate(c,180,105,-pi/4,()=>{tooth(c,-85,-34+p*27,170,28,20);box(c,-128,-29+p*27,48,24,6,rubber(c,-29,24),'#9bb2bf')});return}
 wood(c,64,60,117,84);wood(c,lerp(261,195,p),60,117,84);for(let i=0;i<2;i++){let y=82+i*38;ell(c,180,y,4,9,'#594e3c');shaft(c,180,y,24,8);if(v==='doweljig'){box(c,149,y-14,30,28,4,steel(c,y-14,28),'#cbdde6');circle(c,166,y,6,'#293943')}else poly(c,[[204,y-4],[211,y],[204,y+4]],steel(c,y-4,8))}arrow(c,298,151,183,151);
}
function thread(c,v,p){
 let male=one(v,'die','dieholder');if(male){shaft(c,66,95,257,27);for(let i=0;i<20;i++){let x=82+i*11;if(x>80+220*p)break;line(c,x,81,x+8,108,'#4d6572',2)}let x=lerp(294,125,p);ell(c,x,95,13,35,steel(c,60,70),'#dfecf2');ell(c,x,95,7,15,'#2c3e45');if(v==='dieholder'){line(c,x,60,x-60,39,'#a8c3d0',7);line(c,x,130,x+60,151,'#a8c3d0',7)}}else{block(c,203,68,117,64);rect(c,203,86,117,18,'#1e2c34');for(let i=0;i<10;i++)if(i<1+p*8)line(c,208+i*10,86,216+i*10,103,'#b3c9d4',1.4);let x=lerp(85,170,p);shaft(c,x,95,95,13);for(let i=0;i<9;i++)line(c,x+32+i*7,87,x+38+i*7,102,'#425d6a',1.6);if(v==='tapwrench'){line(c,x+17,45,x+17,142,'#c0d0da',7);box(c,x+5,84,24,22,4,steel(c,84,22),'#c3d7df')}}label(c,male?'Buitendraad':'Binnendraad · doorsnede',200,155,K.cyan);
}
function bend(c,v,p){
 if(v==='rivetnut'){block(c,186,61,24,80);rect(c,185,88,28,18,'#20343d');shaft(c,92,97,145,9);box(c,174,88,40,18,3,steel(c,88,18),'#d2e2e9');let n=lerp(32,12,p);poly(c,[[210,88],[210+n,88-13*p],[210+n,106+13*p],[210,106]],steel(c,75,45),'#d1e1ea');label(c,'Vorming achter de plaat',269,129,K.cyan);return}
 if(one(v,'pipecutter','plasticcut')){pipe(c,v,p);return}
 if(v==='sheetbend'){block(c,95,110,116,12);rotate(c,211,110,-p*pi/2,()=>rect(c,0,0,109,8,steel(c,0,8),'#dce5eb'));box(c,176,99,56,12,3,steel(c,99,12),'#d0e1e9');arrow(c,274,100,230,54);return}
 circle(c,206,100,44,steel(c,56,88),'#cadde5');ring(c,206,100,35,28,'#4f6a78');let a=p*pi/2;c.strokeStyle='#c48f57';c.lineWidth=15;c.beginPath();c.moveTo(64,144);c.lineTo(206,144);c.arc(206,100,44,pi/2,pi/2-a,true);let q=pi/2-a;c.lineTo(206+44*Math.cos(q)+83*Math.sin(q),100+44*Math.sin(q)-83*Math.cos(q));c.stroke();rotate(c,206,100,-a,()=>{box(c,-8,-8,155,15,7,rubber(c,-8,15),'#b2c9d2');circle(c,0,0,10,steel(c,-10,20))});label(c,'Vormrol ondersteunt de bocht',200,159,K.cyan);
}
function masonry(c,v,p){
 rect(c,55,127,290,22,'#697c83','#b3c4c7');let n=lerp(74,303,p);rect(c,63,110,Math.max(1,n-63),17,v==='grout'?'#d0c0ab':'#b8aa96','#e1d6c6');
 if(v==='notched'){for(let i=0;i<Math.floor(p*14);i++)poly(c,[[65+i*16,126],[71+i*16,108],[79+i*16,126]],'#a29580','#d7cbb7')}
 if(one(v,'joint','pointing')){for(let i=0;i<3;i++){rect(c,58+i*96,75,89,29,'#9b6150','#bf8f77');rect(c,107+i*96,108,48,19,'#9b6150','#bf8f77')}line(c,61,106,n,106,'#dfd5c6',5)}
 let x=n;rotate(c,x,109,-.15,()=>{if(v==='trowel'||v==='pointing')poly(c,[[-85,1],[58,-1],[-32,-17]],steel(c,-17,18),'#dce7eb');else rect(c,-76,-8,116,8,steel(c,-8,8),'#d5e3eb');if(v==='straightedge')rect(c,-85,-25,130,17,steel(c,-25,17),'#dce8eb');else{line(c,-25,-7,-13,-30,'#a9bdc6',7);box(c,-45,-39,70,15,6,rubber(c,-39,15),'#9bb4c1')}});arrow(c,73,157,328,157);
}
function coating(c,v,p){
 if(one(v,'caulk','hotglue','smooth')){line(c,55,125,345,125,'#a6bdc9',3);let x=lerp(105,286,p);line(c,65,121,x,121,'#e5e3d8',7);if(v==='smooth'){rotate(c,x,119,.4,()=>box(c,-25,-20,42,23,5,'#c5b99c','#f0e2c2'))}else{rotate(c,x,120,-.52,()=>{box(c,-118,-19,101,31,5,v==='caulk'?steel(c,-19,31):rubber(c,-19,31),'#bccdd6');poly(c,[[-18,-9],[0,0],[-18,9]],steel(c,-9,18),'#dbe7e9');box(c,-85,8,21,32,5,rubber(c,8,32),'#8da7b4');if(v==='caulk')shaft(c,-158,-3,40,6)})}return}
 if(v==='stir'){ell(c,200,133,78,20,'#526976','#a7c2cf');rect(c,122,77,156,56,'#738e98');ell(c,200,77,78,23,'#bfa36b','#d5c597');arc(c,200,77,52,p*2*pi,p*2*pi+4,'#e5cf9f',2);line(c,200+32*Math.cos(p*2*pi),77+13*Math.sin(p*2*pi),200,31,'#d7c6a0',9);return}
 if(v==='tray'){poly(c,[[79,49],[321,49],[343,147],[57,147]],'#516a7a','#b9d1df');rect(c,92,105,216,32,'#bca16e');for(let i=0;i<7;i++)line(c,92,57+i*6,308,57+i*6,'#8fa6b1',1.3);let y=lerp(121,66,p);box(c,150,y-11,100,22,8,'#d3bb8a','#e8d5ac');line(c,250,y,280,y-18,'#a7c2cd',5);return}
 rect(c,60,57,280,86,'#c4cdd0','#e1ebef');let x=lerp(84,309,p);rect(c,61,58,Math.max(1,x-60),84,'#69a0ac');if(v==='roller'){box(c,x-13,57,27,84,10,grad(c,x-13,57,27,0,['#abcbd1','#629fa8','#436f76']),'#bbd9df');curve(c,[[x,144],[x+30,156],[x+51,144],[x+63,125]],'#a5c2cf',5);box(c,x+51,110,26,37,8,rubber(c,110,37),'#99b6c3')}else{rotate(c,x,100,-pi/2,()=>{box(c,-16,-41,32,27,3,'#d5c8a9','#eef0df');rect(c,-18,-14,36,15,steel(c,-14,15),'#dce8ee');box(c,-7,0,14,49,6,rubber(c,0,49),'#91aebc')})}
}
function pipe(c,v,p){
 rect(c,79,72,242,48,grad(c,0,72,0,48,['#dbad7b','#a86b40','#d0a075','#734a33']),'#edc399');ell(c,321,96,13,24,'#c18957','#edcaa0');ell(c,323,96,8,17,'#24363e','#b67e51');
 if(v==='flare'){poly(c,[[345,84],[345,108],[321,96]],steel(c,84,24),'#dbe9ee');let x=lerp(361,324,p);rotate(c,x,96,pi,()=>shaft(c,-16,0,32,12));poly(c,[[301,72],[321,72-11*p],[321,120+11*p],[301,120]],'#c58b5d','#e3b58a');return}
 if(v==='deburr'){rotate(c,lerp(368,322,p),96,pi,()=>{shaft(c,-14,0,41,12);poly(c,[[27,-6],[36,-11],[40,0],[36,11],[27,6]],steel(c,-11,22),'#dbe5e9')});return}
 let x=206,a=lerp(28,4,p);
 if(v==='pipewrench'){rotate(c,x,96,-p*.5,()=>{box(c,-19,21,38,65,7,rubber(c,21,65),'#a1bcc7');poly(c,[[-31,-36],[31,-36],[31,-20],[-12,-20],[-12,27],[-31,27]],steel(c,-36,63),'#dce9ee');rect(c,-24,a,48,10,steel(c,a,10))});return}
 if(v==='press'){box(c,175,62,62,68,9,steel(c,62,68),'#e3dbc4');let q=lerp(17,1,p);arc(c,206-q,96,35,pi*.5,pi*1.5,steel(c,61,70),12);arc(c,206+q,96,35,-pi*.5,pi*.5,steel(c,61,70),12);line(c,206-q,61,206+q,61,K.cyan,1,[3,3]);line(c,206-q,131,206+q,131,K.cyan,1,[3,3])}else if(v==='plasticcut'){poly(c,[[167,50+a],[238,50+a],[206,82+a]],steel(c,50+a,32),'#d6e4ea');line(c,166,135,238,135,'#a9c1cb',9)}else{arc(c,206,96,43,pi*.22,pi*1.78,'#b9ccd4',12);circle(c,206,lerp(44,68,p),10,steel(c,45,24),'#d8e7ed');rect(c,195,131,22,23,steel(c,131,23));circle(c,206,154,14,steel(c,140,28))}
 arrow(c,x,44,x,68);label(c,'Oefenbuis / doorsnede',200,159,K.cyan);
}
function pull(c,v,p){
 c.strokeStyle='#95aeb9';c.lineWidth=22;c.beginPath();c.moveTo(53,128);c.lineTo(182,128);c.quadraticCurveTo(232,128,232,78);c.lineTo(232,58);c.lineTo(346,58);c.stroke();c.strokeStyle='#29404c';c.lineWidth=16;c.stroke();
 let stop=Math.floor(p*260);let pts=[];for(let i=0;i<=stop;i+=3){let x,y;if(i<122){x=57+i;y=128}else if(i<192){let a=(i-122)/70*pi/2;x=179+53*Math.sin(a);y=75+53*Math.cos(a)}else{x=232+(i-192);y=58}pts.push([x,y])}for(let i=1;i<pts.length;i++)line(c,...pts[i-1],...pts[i],v==='rods'?'#dfbc6d':'#7bc6c1',5);
 if(v==='sock'){let q=pts[pts.length-1]||[57,128];ell(c,q[0],q[1],14,7,'#89aeaa','#dbf3ee');for(let i=0;i<5;i++)line(c,q[0]-12+i*5,q[1]-5,q[0]-3+i*5,q[1]+5,'#355d5e',.7)}label(c,'Route door lege oefenleiding',200,153,K.cyan);
}
function inspect(c,v,p){
 if(v==='pcbholder'){PCB(c,123,71,150,76);rect(c,78,149,250,10,steel(c,149,10));let x=lerp(64,112,p);box(c,x,64,16,88,5,steel(c,64,88),'#d0e0e6');box(c,lerp(315,273,p),64,16,88,5,steel(c,64,88),'#d0e0e6');return}
 if(v==='camera'){rect(c,108,49,222,102,'#6d8794','#bbccd6');rect(c,122,61,195,77,'#20343e');let x=lerp(123,287,p);curve(c,[[55,147],[65,75],[114,77],[x,99]],'#cbd8db',5);box(c,x,91,22,17,5,rubber(c,91,17),'#b2c8d3');circle(c,x+17,99,4,'#70a6c1','#d2eefc');poly(c,[[x+22,92],[x+54,77],[x+54,121],[x+22,106]],'#a1d3e333');return}
 PCB(c,69,67,255,78);let x=lerp(120,250,p);if(v==='mirror'){rotate(c,x,88,-.65+p*1.1,()=>{shaft(c,-110,0,85,7);ell(c,0,0,29,25,grad(c,-29,-25,58,50,['#bedfe6','#4b7489','#e1eef2']),'#d6ecf3');line(c,-18,-11,11,15,'#d7f0f3',1)})}else{circle(c,x,96,44,'#192e38','#b6d3e1');circle(c,x,96,36,'#7ba69d','#d5e7ee');for(let i=0;i<5;i++){line(c,x-30,77+i*10,x-8,77+i*10,'#e3bf77',2);circle(c,x-28,77+i*10,3,'#f3d9a0')}box(c,x-7,71,24,51,2,'#20333b','#d9e3e7');if(v==='microscope'){box(c,x-9,38,18,23,4,steel(c,38,23),'#cddfe9');line(c,x+41,49,x+65,39,'#9bb2bf',7)}else line(c,x+39,127,x+86,151,'#bacfd8',9)}label(c,'Vergroot of indirect zicht',200,158,K.cyan);
}
function crimp(c,v,p){
 if(v==='stapler'){wood(c,82,120,240,26);let y=lerp(47,93,p);box(c,146,y,108,31,5,rubber(c,y,31),'#95b3c2');rect(c,165,y+28,70,9,steel(c,y+28,9));line(c,189,119,211,119,'#d6e4ec',2);line(c,189,119,189,128*p+119*(1-p),'#d6e4ec',2);line(c,211,119,211,128*p+119*(1-p),'#d6e4ec',2);return}
 cable(c,54,96,181,96,'#5478b3',19);for(let i=0;i<5;i++)line(c,162,88+i*4,274,88+i*4,'#d9a05f',2);
 let h=lerp(27,16,p);box(c,202,96-h/2,75,h,3,steel(c,96-h/2,h),'#dce7ed');if(v==='lug'){ring(c,288,96,15,7,steel(c,81,30));shaft(c,273,96,18,9)}let gap=lerp(47,h/2,p);
 for(let t of [-1,1]){let y=96+t*gap;poly(c,[[182,y+t*30],[297,y+t*30],[297,y],[276,y],[263,y+t*6],[217,y+t*6],[204,y],[182,y]],steel(c,Math.min(y,y+t*30),30),'#d9e6ef');box(c,182,t===-1?y-36:y+24,115,13,4,rubber(c,y-36,60),'#8faebc')}
 arrow(c,320,45,320,81);arrow(c,320,147,320,111);label(c,v==='ferrule'?'Huls over aders':'Klemdeel over geleider',136,151,K.cyan,10);
}
function meter(c,v,p,m,o){
 let val=o?.value??lerp(m.min,m.max,p);let units={multimeter:'V',clampmeter:'A',insulation:'MΩ',continuity:'Ω'},name={multimeter:'V DC · fictief',clampmeter:'A · fictief',continuity:'Contact · fictief',insulation:'MΩ · voorbeeld'}[v];
 box(c,110,45,142,107,9,amber(c,45,107),'#e9c07d');box(c,119,53,124,91,7,rubber(c,53,91),'#91aab8');let s=v==='continuity'?(p>.66?'0,2':'OL'):val.toFixed(v==='clampmeter'||v==='multimeter'?1:0).replace('.',',');screen(c,131,62,100,35,s,units[v]);circle(c,180,120,15,steel(c,105,30),'#b5cad5');line(c,180,120,180+12*Math.sin(p*pi),120-12*Math.cos(p*pi),'#243a45',3);circle(c,139,138,4,'#dc746a');circle(c,220,138,4,'#70858f');
 if(v==='clampmeter'){arc(c,181,47,26,0,2*pi,'#e3bd5c',10);circle(c,181,47,9,'#516cda','#b1c6e7');line(c,181,23,181,72,'#719ce1',5)}
 else if(v==='continuity'){let x=lerp(316,287,p);line(c,275,111,294,111,'#d8b073',5);line(c,x,111,340,111,'#d8b073',5);circle(c,294,111,4,p>.66?K.green:'#7b8d95');circle(c,x,111,4,p>.66?K.green:'#7b8d95')}
 else{label(c,'FICTIEF',308,83,K.amber,11,'center',true);label(c,'geen echte kring',308,101,K.dim,10)}
 label(c,name,200,163,K.cyan,12,'center',true);
}
function precision(c,v,p){
 PCB(c,79,91,242,58);let x=201,y=102;box(c,x-12,y-8,24,16,2,'#263941','#a9c5d1');for(let i=0;i<4;i++){rect(c,x-16+i*9,y-12,4,5,'#c7d7de');rect(c,x-16+i*9,y+7,4,5,'#c7d7de')}
 if(v==='helping'){rect(c,62,146,276,12,steel(c,146,12));line(c,90,145,90,53,'#bcced6',7);let xx=lerp(113,169,p);line(c,90,53,xx,92,'#bacdd7',6);box(c,xx-3,88,27,13,3,steel(c,88,13),'#dce7ed');return}
 let a=lerp(32,12,p);for(let t of [-1,1]){poly(c,[[x-9,36],[x+9,36],[x+t*a+4,85],[x+t*13,104],[x+t*10,104],[x+t*a-4,85]],v==='esdtweezer'?'#46616d':steel(c,36,68),'#bed3db')}if(v==='electronicspliers')circle(c,x,61,8,steel(c,53,16),'#637b88');arrow(c,150,83,179,93);arrow(c,250,83,222,93);
}
function solder(c,v,p){
 PCB(c,77,97,246,52);rect(c,182,109,40,17,'#c2a15f','#e3c88f');line(c,202,73,202,110,'#b9ccd5',4);let r=v==='wick'||v==='pump'?lerp(11,3,p):lerp(3,10,p);ell(c,202,113,r,r*.44,steel(c,107,12),'#d5e4eb');
 if(v==='wick'){rect(c,80,89,lerp(115,145,p),10,'#b48b58','#e5bd7c');for(let i=0;i<17;i++)line(c,84+i*7,90,89+i*7,98,'#71593f',.8)}
 else if(v==='pump'){box(c,190,39,23,lerp(53,38,p),7,rubber(c,39,53),'#a6bdc9');poly(c,[[194,91],[210,91],[202,109]],steel(c,91,18),'#dce8ee')}
 else if(v==='hotair'){box(c,181,39,40,39,9,rubber(c,39,39),'#8ba9b7');rect(c,191,77,20,16,steel(c,77,16));for(let i=0;i<4;i++)line(c,194+i*5,94,189+i*8,111,'#f2c08d',1,[2,3])}
 else{let y=lerp(50,103,p);rotate(c,202,y,-.55,()=>{box(c,-111,-12,65,24,8,rubber(c,-12,24),'#91acb9');shaft(c,-48,0,35,8);poly(c,[[-13,-4],[0,0],[-13,4]],steel(c,-4,8),'#cadce3')});if(v==='station'){box(c,268,42,71,47,6,rubber(c,42,47),'#a0bbc9');screen(c,278,50,51,24,'REG');label(c,'regeling',303,82,K.dim,9)}}
 label(c,'Doorsnede · alleen oefenmodel',200,158,K.amber);
}
function electronics(c,v,p,m,o){
 let val=o?.value??lerp(m.min,m.max,p);
 box(c,72,37,256,117,12,rubber(c,37,117),'#9bb9c8');box(c,86,48,228,78,5,'#162d33','#83a9b5');
 if(one(v,'scope','logic')){for(let i=0;i<=10;i++)line(c,89+i*22,51,89+i*22,123,'#476660',.65);for(let i=0;i<=4;i++)line(c,89,51+i*18,309,51+i*18,'#476660',.65);c.beginPath();c.strokeStyle='#8fe6ae';c.lineWidth=2;for(let i=0;i<=220;i++){let q=i/220;let y=v==='scope'?87+26*Math.sin(q*2*pi*(1+p*2)):87+(Math.sin(q*8*pi+p*2*pi)>0?-23:23);i?c.lineTo(90+i,y):c.moveTo(90+i,y)}c.stroke();if(v==='logic')line(c,90+p*220,51,90+p*220,123,K.amber,1,[3,3])}
 else if(v==='post'){label(c,['00','15','2B','A0'][Math.min(3,Math.floor(p*4))],200,86,'#ffb88a',34,'center',true);label(c,'FICTIEVE CODE · fabrikantafhankelijk',200,111,K.dim,9)}
 else if(v==='component'){label(c,'R',111,68,K.cyan,17);label(c,(100+Math.round(p*900))+' Ω',200,85,K.green,27,'center',true);label(c,'Voorbeeldweerstand',200,112,K.dim,10)}
 else if(v==='psutest'){label(c,'3,3 V   5 V   12 V',200,66,K.cyan,15);label(c,['—','5,0 V','12,0 V'][Math.min(2,Math.floor(p*3))],200,94,K.green,24,'center',true);label(c,'Voorbeeldwaarde zonder echte voeding',200,113,K.dim,10)}
 else{label(c,Number(val).toFixed(1).replace('.',',')+' V',200,81,K.green,29,'center',true);label(c,v==='supply'?'Fictieve labvoeding':'Fictieve USB-waarde',200,110,K.dim,10)}
 for(let i=0;i<4;i++)circle(c,118+i*55,140,6,steel(c,134,12),'#98b5bf');
}
function opening(c,v,p){
 box(c,64,69,268,75,10,'#344e5c','#b6c8d3');box(c,71,75,254,64,8,'#243744','#7698a9');let y=lerp(68,53,p);poly(c,[[64,69],[332,69],[332,y],[64,y]],'#aebfc6','#e4edf1');for(let i=0;i<4;i++){let x=105+i*54;poly(c,[[x,69],[x+10,69],[x+10,80-p*11],[x+5,84-p*12],[x,80-p*11]],'#90a7b3','#caddE6')}
 if(v==='suction'){ell(c,197,y-2,28,8,'#8e9ba8','#b9d1da');box(c,181,y-29,32,28,7,rubber(c,y-29,28),'#aac4cf');arrow(c,235,65,235,36)}else{let x=lerp(72,269,p);rotate(c,x,70,-.26,()=>{if(v==='pick')poly(c,[[-37,-5],[-11,-27],[12,0]],'#87b9d3','#bddcea');else{box(c,-78,-8,64,16,6,'#719cb0','#bcdce7');poly(c,[[-16,-8],[13,0],[-16,8]],'#719cb0','#bddce7')}});arrow(c,81,154,319,154)}
 label(c,'Clip en naad van lege oefenbehuizing',200,162,K.cyan,10);
}
function clean(c,v,p){
 if(v==='esdtest'){box(c,104,50,191,85,8,rubber(c,50,85),'#acc6d1');screen(c,120,62,159,38,p<.5?'TEST':'VOORBEELD');circle(c,147,116,7,p>.5?K.green:'#536e76');circle(c,200,116,7,'#536e76');circle(c,253,116,7,p<.5?K.amber:'#536e76');return}
 PCB(c,70,90,258,54);if(v==='retriever'){circle(c,220,116,9,steel(c,107,18),'#c7dce4');line(c,215,116,225,116,'#263943',2);let y=lerp(44,100,p);shaft(c,215,y-18,10,31);for(let t of [-1,1])line(c,220,y,220+t*lerp(25,11,p),116,'#d2dee4',4);return}
 if(v==='paste'){block(c,127,83,145,53);let x=lerp(138,252,p);rect(c,136,91,Math.max(3,x-135),36,'#a8aeb0','#d3d6d5');rotate(c,x,109,-pi/4,()=>{rect(c,-31,-10,47,20,'#b6d0dc','#e4f0f3');box(c,-83,-7,54,14,4,rubber(c,-7,14),'#92b1bf')});return}
 let x=lerp(74,303,p);for(let i=0;i<28;i++){let q=78+(i*47)%243;if(q>x)circle(c,q,95+(i*19)%39,1+(i%3)*.5,'#b9b2a1')};if(v==='brush'){rotate(c,x,104,-pi*.48,()=>{box(c,-100,-9,73,18,5,rubber(c,-9,18),'#b0c6d1');rect(c,-28,-10,14,20,steel(c,-10,20));for(let i=0;i<9;i++)line(c,-14,-9+i*2,8,-11+i*2.7,'#c6a674',1.2)})}else{rotate(c,x,91,.25,()=>{box(c,-85,-19,54,37,9,rubber(c,-19,37),'#93acb8');poly(c,[[-31,-8],[8,-3],[8,3],[-31,8]],steel(c,-8,16),'#c6dbe3');for(let i=0;i<4;i++)arrow(c,v==='extraction'?70:10,-10+i*7,v==='extraction'?10:70,-16+i*11,K.cyan)})}label(c,'Stofverplaatsing · model',200,159,K.cyan);
}
function network(c,v,p){
 if(one(v,'poe','certifier')){box(c,88,43,224,112,11,rubber(c,43,112),'#9ebccc');screen(c,104,55,192,55,v==='poe'?(p<.25?'LINK?':p<.75?'LINK':'PoE DEMO'):(p<.25?'GEREED':p<.75?'METING':'PASS*'));label(c,v==='poe'?'Fictieve indicator':'*Voorbeeldrapport, geen echte certificering',200,126,K.amber,10);for(let i=0;i<3;i++)circle(c,150+i*50,140,5,p>(i+1)/4?K.green:'#536c7a');return}
 if(v==='label'){box(c,68,46,109,100,9,rubber(c,46,100),'#a6c1ce');screen(c,81,58,82,25,'B-07');cable(c,188,109,339,109,'#6c9eb6',14);let x=lerp(178,254,p);rect(c,x,94,45,29,'#e4ece9','#c8d8dd');label(c,'B-07',x+22,109,'#243b43',11,'center',true);return}
 if(v==='lsa'){box(c,126,79,154,65,5,'#d7d9d3','#f0f1e7');for(let i=0;i<6;i++){let x=141+i*22;rect(c,x,85,10,28,'#6b8190','#bfcdd4');line(c,x+5,88,x+5,110,'#273b46',2)}cable(c,58,72,191,72,'#729ccf',7);let y=lerp(39,87,p);box(c,181,y-27,20,36,5,rubber(c,y-27,36),'#9bb5c3');shaft(c,185,y+8,12,13);line(c,191,72,191,lerp(72,110,p),'#7a9cd4',4);return}
 if(v==='tietool'){for(let i=0;i<4;i++)cable(c,69,78+i*10,330,78+i*10,['#829eae','#9bacb0','#708ba6','#bd9e75'][i],9);box(c,195,66,8,58,2,'#dce1d9','#f0f3ed');rect(c,200,62,13,12,'#bec9be');line(c,207,65,lerp(300,215,p),65,'#d6e0d9',5);return}
 for(let i=0;i<4;i++)cable(c,68,69+i*20,328,69+i*20,['#abd0d9','#dfb96e','#9abda7','#a8abae'][i],5);
 let y=lerp(69,129,p),x=v==='tone'?86:254;rotate(c,x,y,-pi/5,()=>{box(c,-46,-10,77,20,7,rubber(c,-10,20),'#a1bccb');poly(c,[[31,-5],[45,0],[31,5]],steel(c,-5,10),'#cbdde6')});for(let i=0;i<3;i++)arc(c,x+15,y,15+i*8,-.6,.6,Math.abs(y-109)<15?K.green:K.dim,1.3);label(c,'Signaalmodel op losse oefenkabel',200,155,K.cyan);
}
function fiber(c,v,p,m,o){
 if(v==='power'){box(c,106,43,188,109,10,rubber(c,43,109),'#95b5c5');let val=o?.value??lerp(-30,-5,p);screen(c,120,57,160,52,val.toFixed(0)+' dBm');label(c,'FICTIEVE WAARDE',200,121,K.amber,11,'center',true);label(c,'Geen actieve vezel',200,139,K.dim,10);return}
 if(v==='fusion'){box(c,75,53,250,99,10,rubber(c,53,99),'#9db8c6');box(c,89,66,222,68,5,'#1b303a','#7499a9');line(c,104,100,lerp(165,199,p),100,'#d5ebec',3);line(c,296,100,lerp(236,201,p),100,'#d5ebec',3);for(let i=0;i<2;i++)poly(c,[[187+i*26,83],[193+i*26,98],[187+i*26,106]],steel(c,83,23),'#b4d2df');label(c,'Uitlijning · sterk vergroot',200,76,K.cyan,10);return}
 cable(c,58,99,342,99,'#e8c98c',16);line(c,153,99,342,99,'#c4e7e5',3);
 if(v==='stripper'){box(c,58,90,lerp(284,96,p),18,5,'#e7c68e','#f2d8af');let x=158;for(let t of [-1,1])poly(c,[[x-22,99+t*lerp(37,13,p)],[x+22,99+t*lerp(37,13,p)],[x,99+t*5]],steel(c,62,74),'#d4e4eb')}
 else if(v==='cleaver'){box(c,124,64,145,70,7,rubber(c,64,70),'#9db6c3');line(c,133,99,266,99,'#d2eceb',3);let x=lerp(226,201,p);circle(c,x,79,12,steel(c,67,24),'#d7e8ee');line(c,x,91,x,99,'#d7e8ee',2);line(c,201,96,201,103,K.amber,1.3)}
 else{box(c,245,80,82,38,6,'#698fa2','#bdd8e4');ell(c,245,99,10,19,'#475f6e','#bad9e5');let x=lerp(100,239,p);box(c,x-43,87,43,24,5,rubber(c,87,24),'#a6c4d2');shaft(c,x,99,14,8)}
 label(c,'Vergroot doorsnedemodel · geen actieve vezel',200,159,K.amber,10);
}
function ppe(c,v,p){
 if(v==='lamp'){rect(c,62,124,276,22,'#647e88','#adc3ce');let x=lerp(99,286,p);poly(c,[[103,47],[x-75,124],[x+75,124]],'#e5d7a336');box(c,69,43,69,23,6,rubber(c,43,23),'#a8c0cc');line(c,103,43,103,27,'#c2d3dc',6);ell(c,x,124,75,13,'#c2b69077');return}
 if(v==='reel'){ring(c,200,91,50,37,'#dfad56');for(let i=0;i<7;i++)arc(c,200,91,36-i*3,0,2*pi,'#41535e',2.2);curve(c,[[232,116],[276,153],[290,121],[lerp(254,354,p),139]],'#dba552',5);circle(c,200,91,12,'#576d76','#bdd3dc');label(c,'Controleer belastbaarheid op typeplaatje',200,159,K.amber,10);return}
 if(v==='boots'){let x=lerp(75,177,p);poly(c,[[x,44],[x+48,44],[x+45,102],[x+117,109],[x+135,132],[x+131,143],[x-4,143],[x-8,125]],rubber(c,44,99),'#bccbd3');box(c,x-9,139,141,11,3,'#53646c','#a0b4be');arc(c,x+104,127,23,pi,2*pi,K.cyan,2);label(c,'Neusbescherming / zool',200,159,K.cyan);return}
 if(v==='gloves'){let x=lerp(112,164,p);poly(c,[[x,147],[x-6,106],[x-35,76],[x-26,67],[x-5,85],[x-8,46],[x+5,42],[x+13,78],[x+15,35],[x+28,35],[x+31,79],[x+42,42],[x+55,47],[x+49,88],[x+63,60],[x+75,67],[x+65,116],[x+51,147]],'#a8a993','#e0e1cd');rect(c,x,136,51,11,'#627b83');label(c,'Materiaal en taak moeten passen',200,159,K.cyan);return}
 ell(c,200,92,42,55,grad(c,158,37,84,110,['#caa38e','#e7c5a5','#987b6b']),'#e6c6b0');ell(c,187,86,6,4,'#33444c');ell(c,213,86,6,4,'#33444c');line(c,200,92,200,104,'#987663');line(c,189,116,211,116,'#8a6158',1.5);
 let y=lerp(32,82,p);
 if(v==='glasses'){for(let x of [180,220])box(c,x-18,y-12,36,24,7,'#8bc2e04d','#a9e3f6');line(c,198,y,202,y,'#b8e3f2',3);line(c,161,y,150,y-6,'#a9d8e9',3);line(c,239,y,250,y-6,'#a9d8e9',3)}
 else if(v==='shield'){box(c,147,y-39,106,100,12,'#82c4e04b','#b8e4f2');rect(c,150,y-37,100,9,'#738e9f')}
 else if(v==='ear'){arc(c,200,82,lerp(70,50,p),pi,2*pi,'#617e89',8);for(let t of [-1,1])box(c,200+t*lerp(69,49,p)-12,72,24,45,9,amber(c,72,45),'#f1d89e')}
 else if(v==='mask'){let yy=lerp(145,102,p);poly(c,[[163,yy-5],[200,yy-15],[237,yy-5],[229,yy+18],[200,yy+29],[171,yy+18]],'#d9dbd2','#f2f0e9');line(c,163,yy-5,150,83,'#d6e8ed',2);line(c,237,yy-5,250,83,'#d6e8ed',2)}
 label(c,'Pasvorm schematisch · volg gebruiksinstructie',200,161,K.amber,10);
}
function safety(c,v,p){
 let x=lerp(118,193,p);
 if(v==='firstaid'){box(c,x-67,53,134,93,9,'#3b876d','#cce6d7');box(c,x-26,44,52,15,4,'#263e3a','#b5d7ca');rect(c,x-7,74,14,49,'#f0f7ef');rect(c,x-24,91,48,15,'#f0f7ef')}
 else if(v==='eyewash'){box(c,x-26,62,52,79,8,'#bdd6cd','#e1f1ea');box(c,x-22,44,44,25,5,'#78a48e','#c3e3d3');rect(c,x-20,91,40,33,'#f3f5e9');label(c,'OOG',x,102,'#376859',9,'center',true);label(c,'SPOEL',x,114,'#376859',9,'center',true)}
 else if(v==='extinguisher'){box(c,x-29,63,58,85,14,grad(c,x-29,63,58,0,['#f1796d','#bd3d37','#842d2c']),'#f2a59c');box(c,x-13,48,26,15,3,'#9dacb3','#d8e5e9');line(c,x-13,50,x+28,42,'#bccdd5',5);curve(c,[[x+13,55],[x+62,53],[x+47,101],[x+64,115]],'#24333c',7);rect(c,x-20,85,40,33,'#eee8df');label(c,'ETIKET',x,102,'#7a342d',8,'center',true)}
 else{box(c,x-46,49,92,96,8,'#bd4942','#f6a196');rect(c,x-32,68,64,50,'#efe6d9');label(c,'BLUSDEKEN',x,91,'#a6443e',9,'center',true);line(c,x-18,145,x-18,155,'#e4d7ba',5);line(c,x+18,145,x+18,155,'#e4d7ba',5)}
 box(c,270,54,80,86,5,'#2d4d60','#aac8d7');label(c,'CONTROLE',310,65,K.cyan,10,'center',true);for(let i=0;i<3;i++){circle(c,282,84+i*18,p>(i+1)/4?5:3,p>(i+1)/4?K.green:'#5c7887');label(c,['locatie','toegang','etiket'][i],292,84+i*18,K.ink,9,'left')}label(c,'Herkennen en bereikbaar houden · geen inzettraining',200,164,K.amber,9.5);
}
const scenes={drive,jaw,wrench,clamp:clampView,cut,strike,measure,mark,machine,bit,join,thread,bend,masonry,coating,pipe,pull,inspect,crimp,meter,precision,solder,electronics,opening,clean,network,fiber,ppe,safety};
return{draw(canvas,m,p,o){let c=canvas.getContext('2d');if(!c||!m||!scenes[m.kind])return;let scale=canvas.width/400;c.setTransform(scale,0,0,scale,0,0);rect(c,0,0,400,190,grad(c,0,0,400,190,['#425661','#2b3c47','#192b34']));for(let i=0;i<230;i++){let x=(i*104.9)%400,y=(i*79.7)%190;line(c,x,y,x+2,y,'#a5bac509',.6)}label(c,m.name,200,13,K.ink,12,'center',true);line(c,16,24,384,24,'#8db4c34d');c.save();c.beginPath();c.rect(0,25,400,144);c.clip();scenes[m.kind](c,m.variant,clamp(p),m,o);c.restore();rect(c,0,169,400,21,'#192c36');label(c,m.detail,200,181,K.cyan,10.5,'center',true);}};
})();
