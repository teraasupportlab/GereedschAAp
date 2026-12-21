'use strict';
// Werkbank v12: selecteer het passendste gereedschap. Geen reparatie- of meetsimulatie.
window.GereedschapBench=(()=>{
 const orders=window.WerkordersData, areas=[...new Set(orders.map(o=>o.area))];
 const key='gereedschaap.gereedschapskeuze.v12';
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function read(){try{const x=JSON.parse(localStorage.getItem(key));if(x&&typeof x.records==='object'&&x.records)return x}catch{}return {records:{}}}
 const db=read(), wired=new WeakSet();
 let root=null,lookup=new Map(),active=false,area=areas[0],session=null;
 const persist=()=>{try{localStorage.setItem(key,JSON.stringify(db))}catch{}};
 const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const name=id=>lookup.get(id)?.naam||id;
 const action=(n,a,extra='')=>'<button data-wk="'+esc(a)+'" '+extra+'>'+esc(n)+'</button>';
 function photo(id){
  const p=window.toolPhotos?.[id];
  return p?'<span class="wk-tool-photo" aria-hidden="true" style="background-image:url(assets/gereedschappen/'+esc(p.file)+');background-size:300% 300%;background-position:'+(p.col*50)+'% '+(p.row*50)+'%"></span>':'<span class="wk-tool-photo wk-missing" aria-hidden="true">Geen foto</span>';
 }
 function scene(o){
  if(!o.scene)return '';
  const [sheet,i]=o.scene;
  return '<div class="wk-scene" role="img" aria-label="Illustratie van het type werkstuk" style="background-image:url(assets/achtergronden/werkorders-'+sheet+'.png);background-size:300% 200%;background-position:'+(i%3)*50+'% '+Math.floor(i/3)*100+'%"></div>';
 }
 function groupOrders(){return orders.filter(o=>o.area===area)}
 function stat(o){const r=db.records[o.id];return r?.correct?['Correct','correct']:r?.revealed?['Bekeken','viewed']:r?.tries?['Geoefend','viewed']:['Open','open']}
 function summary(){
  const records=orders.map(o=>db.records[o.id]||{});
  return {correct:records.filter(r=>r.correct).length,first:records.filter(r=>r.firstCorrect).length,practiced:records.filter(r=>r.tries||r.revealed).length,total:orders.length};
 }
 function list(){
  const group=groupOrders(), solved=group.filter(o=>db.records[o.id]?.correct).length,s=summary();
  root.innerHTML='<div class="wk-app"><div class="wk-header"><div><h2>Werkbank · gereedschapskeuze</h2><p>Kies bij iedere werkorder het passende gereedschap.</p></div><label class="wk-filter">Vakgebied<select id="wk-area" aria-label="Vakgebied">'+areas.map(a=>'<option '+(a===area?'selected':'')+'>'+esc(a)+'</option>').join('')+'</select></label></div><div class="wk-list"><div class="wk-row wk-list-head"><span>Werkorder</span><span>Werkzaamheden / object</span><span>Status</span></div>'+group.map(o=>{const [state,c]=stat(o);return '<button class="wk-row wk-order" data-wk="open:'+o.id+'"><span class="wk-id">'+o.id+'</span><span class="wk-order-info"><strong>'+esc(o.title)+'</strong><small>'+esc(o.client)+'</small></span><span class="wk-status '+c+'">'+state+'</span></button>'}).join('')+'</div><div class="wk-list-bottom"><span>'+solved+' / '+group.length+' correct in dit vakgebied · totaal '+s.correct+' / '+orders.length+'</span>'+action('Volgende vakgebied','next-area')+'</div></div>';
 }
 function start(id){
  const o=orders.find(o=>o.id===id);if(!o)return;
  area=o.area;session={id,options:mix([o.answer,...o.alternatives]),selected:null,phase:'choose',hint:false,tries:0,help:false,message:''};render();
 }
 function record(o,correct,revealed=false){
  const prev=db.records[o.id]||{tries:0,correct:false,firstCorrect:false,revealed:false};
  const firstEver=!prev.tries&&!prev.revealed;
  db.records[o.id]={tries:(prev.tries||0)+(revealed?0:1),correct:!!(prev.correct||correct),firstCorrect:!!(prev.firstCorrect||(firstEver&&correct&&!session.help)),revealed:!!(prev.revealed||revealed)};
  persist();
 }
 function current(){return orders.find(o=>o.id===session?.id)}
 function task(){
  const o=current(),s=session, finished=s.phase==='correct'||s.phase==='revealed';
  const lines=finished?(s.phase==='correct'?'Juiste keuze: ':'Het passende gereedschap is: ')+name(o.answer)+'. '+o.why:s.message|| (s.hint?'mAArtin: '+o.hint:'Kies één gereedschap en klik op Controleer.');
  const feedbackClass=finished?'good':s.message?'retry':s.hint?'hint':'';
  root.innerHTML='<div class="wk-app wk-task"><div class="wk-header wk-task-head"><div class="wk-title">'+action('← Werkorders','list','class="wk-back"')+'<div><h2>'+esc(o.title)+'</h2><p>'+o.id+' · '+esc(o.area)+' · '+esc(o.client)+'</p></div></div><span class="wk-position">'+(groupOrders().findIndex(x=>x.id===o.id)+1)+' / '+groupOrders().length+'</span></div><div class="wk-grid"><section class="wk-ticket"><h3>Werkorder</h3><p>'+esc(o.task)+'</p>'+scene(o)+'</section><section class="wk-pick" aria-label="Kies gereedschap"><h3>Beschikbaar gereedschap</h3><div class="wk-tools">'+s.options.map(id=>{
   const selected=s.selected===id, correct=finished&&id===o.answer, wrong=s.phase==='wrong'&&selected;
   return '<button class="wk-tool '+(correct?'right':wrong?'wrong':selected?'picked':'')+'" data-wk="pick:'+id+'" aria-pressed="'+(selected||correct)+'" '+(finished?'disabled':'')+'>'+photo(id)+'<span>'+esc(name(id))+'</span></button>';
  }).join('')+'</div></section></div><div class="wk-actions">'+(finished?action('Volgende werkorder →','next','class="primary"')+action('Opnieuw kiezen','redo'):action('Controleer','check','class="primary" '+(!s.selected||s.phase==='wrong'?'disabled':''))+action('mAArtin hint','hint',s.hint?'disabled':'')+action('Toon antwoord','reveal',s.tries?'':'disabled'))+'<span class="wk-selected">'+(s.selected?'Geselecteerd: '+esc(name(s.selected)):'Nog geen keuze')+'</span></div><div class="wk-feedback '+feedbackClass+'" role="status">'+esc(lines)+'</div></div>';
 }
 function render(){if(!active)return;session?task():list()}
 function click(a){
  const [cmd,arg]=a.split(':');if(cmd==='open'){start(arg);return}
  if(cmd==='next-area'){area=areas[(areas.indexOf(area)+1)%areas.length];render();return}
  if(cmd==='list'){session=null;render();return}
  if(!session)return;
  const o=current(),s=session;
  if(cmd==='redo'){start(o.id);return}
  if(cmd==='next'){
   const i=groupOrders().findIndex(x=>x.id===o.id);
   if(i+1<groupOrders().length)start(groupOrders()[i+1].id);else{session=null;render()}
   return;
  }
  if(s.phase==='correct'||s.phase==='revealed')return;
  if(cmd==='pick'&&s.options.includes(arg)){s.selected=arg;s.phase='choose';s.message='';render();return}
  if(cmd==='hint'){s.help=true;s.hint=true;s.message='';render();return}
  if(cmd==='reveal'&&s.tries){s.help=true;record(o,false,true);s.phase='revealed';render();return}
  if(cmd==='check'&&s.phase==='choose'&&s.selected){
   s.tries++;const correct=s.selected===o.answer;record(o,correct);
   if(correct)s.phase='correct';else{s.phase='wrong';s.message='Nog niet passend. '+o.hint+' Kies opnieuw.'}
   render();
  }
 }
 function bind(el){
  if(wired.has(el))return;wired.add(el);
  el.addEventListener('click',e=>{if(!active)return;const b=e.target.closest('[data-wk]');if(!b||b.disabled)return;click(b.dataset.wk)});
  el.addEventListener('change',e=>{if(active&&!session&&e.target.id==='wk-area'&&areas.includes(e.target.value)){area=e.target.value;render()}});
 }
 return {mount(el,tools){root=el;lookup=new Map(tools.map(t=>[t.id,t]));active=true;bind(root);render()},leave(){active=false;session=null},summary,count:orders.length};
})();
