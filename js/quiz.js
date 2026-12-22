'use strict';
// Toetsruimte v29 — vaste indeling, afzonderlijke bladerbalken voor toetssoort en vakcategorie.
window.GereedschapQuiz=(()=>{
 const modes=[
  {id:'text',name:'Kennisvragen',short:'Kennisvragen',description:'Een afwisselende toets over de toepassing, veelgemaakte fouten en veiligheidsaanwijzingen.',photo:'ALG001'},
  {id:'photo',name:'Herkennen op afbeelding',short:'Herkennen',description:'Bekijk het afgebeelde gereedschap en kies de juiste benaming.',photo:'ALG008'},
  {id:'V1',name:'Toepassing',short:'Toepassing',description:'Herken waarvoor een gereedschap is bedoeld en kies de passende functie.',photo:'MET005'},
  {id:'V2',name:'Veelgemaakte fouten',short:'Fouten herkennen',description:'Herken de fout die bij het gereedschap in de Gereedschapswijzer wordt genoemd.',photo:'ALG047'},
  {id:'V3',name:'Veilig werken',short:'Veiligheid',description:'Herken de veiligheidsaanwijzing die de Gereedschapswijzer aan het gereedschap koppelt.',photo:'VEI001'},
  {id:'mphoto',name:'Materialen herkennen',short:'Materiaal herkennen',description:'Bekijk het materiaal en kies de juiste benaming.'},
  {id:'mchoice',name:'Materiaalkeuze',short:'Materiaalkeuze',description:'Kies welk materiaal bij een realistische werkvoorbereiding past.'}
 ];
 // Behoud de eerdere uitsluiting van lastig te onderscheiden of modelafhankelijke foto's.
 const photoExcluded=new Set('ALG004 ALG005 ALG006 ALG031 ALG032 BOR003 BOR004 BOR005 BOR006 BOR017 BOR018 BOR019 BOR020 BOR021 BOR022 BOR023 BOR024 BOR025 ELT008 ELT009 ELT010 ELT011 ELT017 ELT018 ELE005 ICT009 ICT014 ICT018 BOU013 INS013 NET012 NET013 NET014 NET015 NET016 NET017 VEI011 VEI012 VEI013'.split(' '));
 const GROUP_PAGE=5,MODE_PAGE=7,LENGTH=10;
 const materialDefs=[['bevestiging','Bevestiging'],['kabelbeheer','Kabelbeheer & buis'],['elektro','Elektro'],['netwerk','Netwerk'],['lijm','Lijm & kit'],['verbruik','Verbruik & onderhoud']];
 const materialMode=id=>id==='mphoto'||id==='mchoice';
 // Generieke schroeven en verpakkingen kunnen visueel niet betrouwbaar genoeg onderscheiden worden.
 const materialPhotoExcluded=new Set(['MAT001','MAT018']);
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const norm=x=>String(x??'').trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?;:]+$/,'');
 function unique(a){const seen=new Set();return a.filter(x=>{const k=norm(x);if(!k||seen.has(k))return false;seen.add(k);return true})}
 const pageCount=(n,size)=>Math.max(1,Math.ceil(n/size));
 const suffix=q=>q.id?.split('-').pop()||'';
 const action=(n,a,extra='')=>'<button type="button" data-qt="'+esc(a)+'" '+extra+'>'+esc(n)+'</button>';
 function arrow(a,dir,disabled,label){return action(dir==='left'?'‹':'›',a,'class="qt-arrow" aria-label="'+esc(label)+'" title="'+esc(label)+'" '+(disabled?'disabled':''))}
 const wired=new WeakSet(),sessions=new Map();
 let root=null,tools=[],toolCats=[],materials=[],matCats=[],questions=[],lookup=new Map(),callback={},active=false,category='',mode='text',gPage=0,mPage=0;
 const kind=()=>modes.find(m=>m.id===mode)||modes[0];
 const cats=()=>materialMode(mode)?matCats:toolCats;
 const categoryName=()=>cats().find(c=>c.id===category)?.naam||'Alle categorieën';
 const sessionKey=(cat=category,md=mode)=>cat+'|'+md;
 const current=()=>sessions.get(sessionKey())||null;
 const inCategory=t=>!category||t.categorie===category;
 const hasPhoto=t=>!!t&&!!window.toolPhotos?.[t.id];
 const photoPool=()=>tools.filter(t=>inCategory(t)&&hasPhoto(t)&&!photoExcluded.has(t.id));
 function questionPool(md=mode){
  if(md==='mphoto')return materials.filter(t=>inCategory(t)&&!materialPhotoExcluded.has(t.id)&&t.afbeelding?.bestand).map(t=>({gereedschap_id:t.id,antwoord:t.naam,vraag:'Welk materiaal zie je?',kind:'mphoto'}));
  if(md==='mchoice')return (window.GereedschapMateriaalVragen||[]).filter(q=>inCategory(lookup.get(q.materiaal_id)||{})&&lookup.has(q.materiaal_id)&&q.opties.every(id=>lookup.has(id))).map(q=>({gereedschap_id:q.materiaal_id,antwoord:lookup.get(q.materiaal_id).naam,vraag:q.vraag,kind:'mchoice',opties:q.opties}));
  if(md==='photo')return photoPool().map(t=>({gereedschap_id:t.id,antwoord:t.naam,vraag:'Welk gereedschap zie je?',kind:'photo'}));
  return questions.filter(q=>inCategory(lookup.get(q.gereedschap_id)||{})&&(md==='text'||suffix(q)===md)).map(q=>({...q,kind:suffix(q)}));
 }
 function photo(id,cls,anonymous=false){
  const t=lookup.get(id),p=window.toolPhotos?.[id];
  const material=t?.id?.startsWith('MAT'),mp=material?t.afbeelding:null;
  const aria=anonymous?(material?'Afbeelding van een te herkennen materiaal':'Afbeelding van een te herkennen gereedschap'):(t?.naam||'Gereedschap');
  if(mp?.bestand)return '<span class="'+cls+'" role="img" aria-label="'+esc(aria)+'" style="background-image:url(assets/materialen/'+esc(mp.bestand)+');background-size:300% 300%;background-position:'+(mp.kolom*50)+'% '+(mp.rij*50)+'%"></span>';
  return p?'<span class="'+cls+'" '+(cls==='qt-thumb-photo'?'aria-hidden="true"':'role="img" aria-label="'+esc(aria)+'"')+' style="background-image:url(assets/gereedschappen/'+esc(p.file)+');background-size:300% 300%;background-position:'+(p.col*50)+'% '+(p.row*50)+'%"></span>':'<img class="'+cls+' qt-mascot" src="assets/mascotte/maartin.png" alt="'+(cls==='qt-thumb-photo'?'':'mAArtin')+'">';
 }
 function options(q){
  let candidates=[];
  if(q.kind==='mchoice')return mix(q.opties.map(id=>lookup.get(id).naam));
  if(q.kind==='mphoto'){
   const t=lookup.get(q.gereedschap_id), names=materials.filter(x=>x.id!==t?.id&&!materialPhotoExcluded.has(x.id)&&x.afbeelding?.bestand);
   candidates=[...mix(names.filter(x=>x.categorie===t?.categorie).map(x=>x.naam)),...mix(names.map(x=>x.naam))];
  }else if(q.kind==='photo'){
   const t=lookup.get(q.gereedschap_id);
   const names=tools.filter(x=>x.id!==t?.id&&hasPhoto(x)&&!photoExcluded.has(x.id));
   candidates=[...mix(names.filter(x=>x.categorie===t?.categorie).map(x=>x.naam)),...mix(names.map(x=>x.naam))];
  }else{
   candidates=mix(questions.filter(x=>suffix(x)===q.kind&&x.gereedschap_id!==q.gereedschap_id).map(x=>x.antwoord));
   // Kies opties met vergelijkbare lengtes waar mogelijk, zodat de hoeveelheid tekst geen antwoordhint is.
   const len=String(q.antwoord).length,close=candidates.filter(x=>Math.abs(String(x).length-len)<=Math.max(24,len*.4)),rest=candidates.filter(x=>!close.includes(x));
   candidates=[...close,...rest];
  }
  return mix([q.antwoord,...unique(candidates).filter(x=>norm(x)!==norm(q.antwoord)).slice(0,3)]);
 }
 function start(){
  const bank=questionPool(),q=mix(bank).slice(0,LENGTH).map(x=>({...x,options:options(x)})).filter(x=>x.options.length===4);
  if(!q.length)return;
  sessions.set(sessionKey(),{q,i:0,score:0,chosen:null,finished:false});
  render();
 }
 function prompt(q){
  const name=lookup.get(q.gereedschap_id)?.naam||'dit gereedschap';
  if(q.kind==='photo')return 'Welk gereedschap zie je?';
  if(q.kind==='mphoto')return 'Welk materiaal zie je?';
  if(q.kind==='V2')return 'Welke veelgemaakte fout noemt de Gereedschapswijzer bij '+name+'?';
  if(q.kind==='V3')return 'Welke veiligheidsaanwijzing noemt de Gereedschapswijzer bij '+name+'?';
  return q.vraag;
 }
 function chooseMode(id){if(!modes.some(m=>m.id===id))return;if(materialMode(mode)!==materialMode(id)){category='';gPage=0}mode=id;mPage=Math.floor(modes.findIndex(x=>x.id===id)/MODE_PAGE);render()}
 function chooseCategory(id){
  if(id&&!cats().some(c=>c.id===id))return;
  category=id;if(id)gPage=Math.floor(cats().findIndex(c=>c.id===id)/GROUP_PAGE);
  render();
 }
 function bars(){
  const testButtons=modes.slice(mPage*MODE_PAGE,(mPage+1)*MODE_PAGE).map(m=>{
   const s=sessions.get(sessionKey(category,m.id));
   const state=s?.finished?' ✓':s?' · bezig':'';
   return '<button type="button" data-qt="mode:'+esc(m.id)+'" class="qt-thumb '+(m.id===mode?'on':'')+(materialMode(m.id)?' qt-material-mode':'')+'" aria-pressed="'+(m.id===mode)+'" title="'+esc(m.name+state)+'">'+'<span class="qt-thumb-label">'+esc(m.short+state)+'</span></button>';
  }).join('');
  const groups=cats().slice(gPage*GROUP_PAGE,(gPage+1)*GROUP_PAGE).map(c=>action(c.naam,'cat:'+c.id,'class="qt-group '+(category===c.id?'on':'')+'" aria-pressed="'+(category===c.id)+'" title="'+esc(c.naam)+'"')).join('');
  return '<div class="qt-thumbnails" aria-label="Toetssoorten">'+arrow('modeprev','left',mPage===0,'Vorige toetssoorten')+'<div class="qt-thumb-list" style="grid-template-columns:repeat('+Math.min(MODE_PAGE,modes.length-mPage*MODE_PAGE)+',minmax(0,1fr))">'+testButtons+'</div>'+arrow('modenext','right',mPage+1>=pageCount(modes.length,MODE_PAGE),'Volgende toetssoorten')+'</div><div class="qt-groups" aria-label="Toetscategorieën">'+action('Alle categorieën','all','class="qt-all '+(!category?'on':'')+'" aria-pressed="'+!category+'"')+arrow('groupprev','left',gPage===0,'Vorige categorieën')+'<div class="qt-group-list">'+groups+'</div>'+arrow('groupnext','right',gPage+1>=pageCount(cats().length,GROUP_PAGE),'Volgende categorieën')+'</div>';
 }
 function preview(){
  const m=kind(),n=questionPool().length,amount=Math.min(n,LENGTH),best=Number(callback.getBest?.(mode)||0);
  return '<div class="qt-top"><section class="qt-picture" aria-label="mAArtin"><img class="qt-mascot-big" src="assets/mascotte/maartin.png" alt="mAArtin"></section><section class="qt-description qt-preview"><div class="qt-title"><h2>Toetsruimte</h2><span class="qt-meta">Beste score: '+esc(best)+'%</span></div><h3>'+esc(m.name)+'</h3><p class="qt-category">'+esc(categoryName())+'</p><p class="qt-intro">'+esc(m.description)+'</p><div class="qt-available"><strong>'+amount+' vragen per oefentoets</strong><span>'+n+' beschikbare vragen</span></div><p class="qt-notice">'+(n?'Je krijgt direct feedback. Dit is een oefentoets, geen officiële beoordeling.':'Geen geschikte vragen voor deze combinatie. Kies een andere categorie of toetssoort.')+'</p><div class="qt-actions">'+action('▶ Start oefentoets','start','class="primary" '+(!n?'disabled':''))+'</div></section></div>';
 }
 function progress(s){
  const answered=s.finished?s.q.length:s.i+(s.chosen!==null?1:0);
  return '<div class="qt-score"><span>Score: '+s.score+' / '+s.q.length+'</span><span>'+answered+' / '+s.q.length+'</span></div><progress class="qt-progress" value="'+answered+'" max="'+s.q.length+'" aria-label="Beantwoorde vragen"></progress>';
 }
 function question(s){
  const q=s.q[s.i],answered=s.chosen!==null,correct=answered&&s.chosen===q.antwoord;
  const answers=q.options.map((a,i)=>{
   let cls=answered?(a===q.antwoord?'right':a===s.chosen?'wrong':''):'';
   return '<button type="button" class="qt-answer '+cls+'" data-qt="answer:'+i+'" '+(answered?'disabled':'')+'>'+((q.kind==='photo'||q.kind==='mphoto')?'<span class="qt-answer-letter">'+String.fromCharCode(65+i)+'</span>':'')+'<span class="qt-answer-text">'+esc(a)+'</span></button>';
  }).join('');
  const feedback=answered?(correct?'Goed!':'Niet goed. Het verwachte antwoord is groen.')+(q.kind==='V3'?' Andere veiligheidsregels kunnen ook gelden.':''):'Kies één antwoord.';
  return '<div class="qt-top"><section class="qt-picture" aria-label="Afbeelding en score">'+(q.kind==='mchoice'&&!answered?'<img class="qt-large-photo qt-mascot" src="assets/mascotte/maartin.png" alt="mAArtin">':photo(q.gereedschap_id,'qt-large-photo',q.kind==='photo'||q.kind==='mphoto'))+progress(s)+'<div class="qt-picture-action">'+action(s.i===s.q.length-1?'Bekijk resultaat ›':'Volgende ›','next','class="primary" '+(!answered?'disabled':''))+'</div></section><section class="qt-description qt-question-panel"><div class="qt-title"><h2>Vraag '+(s.i+1)+' / '+s.q.length+'</h2><span class="qt-meta">'+esc(categoryName()+' · '+kind().short)+'</span></div><p class="qt-question">'+esc(prompt(q))+'</p><div class="qt-answers" aria-label="Antwoordmogelijkheden">'+answers+'</div><div class="qt-feedback-row"><p class="qt-feedback '+(answered?(correct?'good':'bad'):'')+'" role="status">'+esc(feedback)+'</p></div></section></div>';
 }
 function result(s){
  const pct=Math.round(s.score*100/s.q.length);
  return '<div class="qt-top"><section class="qt-picture qt-result-picture" aria-label="Toetsresultaat"><div class="qt-result-score"><strong>'+pct+'%</strong><span>'+s.score+' / '+s.q.length+' goed</span></div>'+progress(s)+'</section><section class="qt-description qt-result"><div class="qt-title"><h2>Resultaat</h2><span class="qt-meta">'+esc(kind().name)+'</span></div><p class="qt-category">'+esc(categoryName())+'</p><h3>'+s.score+' van de '+s.q.length+' vragen correct</h3><p>Je hebt deze oefentoets afgerond.</p><div class="qt-available"><strong>Beste oefentoetsresultaat: '+esc(callback.getBest?.(mode)||0)+'%</strong></div><div class="qt-actions">'+action('Opnieuw oefenen','start','class="primary"')+action('Terug naar toetskeuze','overview')+'</div></section></div>';
 }
 function fit(){
  // Houd alle antwoorden leesbaar binnen de vaste werkruimte; uitzonderlijk lange tekst blijft eventueel binnen het eigen antwoordvak scrollbaar.
  const cards=root?.querySelectorAll?.('.qt-answer')||[];
  for(const card of cards){
   const t=card.querySelector('.qt-answer-text');if(!t)continue;
   t.style.fontSize='12.5px';
   for(let size=12.5;size>10.9&&t.scrollHeight>t.clientHeight+1;){size-=.3;t.style.fontSize=size.toFixed(1)+'px'}
  }
 }
 function render(){
  if(!active)return;
  gPage=Math.max(0,Math.min(gPage,pageCount(cats().length,GROUP_PAGE)-1));mPage=Math.max(0,Math.min(mPage,pageCount(modes.length,MODE_PAGE)-1));
  const s=current();root.innerHTML='<div class="qt-app">'+(s?(s.finished?result(s):question(s)):preview())+bars()+'</div>';fit();
 }
 function click(a){
  const [cmd,arg]=a.split(':');
  if(cmd==='mode'){chooseMode(arg);return}
  if(cmd==='cat'){chooseCategory(arg);return}
  if(cmd==='all'){chooseCategory('');return}
  if(cmd==='groupprev'&&gPage>0){gPage--;render();return}
  if(cmd==='groupnext'&&gPage+1<pageCount(cats().length,GROUP_PAGE)){gPage++;render();return}
  if(cmd==='modeprev'&&mPage>0){mPage--;render();return}
  if(cmd==='modenext'&&mPage+1<pageCount(modes.length,MODE_PAGE)){mPage++;render();return}
  if(cmd==='start'){start();return}
  if(cmd==='overview'){sessions.delete(sessionKey());render();return}
  const s=current();if(!s||s.finished)return;
  const q=s.q[s.i];
  if(cmd==='answer'&&s.chosen===null&&q.options[+arg]!==undefined){
   s.chosen=q.options[+arg];if(s.chosen===q.antwoord)s.score++;render();return;
  }
  if(cmd==='next'&&s.chosen!==null){
   if(s.i===s.q.length-1){s.finished=true;callback.onResult?.(Math.round(s.score*100/s.q.length),mode)}
   else{s.i++;s.chosen=null}
   render();
  }
 }
 function bind(el){
  if(wired.has(el))return;wired.add(el);
  el.addEventListener('click',e=>{if(!active)return;const b=e.target.closest('[data-qt]');if(!b||b.disabled)return;click(b.dataset.qt)});
 }
 return{mount(el,all,categories,bank,cb,stock=[]){root=el;tools=all;toolCats=categories;materials=stock;matCats=materialDefs.filter(([id])=>materials.some(t=>t.categorie===id)).map(([id,naam])=>({id,naam}));questions=bank;lookup=new Map([...tools,...materials].map(t=>[t.id,t]));callback=cb||{};active=true;bind(root);render()},leave(){active=false}};
})();
