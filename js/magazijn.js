'use strict';
// Magazijn: materiaal kiezen, één uitlegvlak en twee vaste bladerbalken.
window.GereedschapMagazijn=(()=>{
 const defs=[['bevestiging','Bevestiging'],['kabelbeheer','Kabelbeheer & buis'],['elektro','Elektro'],['netwerk','Netwerk'],['lijm','Lijm & kit'],['verbruik','Verbruik & onderhoud']];
 const N=7,C=5, pages=(n,s)=>Math.max(1,Math.ceil(n/s)),clamp=(i,n,s)=>Math.min(Math.max(0,i),pages(n,s)-1);
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const btn=(title,a,attrs='')=>'<button type="button" data-mg="'+esc(a)+'" '+attrs+'>'+esc(title)+'</button>';
 const arrow=(a,s,disabled,label)=>btn(s==='l'?'‹':'›',a,'class="mg-arrow" aria-label="'+esc(label)+'" title="'+esc(label)+'" '+(disabled?'disabled':''));
 let root,items=[],lookup=new Map(),active=false,category='bevestiging',gPage=0,tPage=0,selected='',query='';
 const wired=new WeakSet();
 const categories=()=>defs.filter(([id])=>items.some(i=>i.categorie===id));
 const pool=()=>items.filter(i=>(!category||i.categorie===category)&&norm([i.naam,i.omschrijving,i.toepassing,...(i.varianten||[])].join(' ')).includes(norm(query.trim())));
 const label=id=>defs.find(x=>x[0]===id)?.[1]||'Alle materialen';
 function photo(t,big){
  const cls=big?'mg-large-photo':'mg-thumb-photo', p=t?.afbeelding;
  if(p&&typeof p==='object'&&typeof p.bestand==='string'&&Number.isInteger(p.rij)&&Number.isInteger(p.kolom))return '<span class="'+cls+'" '+(big?'role="img" aria-label="'+esc(t.naam)+'"':'aria-hidden="true"')+' style="background-image:url(assets/materialen/'+esc(p.bestand)+');background-size:300% 300%;background-position:'+(p.kolom*50)+'% '+(p.rij*50)+'%"></span>';
  return '<span class="'+cls+' mg-placeholder">'+(big?'Afbeelding volgt':'—')+'</span>';
 }
 function toolNames(t){return (t.gereedschap_ids||[]).map(id=>lookup.get(id)?.naam).filter(Boolean).join(' · ')||'Afhankelijk van de toepassing.'}
 function description(t){
  if(!t)return '<div class="mg-title"><h2>Magazijn</h2>'+searchField()+'</div><p class="mg-empty-text">Geen materiaal gevonden. Kies een andere categorie of pas de zoekterm aan.</p>';
  const fields=[['Wat is het?',t.omschrijving],['Toepassing',t.toepassing],['Waar let je op bij de keuze?',t.keuze],['Varianten',(t.varianten||[]).join(' · ')],['Gereedschap',toolNames(t)],['Let op',t.aandachtspunt]];
  return '<div class="mg-title"><h2>'+esc(t.naam)+'</h2>'+searchField()+'</div><p class="mg-subtitle">'+esc(label(t.categorie))+'</p><div class="mg-copy" tabindex="0">'+fields.map(([n,v])=>'<p><strong>'+esc(n)+':</strong> '+esc(v||'Afhankelijk van de uitvoering.')+'</p>').join('')+'</div>';
 }
 function searchField(){return '<input type="search" data-mg-search aria-label="Zoek materiaal" placeholder="Zoek materiaal…" value="'+esc(query)+'">'}
 function render(focus){
  if(!active)return;
  const list=pool(),gs=categories();tPage=clamp(tPage,list.length,N);gPage=clamp(gPage,gs.length,C);
  const visible=list.slice(tPage*N,(tPage+1)*N);
  if(!visible.some(x=>x.id===selected))selected=visible[0]?.id||'';
  const t=visible.find(i=>i.id===selected);
  const thumbs=visible.map(i=>'<button type="button" data-mg="item:'+esc(i.id)+'" class="mg-thumb '+(i.id===selected?'on':'')+'" aria-pressed="'+(i.id===selected)+'" title="'+esc(i.naam)+'">'+photo(i,false)+'<span>'+esc(i.naam)+'</span></button>').join('');
  const catButtons=gs.slice(gPage*C,(gPage+1)*C).map(([id,name])=>btn(name,'cat:'+id,'class="mg-group '+(category===id?'on':'')+'" aria-pressed="'+(category===id)+'"')).join('');
  root.innerHTML='<div class="mg-app"><div class="mg-top"><section class="mg-picture" aria-label="Materiaalafbeelding">'+(t?photo(t,true):'<img class="mg-empty-photo" src="assets/mascotte/maartin.png" alt="mAArtin">')+'<span class="mg-picture-label">'+(t?'Illustratief productbeeld':'')+'</span></section><section class="mg-description" aria-label="Materiaalinformatie">'+description(t)+'</section></div>'+
   '<section class="mg-thumbnails" aria-label="Materialen">'+arrow('thumbprev','l',tPage===0,'Vorige materialen')+'<div class="mg-thumb-list">'+(thumbs||'<p class="mg-none">Geen materiaal gevonden.</p>')+'</div>'+arrow('thumbnext','r',tPage+1>=pages(list.length,N),'Volgende materialen')+'</section>'+
   '<section class="mg-groups" aria-label="Materiaalcategorieën">'+btn('Alle materialen','all','class="mg-all '+(!category?'on':'')+'" aria-pressed="'+!category+'"')+arrow('groupprev','l',gPage===0,'Vorige categorieën')+'<div class="mg-group-list">'+catButtons+'</div>'+arrow('groupnext','r',gPage+1>=pages(gs.length,C),'Volgende categorieën')+'</section></div>';
  const copy=root?.querySelector?.('.mg-copy');
  if(copy){for(let size=13;size>11.8&&copy.scrollHeight>copy.clientHeight+1;){size-=.3;copy.style.fontSize=size.toFixed(1)+'px'}}
  if(focus){const input=root?.querySelector?.('[data-mg-search]');if(input){input.focus();try{input.setSelectionRange(focus.start,focus.end)}catch{}}}
 }
 function choose(id){if(!categories().some(x=>x[0]===id)&&id!=='')return;category=id;tPage=0;selected='';query='';render()}
 function handle(a){
  const [cmd,arg]=a.split(':');if(!active)return;
  if(cmd==='item'){if(pool().some(i=>i.id===arg))selected=arg}
  if(cmd==='cat'){choose(arg);return}if(cmd==='all'){choose('');return}
  if(cmd==='thumbprev'&&tPage>0){tPage--;selected=''}
  if(cmd==='thumbnext'&&tPage+1<pages(pool().length,N)){tPage++;selected=''}
  if(cmd==='groupprev'&&gPage>0)gPage--;
  if(cmd==='groupnext'&&gPage+1<pages(categories().length,C))gPage++;
  render();
 }
 function bind(el){
  if(wired.has(el))return;wired.add(el);
  el.addEventListener('click',e=>{if(!active)return;const b=e.target.closest('[data-mg]');if(b&&!b.disabled)handle(b.dataset.mg)});
  el.addEventListener('input',e=>{if(active&&e.target.matches?.('[data-mg-search]')){query=e.target.value;category='';tPage=0;selected='';render({start:e.target.selectionStart,end:e.target.selectionEnd})}});
 }
 return{mount(el,materials,tools){root=el;items=materials;lookup=new Map(tools.map(t=>[t.id,t]));if(!categories().some(([id])=>id===category))category='';active=true;bind(root);render()},leave(){active=false}};
})();
