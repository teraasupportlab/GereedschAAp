'use strict';
// Werkbank v24: kies de werkorder én de oplossing direct in dezelfde vaste werkruimte.
window.GereedschapBench=(()=>{
 const orders=window.WerkordersData, areas=[...new Set(orders.map(o=>o.area))];
 const areaLabels={'ICT-support':'ICT-support','Netwerkbeheer':'Netwerkbeheer','Elektro & elektronica':'Elektro & elektronica','Algemeen gereedschap':'Algemeen','Metaal, hout & meten':'Metaal, hout & meten','Installatie & afwerking':'Installatie & afwerking'};
 const key='gereedschaap.gereedschapskeuze.v12',GROUP_PAGE=5,THUMB_PAGE=7;
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function read(){try{const x=JSON.parse(localStorage.getItem(key));if(x&&typeof x.records==='object'&&x.records)return x}catch{}return {records:{}}}
 const db=read(), wired=new WeakSet(), sessions=new Map(), byId=new Map(orders.map(o=>[o.id,o]));
 let root=null,lookup=new Map(),active=false,filter=areas[0],gPage=0,tPage=0,selected=orders[0]?.id;
 const persist=()=>{try{localStorage.setItem(key,JSON.stringify(db))}catch{}};
 const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const name=id=>lookup.get(id)?.naam||id;
 const action=(n,a,extra='')=>'<button type="button" data-wk="'+esc(a)+'" '+extra+'>'+esc(n)+'</button>';
 function arrow(a,dir,disabled,label){return action(dir==='left'?'‹':'›',a,'class="wk-arrow" aria-label="'+esc(label)+'" title="'+esc(label)+'" '+(disabled?'disabled':''))}
 const pool=()=>filter?orders.filter(o=>o.area===filter):orders;
 const pageCount=(n,size)=>Math.max(1,Math.ceil(n/size));
 function photo(id){
  const p=window.toolPhotos?.[id];
  return p?'<span class="wk-tool-photo" aria-hidden="true" style="background-image:url(assets/gereedschappen/'+esc(p.file)+');background-size:300% 300%;background-position:'+(p.col*50)+'% '+(p.row*50)+'%"></span>':'<span class="wk-tool-photo wk-missing" aria-hidden="true">Geen foto</span>';
 }
 function scene(o,small=false){
  const cls=small?'wk-thumb-photo':'wk-large-photo';
  if(o.scene){
   const [sheet,i]=o.scene;
   return '<span class="'+cls+'" '+(small?'aria-hidden="true"':'role="img" aria-label="Illustratie van het type werkstuk"')+' style="background-image:url(assets/achtergronden/werkorders-'+esc(sheet)+'.png);background-size:300% 200%;background-position:'+(i%3)*50+'% '+Math.floor(i/3)*100+'%"></span>';
  }
  // Geen foto van het juiste antwoord gebruiken als afbeelding voor een opdracht.
  return '<span class="'+cls+' wk-neutral-scene" '+(small?'aria-hidden="true"':'role="img" aria-label="Algemene werkplaatsillustratie"')+'></span>';
 }
 function stat(o){const r=db.records[o.id];return r?.correct?['Correct','correct']:r?.revealed?['Bekeken','viewed']:r?.tries?['Geoefend','viewed']:['Open','open']}
 function summary(){
  const records=orders.map(o=>db.records[o.id]||{});
  return {correct:records.filter(r=>r.correct).length,first:records.filter(r=>r.firstCorrect).length,practiced:records.filter(r=>r.tries||r.revealed).length,total:orders.length};
 }
 function newSession(o){const s={id:o.id,options:mix([o.answer,...o.alternatives]),selected:null,phase:'choose',hint:false,tries:0,help:false,message:''};sessions.set(o.id,s);return s}
 function getSession(o){return sessions.get(o.id)||newSession(o)}
 function record(o,s,correct,revealed=false){
  const prev=db.records[o.id]||{tries:0,correct:false,firstCorrect:false,revealed:false};
  const firstEver=!prev.tries&&!prev.revealed;
  db.records[o.id]={tries:(prev.tries||0)+(revealed?0:1),correct:!!(prev.correct||correct),firstCorrect:!!(prev.firstCorrect||(firstEver&&correct&&!s.help)),revealed:!!(prev.revealed||revealed)};
  persist();
 }
 function choose(id){
  const o=byId.get(id);if(!o||!pool().some(x=>x.id===id))return;
  selected=id;tPage=Math.floor(pool().findIndex(x=>x.id===id)/THUMB_PAGE);render();
 }
 function selectFilter(value){
  if(value!==''&&!areas.includes(value))return;
  filter=value;tPage=0;selected=pool()[0]?.id;
  if(value)gPage=Math.floor(areas.indexOf(value)/GROUP_PAGE);
  render();
 }
 function nextOrder(){
  const p=pool(),i=p.findIndex(x=>x.id===selected);
  if(i<p.length-1){choose(p[i+1].id);return}
  // Aan het einde van een geselecteerd vakgebied: ga naar het volgende vakgebied.
  if(filter&&areas.indexOf(filter)+1<areas.length)selectFilter(areas[areas.indexOf(filter)+1]);
 }
 function canNext(){const p=pool();return p.findIndex(x=>x.id===selected)<p.length-1||!!filter&&areas.indexOf(filter)<areas.length-1}
 function reasonLine(o,s){
  if(s.phase==='correct'||s.phase==='revealed')return (s.phase==='correct'?'Juiste keuze: ':'Het passende gereedschap is: ')+name(o.answer)+'. '+o.why;
  return s.message||(s.hint?'mAArtin: '+o.hint:'Kies één gereedschap en klik op Controleer.');
 }
 function toolsMarkup(o,s){
  const finished=s.phase==='correct'||s.phase==='revealed';
  return s.options.map(id=>{
   const isSelected=s.selected===id, correct=finished&&id===o.answer, wrong=s.phase==='wrong'&&isSelected;
   return '<button type="button" class="wk-tool '+(correct?'right':wrong?'wrong':isSelected?'picked':'')+'" data-wk="pick:'+esc(id)+'" aria-pressed="'+(isSelected||correct)+'" title="'+esc(name(id))+'" '+(finished?'disabled':'')+'>'+photo(id)+'<span class="wk-tool-label">'+esc(name(id))+'</span></button>';
  }).join('');
 }
 function orderBars(p){
  const pageItems=p.slice(tPage*THUMB_PAGE,(tPage+1)*THUMB_PAGE);
  const thumbs=pageItems.map(o=>{const [state,c]=stat(o);return '<button type="button" class="wk-thumb '+(o.id===selected?'on':'')+'" data-wk="open:'+esc(o.id)+'" aria-pressed="'+(o.id===selected)+'" title="'+esc(o.id+' · '+o.title+' · '+state)+'">'+scene(o,true)+'<span class="wk-thumb-id">'+esc(o.id)+(c==='correct'?' <span class="wk-thumb-done">✓</span>':c==='viewed'?' <span class="wk-thumb-seen">•</span>':'')+'</span><span class="wk-thumb-label">'+esc(o.title)+'</span></button>'}).join('');
  const groups=areas.slice(gPage*GROUP_PAGE,(gPage+1)*GROUP_PAGE).map((a,i)=>action(areaLabels[a]||a,'area:'+(gPage*GROUP_PAGE+i),'class="wk-group '+(filter===a?'on':'')+'" aria-pressed="'+(filter===a)+'" title="'+esc(a)+'"')).join('');
  return '<div class="wk-thumbnails" aria-label="Werkorders">'+arrow('thumbprev','left',tPage===0,'Vorige werkorders')+'<div class="wk-thumb-list">'+thumbs+'</div>'+arrow('thumbnext','right',tPage+1>=pageCount(p.length,THUMB_PAGE),'Volgende werkorders')+'</div><div class="wk-groups" aria-label="Vakgebieden">'+action('Alle werkorders','all','class="wk-all '+(!filter?'on':'')+'" aria-pressed="'+!filter+'"')+arrow('groupprev','left',gPage===0,'Vorige vakgebieden')+'<div class="wk-group-list">'+groups+'</div>'+arrow('groupnext','right',gPage+1>=pageCount(areas.length,GROUP_PAGE),'Volgende vakgebieden')+'</div>';
 }
 function fit(){
  // Alleen uitzonderlijk lange tekst binnen het eigen feedbackvak laten scrollen.
  // De werkplaats en beide balken behouden altijd hun vaste afmetingen.
  const box=root?.querySelector?.('.wk-feedback');
  if(!box)return;
  box.style.fontSize='12px';
  for(let size=12;size>10.9&&box.scrollHeight>box.clientHeight+1;){size-=.3;box.style.fontSize=size.toFixed(1)+'px'}
 }
 function render(){
  if(!active)return;
  const p=pool();tPage=Math.max(0,Math.min(tPage,pageCount(p.length,THUMB_PAGE)-1));gPage=Math.max(0,Math.min(gPage,pageCount(areas.length,GROUP_PAGE)-1));
  if(!p.some(o=>o.id===selected))selected=p[tPage*THUMB_PAGE]?.id||p[0]?.id;
  const o=byId.get(selected),s=getSession(o),finished=s.phase==='correct'||s.phase==='revealed',score=summary(),[status,kind]=stat(o);
  const feedbackClass=finished?'good':s.message?'retry':s.hint?'hint':'';
  const actions=finished?action('Volgende werkorder ›','next','class="primary" '+(!canNext()?'disabled':''))+action('Opnieuw kiezen','redo'):action('Controleer','check','class="primary" '+(!s.selected||s.phase==='wrong'?'disabled':''))+action('mAArtin hint','hint',s.hint?'disabled':'')+action('Toon antwoord','reveal',s.tries?'':'disabled');
  root.innerHTML='<div class="wk-app"><div class="wk-top"><section class="wk-picture" aria-label="Werkstuk">'+scene(o)+'<div class="wk-image-meta"><span class="wk-id">'+esc(o.id)+'</span><span class="wk-status '+kind+'">'+esc(status)+'</span></div><p class="wk-progress">'+score.correct+' / '+orders.length+' correct</p></section><section class="wk-description" aria-label="Werkorder en gereedschapskeuze"><div class="wk-title"><h2>'+esc(o.title)+'</h2><span class="wk-position">'+(p.findIndex(x=>x.id===o.id)+1)+' / '+p.length+'</span></div><p class="wk-client">'+esc(o.area)+' · '+esc(o.client)+'</p><p class="wk-task-text">'+esc(o.task)+'</p><div class="wk-tools" aria-label="Beschikbaar gereedschap">'+toolsMarkup(o,s)+'</div><div class="wk-feedback '+feedbackClass+'" role="status" tabindex="0">'+esc(reasonLine(o,s))+'</div><div class="wk-actions">'+actions+'</div></section></div>'+orderBars(p)+'</div>';
  fit();
 }
 function click(a){
  const [cmd,arg]=a.split(':');const p=pool();
  if(cmd==='open'){choose(arg);return}
  if(cmd==='all'){selectFilter('');return}
  if(cmd==='area'&&areas[+arg]){selectFilter(areas[+arg]);return}
  if(cmd==='groupprev'&&gPage>0){gPage--;render();return}
  if(cmd==='groupnext'&&gPage+1<pageCount(areas.length,GROUP_PAGE)){gPage++;render();return}
  if(cmd==='thumbprev'&&tPage>0){tPage--;selected=p[tPage*THUMB_PAGE].id;render();return}
  if(cmd==='thumbnext'&&tPage+1<pageCount(p.length,THUMB_PAGE)){tPage++;selected=p[tPage*THUMB_PAGE].id;render();return}
  const o=byId.get(selected);if(!o)return;const s=getSession(o);
  if(cmd==='redo'){newSession(o);render();return}
  if(cmd==='next'){nextOrder();return}
  if(s.phase==='correct'||s.phase==='revealed')return;
  if(cmd==='pick'&&s.options.includes(arg)){s.selected=arg;s.phase='choose';s.message='';render();return}
  if(cmd==='hint'){s.help=true;s.hint=true;s.message='';render();return}
  if(cmd==='reveal'&&s.tries){s.help=true;record(o,s,false,true);s.phase='revealed';render();return}
  if(cmd==='check'&&s.phase==='choose'&&s.selected){
   s.tries++;const correct=s.selected===o.answer;record(o,s,correct);
   if(correct)s.phase='correct';else{s.phase='wrong';s.message='Nog niet passend. '+o.hint+' Kies opnieuw.'}
   render();
  }
 }
 function bind(el){
  if(wired.has(el))return;wired.add(el);
  el.addEventListener('click',e=>{if(!active)return;const b=e.target.closest('[data-wk]');if(!b||b.disabled)return;click(b.dataset.wk)});
 }
 return {mount(el,tools){root=el;lookup=new Map(tools.map(t=>[t.id,t]));active=true;bind(root);render()},leave(){active=false},summary,count:orders.length};
})();
