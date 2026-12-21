'use strict';
// Gereedschapswijzer v13: afbeelding en één tekstvak, met twee vaste navigatiebalken.
window.GereedschapWall=(()=>{
 const fields=[['Waarom','waarom'],['Wanneer','wanneer'],['Hoe','werkwijze'],['Veiligheid','veiligheid'],['Fouten','veelgemaakte_fouten'],['Onderhoud','onderhoud'],['Varianten','varianten']];
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const GROUP_PAGE=5, THUMB_PAGE=7;
 let root,tools=[],cats=[],map=new Map(),mode='type',gPage=0,tPage=0,groupId=null,selected=null,query='',active=false,callbacks={},speaking=false,utterance=null;
 const wired=new WeakSet();
 const groups=()=>mode==='type'?(window.GereedschapSoorten||[]).map(g=>({...g,items:g.ids.map(id=>map.get(id)).filter(Boolean)})):cats.map(g=>({id:g.id,label:g.naam,items:tools.filter(t=>t.categorie===g.id)}));
 const group=()=>groups().find(g=>g.id===groupId);
 const normalize=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const pool=()=>query.trim()?tools.filter(t=>normalize([t.naam,t.waarom,t.wanneer,...(t.alternatieve_namen||[])].join(' ')).includes(normalize(query.trim()))):group()?.items||[];
 const countPage=(n,s)=>Math.max(1,Math.ceil(n/s));
 const action=(n,a,extra='')=>'<button type="button" data-wall="'+esc(a)+'" '+extra+'>'+esc(n)+'</button>';
 function arrow(a,dir,disabled,label){return action(dir==='left'?'‹':'›',a,'class="wall-arrow" aria-label="'+esc(label)+'" title="'+esc(label)+'" '+(disabled?'disabled':''))}
 function photo(t,big){
  const p=window.toolPhotos?.[t.id],cls=big?'wall-large-photo':'wall-thumb-photo';
  if(p)return '<span class="'+cls+'" '+(big?'role="img" aria-label="'+esc(t.naam)+'"':'aria-hidden="true"')+' style="background-image:url(assets/gereedschappen/'+esc(p.file)+');background-size:300% 300%;background-position:'+(p.col*50)+'% '+(p.row*50)+'%"></span>';
  if(t.afbeelding&&t.afbeelding_status==='bestand')return '<img class="'+cls+'" src="'+esc(t.afbeelding)+'" alt="'+(big?esc(t.naam):'')+'">';
  return '<span class="'+cls+' wall-no-photo">Afbeelding volgt</span>';
 }
 function textValue(v,key){
  if(Array.isArray(v))return v.length?v.map((x,i)=>key==='werkwijze'?(i+1)+'. '+String(x):String(x)).join(key==='werkwijze'?' ':' · '):'Nog niet uitgewerkt.';
  return String(v||'Nog niet uitgewerkt.');
 }
 function isDone(id){return callbacks.isDone?.(id)||false}
 function stop(){
  if(utterance){utterance.onend=null;utterance.onerror=null}
  utterance=null;speaking=false;
  if('speechSynthesis' in window)window.speechSynthesis.cancel();
 }
 function fit(){
  // Geef de beschrijving zo veel mogelijk ruimte zonder het vaste scherm te laten scrollen.
  // Een uitzonderlijk lange tekst blijft volledig bereikbaar in het tekstvak zelf.
  const box=root?.querySelector?.('.wall-copy');if(!box)return;
  box.style.fontSize='13px';
  for(let size=13;size>11.8&&box.scrollHeight>box.clientHeight+1;){size-=.3;box.style.fontSize=size.toFixed(1)+'px'}
 }
 function render(){
  if(!active)return;
  const gs=groups(),ps=pool(),pages=countPage(ps.length,THUMB_PAGE),gp=countPage(gs.length,GROUP_PAGE);
  tPage=Math.max(0,Math.min(tPage,pages-1));gPage=Math.max(0,Math.min(gPage,gp-1));
  const t=selected?map.get(selected):null, display=gs.slice(gPage*GROUP_PAGE,(gPage+1)*GROUP_PAGE);
  const title=t?t.naam:query?'Zoekresultaten':group()?.label||'Gereedschapswijzer';
  const picture=t?photo(t,true):'<div class="wall-empty-photo"><img src="assets/mascotte/maartin.png" alt="mAArtin"></div>';
  const description=t?fields.map(([label,key])=>'<p><strong>'+esc(label)+':</strong> '+esc(textValue(t[key],key))+'</p>').join(''):'<p class="wall-instruction">'+(query?ps.length?'Klik op een thumbnail om het gereedschap te bekijken.':'Geen gereedschap gevonden. Pas je zoekterm aan.':'Kies een gereedschap uit de rij afbeeldingen hieronder.')+'</p>';
  const groupButtons=display.map(g=>action(g.label,'group:'+g.id,'class="wall-group '+(!query&&groupId===g.id?'on':'')+'" aria-pressed="'+(!query&&groupId===g.id)+'" title="'+esc(g.label)+'"')).join('');
  root.innerHTML='<div class="wall-app"><div class="wall-top"><div class="wall-picture">'+picture+'<div class="wall-picture-controls">'+(t?action(speaking?'Stop':'Lees voor',speaking?'stop':'speak','class="wall-read"')+action(isDone(t.id)?'✓ Bekeken':'Bekeken','done','class="wall-done" aria-pressed="'+isDone(t.id)+'"'):'')+'</div></div><section class="wall-description" aria-label="Volledige gereedschapsbeschrijving"><div class="wall-title"><h2>'+esc(title)+'</h2><input id="wall-search" type="search" aria-label="Zoek in alle gereedschappen" placeholder="Zoek gereedschap" value="'+esc(query)+'"></div><div class="wall-copy" tabindex="0">'+description+'</div></section></div><div class="wall-thumbnails" aria-label="Gereedschappen: '+esc(query?'Zoekresultaten':group()?.label||'')+'">'+arrow('thumbprev','left',tPage===0,'Vorige gereedschappen')+'<div class="wall-thumb-list">'+ps.slice(tPage*THUMB_PAGE,(tPage+1)*THUMB_PAGE).map(item=>'<button type="button" data-wall="tool:'+esc(item.id)+'" class="wall-thumb '+(selected===item.id?'on':'')+'" aria-pressed="'+(selected===item.id)+'" title="'+esc(item.naam)+'">'+photo(item,false)+'<span class="wall-thumb-label">'+esc(item.naam)+'</span></button>').join('')+(!ps.length?'<p class="wall-no-results">Geen gereedschappen gevonden.</p>':'')+'</div>'+arrow('thumbnext','right',tPage>=pages-1,'Volgende gereedschappen')+'</div><div class="wall-groups" aria-label="Gereedschapssoorten en categorieën">'+arrow('groupprev','left',gPage===0,'Vorige '+(mode==='type'?'soorten':'categorieën'))+action(mode==='type'?'Categorieën':'Soorten','toggle','class="wall-toggle" title="'+(mode==='type'?'Toon vakcategorieën':'Toon gereedschapssoorten')+'"')+'<div class="wall-group-list">'+groupButtons+'</div>'+arrow('groupnext','right',gPage>=gp-1,'Volgende '+(mode==='type'?'soorten':'categorieën'))+'</div></div>';
  fit();
 }
 function chooseGroup(id){const g=groups().find(x=>x.id===id);if(!g)return;stop();groupId=id;query='';tPage=0;selected=null;render()}
 function speak(){
  const t=map.get(selected);if(!t||!('speechSynthesis' in window))return;
  stop();const u=new SpeechSynthesisUtterance(t.naam+'. '+fields.map(([label,k])=>label+'. '+textValue(t[k],k)).join('. '));u.lang='nl-NL';const voice=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('nl'));if(voice)u.voice=voice;
  utterance=u;speaking=true;
  u.onend=u.onerror=()=>{if(utterance===u){utterance=null;speaking=false;if(active)render()}};
  window.speechSynthesis.speak(u);render();
 }
 function click(a){
  const [cmd,arg]=a.split(':');const ps=pool(),gs=groups();
  if(cmd==='tool'&&ps.some(t=>t.id===arg)){stop();selected=arg;render();return}
  if(cmd==='group'){chooseGroup(arg);return}
  if(cmd==='toggle'){stop();mode=mode==='type'?'category':'type';gPage=0;tPage=0;query='';selected=null;groupId=groups()[0]?.id||null;render();return}
  if(cmd==='groupprev'&&gPage>0)gPage--;
  if(cmd==='groupnext'&&gPage+1<countPage(gs.length,GROUP_PAGE))gPage++;
  if(cmd==='thumbprev'&&tPage>0)tPage--;
  if(cmd==='thumbnext'&&tPage+1<countPage(ps.length,THUMB_PAGE))tPage++;
  if(cmd==='done'&&selected)callbacks.markDone?.(selected);
  if(cmd==='speak'){speak();return}
  if(cmd==='stop')stop();
  render();
 }
 function bind(el){
  if(wired.has(el))return;wired.add(el);
  el.addEventListener('click',e=>{if(!active)return;const b=e.target.closest('[data-wall]');if(b&&!b.disabled)click(b.dataset.wall)});
  el.addEventListener('input',e=>{if(!active||e.target.id!=='wall-search')return;stop();query=e.target.value;tPage=0;selected=null;render();const i=root.querySelector?.('#wall-search');if(i){i.focus();try{i.setSelectionRange(query.length,query.length)}catch{}}});
 }
 return {mount(el,all,categories,cb){root=el;tools=all;cats=categories;map=new Map(tools.map(t=>[t.id,t]));callbacks=cb||{};active=true;mode='type';gPage=tPage=0;query='';groupId=groups()[0]?.id||null;selected=group()?.items[0]?.id||null;bind(root);render()},leave(){stop();active=false}};
})();
