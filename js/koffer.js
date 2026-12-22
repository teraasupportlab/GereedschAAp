'use strict';
// Open voorbereiding: student kiest zelf, mAArtin stelt uitsluitend reflectievragen.
window.GereedschapKoffer=(()=>{
  const KEY='gereedschaap.koffer.v27', PER_TOOL=7, PER_CAT=5, PER_PACK=4;
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pages=(n,k)=>Math.max(1,Math.ceil(n/k));
  const clamp=(i,n,k)=>Math.min(Math.max(0,i),pages(n,k)-1);
  const btn=(txt,a,attrs='')=>'<button type="button" data-kf="'+esc(a)+'" '+attrs+'>'+esc(txt)+'</button>';
  const arrow=(a,s,disabled,label)=>btn(s==='l'?'‹':'›',a,'class="kf-arrow" aria-label="'+esc(label)+'" title="'+esc(label)+'" '+(disabled?'disabled':''));
  let root,tools=[],toolCats=[],materials=[],matCats=[],jobs=[],byId=new Map(),catalog='tools',active=false,index=0,cat='',catPage=0,toolPage=0,search='',packPage=0;
  let packs={},savedTask='',asked=new Set(),notePage=0,localLoaded=false,killroyMotion='';
  const wired=new WeakSet();
  function load(){if(localLoaded)return;localLoaded=true;try{const data=JSON.parse(localStorage.getItem(KEY)||'{}');
    if(data&&typeof data==='object'&&!Array.isArray(data)){packs=Object.fromEntries(Object.entries(data.packs||{}).filter(([id,list])=>/^OPD\d+$/.test(id)&&Array.isArray(list)).map(([id,list])=>[id,[...new Set(list.filter(x=>typeof x==='string'))]]));savedTask=typeof data.last==='string'?data.last:'';}
  }catch{}}
  function save(){try{localStorage.setItem(KEY,JSON.stringify({packs,last:job()?.id||''}))}catch{}}
  const job=()=>jobs[index];
  const pack=()=>new Set((packs[job()?.id]||[]).filter(id=>byId.has(id)));
  const materialDefs=[['bevestiging','Bevestiging'],['kabelbeheer','Kabelbeheer & buis'],['elektro','Elektro'],['netwerk','Netwerk'],['lijm','Lijm & kit'],['verbruik','Verbruik & onderhoud']];
  const cats=()=>catalog==='materials'?matCats:toolCats;
  const available=()=>catalog==='materials'?materials:tools;
  const isMaterial=id=>id.startsWith('MAT');
  const filt=()=>available().filter(t=>(!cat||t.categorie===cat)&&[t.naam,...(t.alternatieve_namen||[]),...(isMaterial(t.id)?(t.varianten||[]):[])].join(' ').toLocaleLowerCase('nl').includes(search.trim().toLocaleLowerCase('nl')));
  function pic(t){
    const mp=isMaterial(t.id)?t.afbeelding:null;
    if(mp?.bestand)return '<span class="kf-tool-photo" aria-hidden="true" style="background-image:url(assets/materialen/'+esc(mp.bestand)+');background-size:300% 300%;background-position:'+(mp.kolom*50)+'% '+(mp.rij*50)+'%"></span>';
    const p=window.toolPhotos?.[t.id];
    return p?'<span class="kf-tool-photo" aria-hidden="true" style="background-image:url(assets/gereedschappen/'+esc(p.file)+');background-size:300% 300%;background-position:'+(p.col*50)+'% '+(p.row*50)+'%"></span>':'<span class="kf-tool-photo kf-no-photo" aria-hidden="true">—</span>';
  }
  function notes(j,p){
    const groups=[...(j.aandachtspunten||[]),...(j.materiaal_aandachtspunten||[])],accepted=new Set([...groups.flatMap(g=>g.alternatieven),...(j.aanvullend||[]),...(j.materiaal_aanvullend||[])]);
    const n=[];
    for(const g of groups){
      if(g.alternatieven.some(id=>p.has(id)))continue;
      const names=g.alternatieven.map(id=>byId.get(id)?.naam).filter(Boolean);
      const opts=names.slice(0,2).join(' of ');
      if(opts)n.push('Heb je ook aan '+opts+' gedacht voor deze stap: '+g.doel+'?');
    }
    const bits=[...p].filter(id=>/^BOR0(17|18|19|20|21|22)$/.test(id));
    if(bits.length&&!['ALG033','ALG022','ELM004','ELM005','BOR023','BOR024'].some(id=>p.has(id)))n.push('Heb je ook aan een passende houder of schroefmachine gedacht voor de gekozen bits?');
    for(const id of p){
      if(!accepted.has(id))n.push('Weet je zeker dat je '+byId.get(id).naam+' nodig hebt? Voor welke stap wil je dit gebruiken?');
    }
    if(!n.length)n.push('Loop je werkvolgorde nog eens na. Kun je bij ieder gereedschap en materiaal uitleggen waarvoor je het nodig hebt? Misschien kies je in de praktijk nog een ander hulpmiddel.');
    return n;
  }
  function workorder(j,p){
    const show=asked.has(j.id), ns=show?notes(j,p):[];
    notePage=clamp(notePage,ns.length,1);
    const msg=show?ns[notePage]:'';
    return '<section class="kf-panel kf-job"><div class="kf-heading"><h2>Gereedschapskoffer</h2><span>'+esc(j.id.replace('OPD','K-'))+'</span></div>'+
      '<div class="kf-job-select">'+arrow('jobprev','l',index===0,'Vorige klus')+'<select data-kf-job aria-label="Kies een klus">'+jobs.map((x,i)=>'<option value="'+i+'" '+(i===index?'selected':'')+'>'+esc(x.titel)+'</option>').join('')+'</select>'+arrow('jobnext','r',index+1>=jobs.length,'Volgende klus')+'</div>'+
      '<p class="kf-description">'+esc(j.omschrijving)+'</p>'+
      (show?'<section class="kf-feedback" aria-label="Suggesties van mAArtin"><div class="kf-coach"><div><strong>mAArtin denkt mee</strong><p role="status">'+esc(msg)+'</p></div></div>'+
      (ns.length>1?'<div class="kf-note-nav">'+arrow('noteprev','l',notePage===0,'Vorige suggestie')+'<span>Suggestie '+(notePage+1)+' / '+ns.length+'</span>'+arrow('notenext','r',notePage+1>=ns.length,'Volgende suggestie')+'</div>':'')+'</section>':'')+'</section>';
  }
  function packing(p){
    const list=[...p],nMat=list.filter(isMaterial).length,nTools=list.length-nMat;packPage=clamp(packPage,list.length,PER_PACK);
    const rows=list.slice(packPage*PER_PACK,(packPage+1)*PER_PACK).map(id=>{
      const t=byId.get(id);return '<div class="kf-pack-item">'+pic(t)+'<span title="'+esc(t.naam)+'">'+esc(t.naam)+'</span>'+btn('×','toggle:'+id,'class="kf-remove" aria-label="'+esc(t.naam+' uit de koffer halen')+'"')+'</div>';
    }).join('');
    return '<section class="kf-panel kf-pack" aria-label="Mijn koffer"><div class="kf-heading"><h2>Mijn koffer</h2><span>'+nTools+' gereedschap'+(nTools===1?'':'pen')+' · '+nMat+' '+(nMat===1?'materiaal':'materialen')+'</span></div>'+
      '<div class="kf-pack-list">'+(rows||'<p class="kf-empty">Je koffer is nog leeg. Klik in de onderste keuzebalk om iets toe te voegen.</p>')+'</div>'+
      '<div class="kf-pack-nav">'+arrow('packprev','l',packPage===0,'Vorige items in mijn koffer')+'<span>'+ (list.length?'Pagina '+(packPage+1)+' / '+pages(list.length,PER_PACK):'')+'</span>'+arrow('packnext','r',packPage+1>=pages(list.length,PER_PACK),'Volgende items in mijn koffer')+'</div>'+
      '<div class="kf-actionbar"><div class="kf-review-wrap">'+btn('mAArtin laten meekijken','review','class="primary"')+
      ((asked.has(job().id)||killroyMotion==='exit')?'<span class="kf-killroy'+(killroyMotion?' kf-killroy-'+killroyMotion:'')+'" aria-hidden="true"></span>':'')+'</div>'+btn('Koffer leegmaken','reset','class="kf-reset" '+(!list.length?'disabled':''))+'</div>'+
      '<div class="kf-search"><input type="search" data-kf-search aria-label="Zoek '+(catalog==='materials'?'materiaal':'gereedschap')+'" placeholder="Zoek '+(catalog==='materials'?'materiaal':'gereedschap')+'…" value="'+esc(search)+'">'+btn('×','clearsearch','aria-label="Zoekveld wissen" '+(!search?'disabled':''))+'</div></section>';
  }
  function bars(p){
    const filtered=filt();toolPage=clamp(toolPage,filtered.length,PER_TOOL);catPage=clamp(catPage,cats().length,PER_CAT);
    const visible=filtered.slice(toolPage*PER_TOOL,(toolPage+1)*PER_TOOL);
    const cards=visible.map(t=>'<button type="button" data-kf="toggle:'+esc(t.id)+'" class="kf-tool '+(p.has(t.id)?'in-pack':'')+'" aria-pressed="'+p.has(t.id)+'" title="'+esc(t.naam+(p.has(t.id)?' uit de koffer halen':' in de koffer doen'))+'">'+pic(t)+'<span class="kf-tool-label">'+esc(t.naam)+'</span>'+(p.has(t.id)?'<span class="kf-in-pack" aria-hidden="true">In koffer</span>':'')+'</button>').join('');
    const wraps={
      'boren-en-bits':['Boren en','bits'],
      'houtbewerking':['Hout-','bewerking'],
      'metaalbewerking':['Metaal-','bewerking'],
      'installatietechniek':['Installatie-','techniek'],
      'elektrotechniek':['Elektro-','techniek'],
      'computertechniek':['Computer-','techniek'],
      'netwerktechniek':['Netwerk-','techniek'],
      'kabelbeheer':['Kabelbeheer','& buis'],
      'lijm':['Lijm & kit'],
      'verbruik':['Verbruik &','onderhoud']
    };
    const groups=cats().slice(catPage*PER_CAT,(catPage+1)*PER_CAT).map(c=>{
      const lines=wraps[c.id]||[c.naam];
      return '<button type="button" data-kf="cat:'+esc(c.id)+'" class="kf-category '+(cat===c.id?'on':'')+'" aria-pressed="'+(cat===c.id)+'" aria-label="'+esc(c.naam)+'" title="'+esc(c.naam)+'">'+lines.map(line=>'<span class="kf-category-line" aria-hidden="true">'+esc(line)+'</span>').join('')+'</button>';
    }).join('');
    return '<section class="kf-tool-bar" aria-label="'+(catalog==='materials'?'Beschikbare materialen':'Beschikbaar gereedschap')+'">'+arrow('toolprev','l',toolPage===0,catalog==='materials'?'Vorige materialen':'Vorige gereedschappen')+'<div class="kf-tools">'+(cards||'<p class="kf-none">Geen items gevonden.</p>')+'</div>'+arrow('toolnext','r',toolPage+1>=pages(filtered.length,PER_TOOL),catalog==='materials'?'Volgende materialen':'Volgende gereedschappen')+'</section>'+
      '<section class="kf-category-bar" aria-label="Categorieën">'+btn('Gereedschap','catalog:tools','class="kf-source '+(catalog==='tools'?'on':'')+'" aria-pressed="'+(catalog==='tools')+'"')+btn('Materialen','catalog:materials','class="kf-source materials '+(catalog==='materials'?'on':'')+'" aria-pressed="'+(catalog==='materials')+'"')+btn('Alles','all','class="kf-all '+(!cat?'on':'')+'" aria-pressed="'+!cat+'"')+arrow('catprev','l',catPage===0,'Vorige categorieën')+'<div class="kf-categories">'+groups+'</div>'+arrow('catnext','r',catPage+1>=pages(cats().length,PER_CAT),'Volgende categorieën')+'</section>';
  }
  function render(focus){
    if(!active||!root)return;
    const j=job();if(!j){root.innerHTML='<h2>Gereedschapskoffer</h2><p>Er zijn nog geen klussen beschikbaar.</p>';return;}
    const p=pack();
    root.innerHTML='<div class="kf-app"><div class="kf-top">'+workorder(j,p)+packing(p)+'</div>'+bars(p)+'</div>';killroyMotion='';
    if(focus){const input=root.querySelector?.('[data-kf-search]');if(input){input.focus();try{input.setSelectionRange(focus.start,focus.end)}catch{}}}
  }
  function changeJob(i){asked.clear();killroyMotion='';index=Math.max(0,Math.min(jobs.length-1,Number(i)||0));packPage=0;notePage=0;save();render()}
  function toggle(id){if(!byId.has(id))return;const p=pack();if(p.has(id))p.delete(id);else {p.add(id);packPage=pages(p.size,PER_PACK)-1}packs[job().id]=[...p];killroyMotion=asked.has(job().id)?'exit':'';asked.delete(job().id);notePage=0;save();render();}
  function handle(a){
    const [cmd,arg]=a.split(':');if(!active)return;
    if(cmd==='toggle'){toggle(arg);return}
    if(cmd==='jobprev'){changeJob(index-1);return}if(cmd==='jobnext'){changeJob(index+1);return}
    if(cmd==='catalog'&&['tools','materials'].includes(arg)){catalog=arg;cat='';catPage=0;toolPage=0;search=''}
    if(cmd==='cat'){cat=arg;toolPage=0;search=''}
    if(cmd==='all'){cat='';toolPage=0;search=''}
    if(cmd==='toolprev')toolPage--;if(cmd==='toolnext')toolPage++;
    if(cmd==='catprev')catPage--;if(cmd==='catnext')catPage++;
    if(cmd==='packprev')packPage--;if(cmd==='packnext')packPage++;
    if(cmd==='noteprev')notePage--;if(cmd==='notenext')notePage++;
    if(cmd==='review'){killroyMotion=asked.has(job().id)?'':'enter';asked.add(job().id);notePage=0}
    if(cmd==='clearsearch'){search='';toolPage=0}
    if(cmd==='reset'){packs[job().id]=[];killroyMotion=asked.has(job().id)?'exit':'';asked.delete(job().id);packPage=0;notePage=0;save()}
    render();
  }
  function bind(el){
    if(wired.has(el))return;wired.add(el);
    el.addEventListener('click',e=>{if(!active)return;const b=e.target.closest('[data-kf]');if(b&&!b.disabled)handle(b.dataset.kf)});
    el.addEventListener('change',e=>{if(active&&e.target.matches?.('[data-kf-job]'))changeJob(e.target.value)});
    el.addEventListener('input',e=>{if(active&&e.target.matches?.('[data-kf-search]')){search=e.target.value;toolPage=0;render({start:e.target.selectionStart,end:e.target.selectionEnd})}});
  }
  return {
    mount(el,all,categories,assignments,stock=[]){load();root=el;tools=all;toolCats=categories;materials=stock;matCats=materialDefs.filter(([id])=>materials.some(t=>t.categorie===id)).map(([id,naam])=>({id,naam}));jobs=assignments;byId=new Map([...tools,...materials].map(t=>[t.id,t]));if(savedTask){const preferred=jobs.findIndex(t=>t.id===savedTask);if(preferred>=0)index=preferred;savedTask=''}active=true;bind(root);render()},
    leave(){active=false;asked.clear();notePage=0;killroyMotion=''},
    summary(){load();return {prepared:Object.values(packs).filter(ids=>ids.length).length}}
  };
})();
