'use strict';
// Workorders, professional practice workflow. All manipulated workpieces are
// simplified digital models, not photogrammetry or physical machine simulations.
window.GereedschapBench=(()=>{
 const orders=window.WerkordersData, modes={guided:'Begeleid',solo:'Zelfstandig',test:'Beoordelingsmodus'};
 const key='gereedschaap.professionele-werkorders.v11';
 const wireDefs=[['wo','Wit/oranje','#f18b25',true],['o','Oranje','#f18b25',false],['wg','Wit/groen','#26a45f',true],['b','Blauw','#2485fa',false],['wb','Wit/blauw','#2485fa',true],['g','Groen','#26a45f',false],['wbr','Wit/bruin','#955834',true],['br','Bruin','#955834',false]];
 const wireOrder=wireDefs.map(w=>w[0]),getWire=id=>wireDefs.find(w=>w[0]===id);
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=x=>Number(x).toLocaleString('nl-NL',{maximumFractionDigits:2});
 const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const numeric=x=>{const s=String(x??'').trim().replace(',','.');return s===''?NaN:Number(s)};
 function load(){try{const x=JSON.parse(localStorage.getItem(key));if(x&&x.records&&x.drafts)return x}catch{}return {records:{},drafts:{}}}
 let db=load(),root=null, lookup=new Map(),mode='solo',session=null,active=false,hint=false,notice='',kind='',overlay=null,drag=null,rangeDrag=null;
 const wired=new WeakSet();
 function persist(){try{localStorage.setItem(key,JSON.stringify(db))}catch{}}
 function draftKey(id=session?.id){return mode+':'+id}
 function save(){if(session&&session.phase!=='complete'){db.drafts[draftKey()]=session;persist()}}
 function order(){return orders.find(o=>o.id===session?.id)}
 function step(){return session?.steps?.[session.pos]}
 function name(id){return lookup.get(id)?.naam||id||'Geen gereedschap nodig'}
 function setNotice(text,style=''){notice=text;kind=style}
 const action=(n,a,extra='')=>'<button data-wo="'+esc(a)+'" '+extra+'>'+esc(n)+'</button>';
 function toolPhoto(id,cls='wo-tool-photo'){
  const p=window.toolPhotos?.[id];
  return p?'<span class="'+cls+'" role="img" aria-label="'+esc(name(id))+'" style="background-image:url(assets/gereedschappen/'+esc(p.file)+');background-size:300% 300%;background-position:'+(p.col*50)+'% '+(p.row*50)+'%"></span>':'<span class="'+cls+' wo-photo-missing" aria-label="'+esc(name(id))+'">—</span>';
 }
 function scene(o,cls='wo-scene'){
  const [sheet,i]=o.scene;
  return '<div class="'+cls+'" role="img" aria-label="Illustratie van '+esc(o.title)+'" style="background-image:url(assets/achtergronden/werkorders-'+sheet+'.png);background-size:300% 200%;background-position:'+(i%3)*50+'% '+Math.floor(i/3)*100+'%"></div>';
 }
 function optionSelect(id,options,current,label,locked=false){
  return '<select id="'+id+'" aria-label="'+esc(label)+'" '+(locked?'disabled':'')+'><option value="">Maak een keuze</option>'+options.map(([v,n])=>'<option value="'+esc(v)+'" '+(v===current?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select>';
 }
 function status(o){const draft=db.drafts[draftKey(o.id)],done=db.records[draftKey(o.id)];return draft?['In behandeling','doing']:done?['Afgerond','done']:['Open','open']}
 function list(){
  const done=orders.filter(o=>db.records[draftKey(o.id)]).length;
  root.innerHTML='<div class="wo-app wo-list"><div class="wo-list-head"><div><h2>Werkplaats · werkorders</h2><p>Openstaande en afgeronde praktijkopdrachten</p></div><label class="wo-mode">Werkwijze <select id="wo-mode">'+Object.entries(modes).map(([v,n])=>'<option value="'+v+'" '+(v===mode?'selected':'')+'>'+n+'</option>').join('')+'</select></label></div><div class="wo-table"><div class="wo-row wo-table-head"><span>Werkorder</span><span>Werkzaamheden / object</span><span>Vakgebied</span><span>Status</span></div>'+orders.map(o=>{const [state,c]=status(o);return '<button class="wo-row wo-order" data-wo="open:'+o.id+'"><span class="wo-id">'+o.id+'</span><span class="wo-row-title">'+scene(o,'wo-thumb')+'<span><strong>'+esc(o.title)+'</strong><small>'+esc(o.asset)+' · '+esc(o.client)+'</small></span></span><span class="wo-area">'+esc(o.area)+'</span><span class="wo-status '+c+'">'+state+'</span></button>'}).join('')+'</div><div class="wo-list-footer"><span>'+done+' van '+orders.length+' afgerond in deze werkwijze</span><span>mAArtin · praktijkbegeleiding</span></div></div>';
 }
 function start(id,fresh=false){
  const o=orders.find(x=>x.id===id);if(!o)return;
  const old=db.drafts[draftKey(id)],previous=db.records[draftKey(id)];
  if(!fresh&&old){session=old;hint=mode==='guided';setNotice('Werkorder hervat.');render();return}
  if(!fresh&&previous){session={...previous,phase:'complete'};hint=false;setNotice('');render();return}
  session={id,mode,phase:'brief',kit:[],steps:o.build(),pos:0,log:[],state:null,started:new Date().toISOString(),student:'',findings:'',resolution:'',attempts:0,kitOptions:mix([...o.required,...o.extras])};
  hint=mode==='guided';overlay=null;setNotice('');save();render();
 }
 function orderInfo(o){return '<div class="wo-ticket"><p class="wo-eyebrow">'+esc(o.id)+' · '+esc(o.area)+'</p><h3>'+esc(o.title)+'</h3><div class="wo-meta"><span><small>Opdrachtgever</small>'+esc(o.client)+'</span><span><small>Object</small>'+esc(o.asset)+'</span></div><p class="wo-ticket-text">'+esc(o.ticket)+'</p><h4>Specificatie / acceptatiecriteria</h4><ul>'+o.specs.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div>'}
 function heading(title,sub){
  return '<div class="wo-head"><div class="wo-title">'+action('← Werkorders','back','class="wo-back"')+'<div><h2>'+esc(title)+'</h2><p>'+esc(sub)+'</p></div></div><span class="wo-mode-tag">'+modes[mode]+'</span></div>';
 }
 function brief(){const o=order();return heading('Werkorder '+o.id,o.title)+'<div class="wo-brief-grid">'+orderInfo(o)+'<div class="wo-brief-visual">'+scene(o,'wo-brief-img')+'<small>Werkstukillustratie</small><p>Lokale simulatie · geen echte machinebediening</p></div></div><div class="wo-footer-actions">'+action('Werkorder aannemen','kit','class="primary"')+'</div>'}
 function kit(){
 const o=order();
 return heading('Gereedschappen klaarzetten',o.id+' · '+o.title)+'<p class="wo-task">Selecteer de voor deze fictieve opdracht benodigde werkset. Gebruik de foto’s en lees de gereedschapsnamen.</p><div class="wo-kit-grid">'+session.kitOptions.map(id=>'<button class="wo-kit-item '+(session.kit.includes(id)?'selected':'')+'" data-wo="kitselect:'+id+'" aria-pressed="'+session.kit.includes(id)+'">'+toolPhoto(id)+'<span>'+esc(name(id))+'</span></button>').join('')+'</div><div class="wo-footer-actions">'+action('Werkset controleren','kitcheck','class="primary"')+action('Werkorder bekijken','info')+(mode==='test'?'':action(hint?'Aanwijzing sluiten':'mAArtin advies','hint'))+'<span class="wo-counter">'+session.kit.length+' geselecteerd</span></div>'+feedback(o.kitHint);
 }
 function record(title,result,detail,correct=true){
  session.log.push({title,result,detail,correct,at:new Date().toISOString()});if(!correct)session.attempts++;
 }
 function kitCheck(){
  const o=order(), missing=o.required.filter(x=>!session.kit.includes(x)),extra=session.kit.filter(x=>!o.required.includes(x));
  if(missing.length||extra.length){
   record('Werkset controleren','Herwerk',session.kit.map(name).join('; ')||'Geen gereedschap',false);
   setNotice('Werkset nog niet vrijgegeven: '+(missing.length?missing.length+' benodigd hulpmiddel ontbreekt. ':'')+(extra.length?extra.length+' hulpmiddel past niet bij deze specifieke werkorder.':''),'error');save();render();return;
  }
  record('Werkset controleren','Vrijgegeven',session.kit.map(name).join('; '));session.phase='run';session.pos=0;newState();save();render();
 }
 function newState(){
  const d=step();session.state={tool:null,chosen:null,position:null,value:d.type==='measure'?(d.kind==='level'?7:d.kind==='outside'?d.max:0):null,read:'',ports:[false,false],slots:Array(8).fill(null),selected:null,wireChoices:mix(wireDefs.map(w=>w[0])),probes:{red:null,black:null},mode:'',seen:{},current:null,path:['A'],choiceOptions:d.options?mix(d.options):null,diagnosis:''};
  hint=mode==='guided';setNotice('');overlay=null;
 }
 function feedback(advice=''){
  return '<div class="wo-feedback '+kind+'" role="status">'+esc(notice||(hint?advice:'')||'Controleer de handeling voordat je verdergaat.')+'</div>';
 }
 const pct=(d,n)=>Math.max(0,Math.min(100,(n-d.min)/(d.max-d.min)*100));
 function measureDiagram(d,s){
  if(d.kind==='level')return '<div class="wo-level-drawing"><div class="wo-level-unit" style="transform:rotate('+s.value+'deg)"><div class="wo-level-body"><div class="wo-vial"><b style="left:'+Math.max(12,Math.min(88,50+s.value*3))+'%"></b></div></div><div class="wo-wood-line"></div></div></div>';
  const p=pct(d,s.value),t=pct(d,d.target);
  if(d.kind==='ruler')return '<div class="wo-measure-drawing ruler"><div class="wo-sample" style="width:'+t+'%"></div><div class="wo-scale">'+Array.from({length:6},(_,i)=>'<span>'+fmt(d.min+(d.max-d.min)*i/5)+'</span>').join('')+'</div><i class="wo-cursor" style="left:'+p+'%"></i></div>';
  return '<div class="wo-measure-drawing '+esc(d.kind)+'"><div class="wo-sample '+(d.kind==='inside'?'hollow':'')+'" style="width:'+t+'%"><span>'+(d.kind==='inside'?'Opening':'Werkstuk')+'</span></div><div class="wo-caliper-rail"></div><i class="wo-fixed-jaw"></i><i class="wo-moving-jaw" style="left:'+p+'%"></i></div>';
 }
 function wireChip(id){const w=getWire(id);return w?'<i class="wo-wire-chip" style="--wire:'+w[2]+';--stripe:'+(w[3]?'#ffffff':w[2])+'"></i>':''}
 function points(d,s){
  return '<div class="wo-point-grid">'+d.targets.map(([id,n])=>'<button class="wo-point '+(s.position===id?'selected':'')+'" data-wo="point:'+esc(id)+'" data-drop="point:'+esc(id)+'"><strong>'+esc(id)+'</strong><span>'+esc(n)+'</span>'+(s.position===id&&s.tool?toolPhoto(s.tool,'wo-point-tool'):'')+'</button>').join('')+'</div>';
 }
 function wireMap(d,s){
  const nums=d.fault==='swap'?[2,1,3,4,5,6,7,8]:d.fault==='open'?[1,2,3,'–',5,6,7,8]:[1,2,3,4,5,6,7,8],ready=s.ports.every(Boolean)&&s.tool===d.tool;
  return '<div class="wo-model-label">WIREMAP · digitale meetresultaten</div><div class="wo-wiremap"><div><b>Main</b>'+Array.from({length:8},(_,i)=>'<i>'+(i+1)+'</i>').join('')+'</div><div><b>Remote</b>'+nums.map(n=>'<i>'+(ready?n:'·')+'</i>').join('')+'</div></div><div class="wo-port-row">'+['Main','Remote'].map((n,i)=>'<button data-wo="end:'+i+'" data-drop="end:'+i+'" class="wo-port '+(s.ports[i]?'connected':'')+'">'+n+'<small>'+(s.ports[i]?'Aangesloten':'Aansluiten')+'</small></button>').join('')+'</div>';
 }
 function probeReady(d,s){return s.tool===d.tool&&s.mode===(d.kind==='voltage'?'dc':'continuity')&&s.probes.red!==null&&s.probes.black!==null&&s.probes.red!==s.probes.black}
 function probeValue(d,s){return s.probes.red==='+'?d.voltage:-d.voltage}
 function probe(d,s){const voltage=d.kind==='voltage',ports=voltage?['+','−']:['A','B'],ready=probeReady(d,s);
  const reading=ready?(voltage?fmt(probeValue(d,s))+' V':d.closed?'DOORGANG':'OL · OPEN'):'—';
  return '<div class="wo-meter-display">'+esc(reading)+'</div><div class="wo-model-label">'+(voltage?'Digitale batterijmodule':'Losgekoppeld draadmodel')+'</div><div class="wo-port-row">'+ports.map(p=>'<button data-wo="port:'+p+'" data-drop="port:'+p+'" class="wo-port">'+p+'<small>'+Object.keys(s.probes).filter(x=>s.probes[x]===p).map(x=>x==='red'?'rood':'zwart').join(' / ')+'</small></button>').join('')+'</div>';
 }
 function model(d,s){
  if(d.type==='place')return '<div class="wo-model-label">Werkstukzones · schematisch</div>'+points(d,s);
  if(d.type==='measure')return '<div class="wo-model-label">Interactief meetmodel</div><div id="wo-measure-model">'+measureDiagram(d,s)+'</div><div class="wo-track" data-wo-track aria-hidden="true"><div class="wo-track-line"></div><b id="wo-track-handle" style="left:'+pct(d,s.value)+'%"></b></div><div class="wo-reading" id="wo-reading">'+fmt(s.value)+' '+esc(d.unit)+'</div>';
  if(d.type==='wiremap')return wireMap(d,s);
  if(d.type==='wire')return '<div class="wo-model-label">RJ45 · numerieke pinvolgorde</div><div class="wo-connector"><div class="wo-slots">'+s.slots.map((w,i)=>'<button class="wo-slot" data-wo="slot:'+i+'" data-drop="slot:'+i+'" aria-label="Pin '+(i+1)+(w?', '+esc(getWire(w)[1]):', leeg')+'"><b>'+(i+1)+'</b>'+(w?wireChip(w):'<i class="wo-empty-pin"></i>')+'</button>').join('')+'</div><div>CONNECTOR 8P · OEFENMODEL</div></div>';
  if(d.type==='probe')return probe(d,s);
  if(d.type==='trace')return '<div class="wo-model-label">Patchkast · virtuele signaaldetectie</div><div class="wo-point-grid trace">'+d.ports.map(p=>'<button data-wo="trace:'+p+'" class="wo-point '+(s.current===p?'selected':'')+'"><strong>'+p+'</strong><span>'+(s.seen[p]?(s.seen[p]==='match'?'Signaal':'Geen signaal'):'Onderzoeken')+'</span></button>').join('')+'</div><div class="wo-read-line">'+(s.current?'Meting '+s.current+': '+(s.seen[s.current]==='match'?'signaal gevonden':'geen signaal'):'Selecteer een poort om te onderzoeken.')+'</div>';
  if(d.type==='inspect')return '<div class="wo-model-label">Inspectiemodel · gemarkeerde zones</div><div class="wo-inspect-points">'+d.points.map(p=>'<button data-wo="inspect:'+p+'" class="wo-inspect-point '+(s.current===p?'selected':'')+'"><i class="'+(s.seen[p]?(s.seen[p]==='defect'?'bad':'good'):'unknown')+'"></i><b>'+p+'</b><small>'+(s.seen[p]?'Bekeken':'Inspecteer')+'</small></button>').join('')+'</div><div class="wo-read-line">'+(s.current?'Zone '+s.current+': '+(s.seen[s.current]==='defect'?'zichtbare onderbreking in oefenmodel':'aansluitvlak/rand ononderbroken'):'Selecteer een inspectiepunt.')+'</div>';
  if(d.type==='route')return '<div class="wo-model-label">Lege oefenbuis · routekaart</div><div class="wo-route">'+['A','B','C','D','E'].map(n=>'<button data-wo="route:'+n+'" data-drop="route:'+n+'" class="wo-node '+(s.path.includes(n)?'used':'')+' '+(s.path.at(-1)===n?'current':'')+'">'+n+'</button>').join('')+'</div><div class="wo-read-line">Gevolgd: '+esc(s.path.join(' → '))+'</div>';
  return '<div class="wo-model-label">Werkorder · referentie</div><div class="wo-reference">'+order().specs.map(x=>'<p>'+esc(x)+'</p>').join('')+'</div>';
 }
 function toolPicker(d,s){
  if(!d.tool)return '';
  return '<div class="wo-tool-label">Gereedschap uit werkset</div><div class="wo-tool-picker">'+session.kit.map(id=>'<button class="wo-tool '+(s.tool===id?'selected':'')+'" title="'+esc(name(id))+'" aria-label="'+esc(name(id))+'" data-wo="tool:'+id+'" draggable="true" data-drag="tool:'+id+'">'+toolPhoto(id)+'</button>').join('')+'</div><div class="wo-selected-tool">'+esc(s.tool?name(s.tool):'Nog niet geselecteerd')+'</div>';
 }
 function controls(d,s){
  const tool=toolPicker(d,s);let rest='';
  if(d.type==='measure'){
   rest='<label class="wo-range-label">Meetpunt verstellen<input id="wo-range" type="range" min="'+d.min+'" max="'+d.max+'" step="'+d.step+'" value="'+s.value+'"></label>'+(d.kind==='level'?'':'<label class="wo-field">Afgelezen waarde ('+esc(d.unit)+')<input id="wo-read" inputmode="decimal" value="'+esc(s.read)+'" placeholder="Registreer de maat"></label>');
  }else if(d.type==='choice'){
   rest='<div class="wo-choices">'+s.choiceOptions.map(([v,n])=>'<button class="wo-choice '+(s.chosen===v?'selected':'')+'" data-wo="choice:'+v+'">'+esc(n)+'</button>').join('')+'</div>';
  }else if(d.type==='place')rest='<p class="wo-guide">Kies een zone in het werkvlak'+(d.tool?' of sleep het gekozen gereedschap erheen.':'.')+'</p><label class="wo-field">Aangewezen zone<strong>'+esc(s.position||'—')+'</strong></label>';
  else if(d.type==='wiremap')rest='<div class="wo-pair-buttons">'+['Main','Remote'].map((n,i)=>'<button data-wo="end:'+i+'" data-drag="end:'+i+'" draggable="true" class="'+(s.ports[i]?'selected':'')+'">'+n+'</button>').join('')+'</div><label class="wo-field">Diagnose'+optionSelect('wo-diagnosis',[['ok','Pinnen 1–8 correct'],['swap','Pinnen 1 en 2 verwisseld'],['open','Pin 4 onderbroken']],s.diagnosis,'Wiremapdiagnose')+'</label>';
  else if(d.type==='wire')rest='<div class="wo-wire-list">'+s.wireChoices.map(id=>'<button class="wo-wire '+(s.selected===id?'selected':'')+'" data-wo="wire:'+id+'" data-drag="wire:'+id+'" draggable="true">'+wireChip(id)+esc(getWire(id)[1])+'</button>').join('')+'</div>'+action('Volgorde wissen','wireclear','class="wo-small"');
  else if(d.type==='probe'){
   rest='<label class="wo-field">Meetstand'+optionSelect('wo-meter',[['dc','V DC'],['ac','V AC'],['continuity','Doorgang']],s.mode,'Meetstand')+'</label><div class="wo-pair-buttons">'+['red','black'].map(n=>'<button class="wo-probe '+n+' '+(s.selected===n?'selected':'')+'" data-wo="probe:'+n+'" data-drag="probe:'+n+'" draggable="true">'+(n==='red'?'Rood':'Zwart')+'</button>').join('')+'</div>'+(d.kind==='voltage'?'<label class="wo-field">Aflezing (V)<input id="wo-read" inputmode="decimal" value="'+esc(s.read)+'" placeholder="Meetwaarde"></label>':'<label class="wo-field">Beoordeling'+optionSelect('wo-diagnosis',[['closed','Doorgang'],['open','Onderbroken']],s.diagnosis,'Doorgangsresultaat')+'</label>');
  }else if(d.type==='trace')rest='<p class="wo-guide">Onderzoek poorten in het model.</p><label class="wo-field">Gevonden aansluiting'+optionSelect('wo-diagnosis',d.ports.map(p=>[p,p]),s.diagnosis,'Poort')+'</label>';
  else if(d.type==='inspect')rest='<p class="wo-guide">Open de inspectiepunten; registreer de afwijking.</p><label class="wo-field">Afwijkende zone'+optionSelect('wo-diagnosis',d.points.map(p=>[p,p]),s.diagnosis,'Inspectiezone')+'</label>';
  else if(d.type==='route')rest='<p class="wo-guide">Klik het volgende knooppunt of sleep de trekveertip.</p>'+action('Route terugzetten','routeclear','class="wo-small"');
  return tool+rest;
 }
 function run(){
  const o=order(),d=step(),s=session.state;
  return heading(d.title,o.id+' · '+o.title+' · stap '+(session.pos+1)+'/'+session.steps.length)+'<p class="wo-task">'+esc(d.task)+'</p><div class="wo-work"><div class="wo-visual"><div class="wo-workpiece">'+scene(o,'wo-workpiece-photo')+'<small>Werkstukillustratie</small><span>'+esc(o.asset)+'</span></div><div class="wo-model '+d.type+'">'+model(d,s)+'</div></div><aside class="wo-controls '+d.type+'">'+controls(d,s)+'</aside></div><div class="wo-footer-actions">'+action('Handeling controleren','check','class="primary"')+action('Werkorder','info')+action('Vergroot','zoom')+(mode==='test'?'':action(hint?'Advies sluiten':'mAArtin advies','hint'))+(mode==='test'?'':action('Voorlezen','speak'))+'<span class="wo-counter">'+session.attempts+'× herwerk</span></div>'+feedback(d.hint);
 }
 function reportPage(){
  const o=order(),last=session.log.filter(x=>x.correct).at(-1);
  return heading('Werkbon opstellen',o.id+' · '+o.title)+'<div class="wo-report-grid"><div class="wo-report-fields"><label class="wo-field">Student / naam (optioneel)<input id="wo-student" value="'+esc(session.student)+'" placeholder="Naam voor portfolio"></label><label class="wo-field">Bevindingen<textarea id="wo-findings" placeholder="Beschrijf de storing, maatcontrole of afwijking.">'+esc(session.findings)+'</textarea></label><label class="wo-field">Uitvoering, eindcontrole en advies<textarea id="wo-resolution" placeholder="Wat is gecontroleerd en welk vervolgadvies geef je?">'+esc(session.resolution)+'</textarea></label></div><div class="wo-report-summary"><h3>Werkorderregistratie</h3><p><strong>'+esc(o.asset)+'</strong> · '+esc(o.client)+'</p><p>'+session.steps.length+' / '+session.steps.length+' handelingen gecontroleerd</p><p>'+session.attempts+' herwerkregistraties</p><p><strong>Laatste controle</strong><br>'+esc(last?.detail||'—')+'</p><p class="wo-subtle">De geschreven toelichting wordt opgenomen in de werkbon en moet door de docent inhoudelijk worden beoordeeld.</p></div></div><div class="wo-footer-actions">'+action('Werkbon afronden','finish','class="primary"')+action('Werkorder','info')+'</div>'+feedback('Vul de eigen bevindingen en het vervolgadvies in. De simulator beoordeelt de tekst niet inhoudelijk.');
 }
 function complete(){
  const o=order();return heading('Werkorder afgerond',o.id+' · '+o.title)+'<div class="wo-complete"><div class="wo-brief-visual">'+scene(o,'wo-brief-img')+'<small>Werkstukillustratie</small></div><div><h3>'+ (session.attempts?'Afgerond met geregistreerd herwerk':'Afgerond zonder herwerk')+'</h3><p>Alle '+session.steps.length+' handelingen zijn in het model gecontroleerd. De bevindingen en resultaten zijn opgeslagen in deze browser.</p><p><strong>Object:</strong> '+esc(o.asset)+'<br><strong>Werkset:</strong> '+esc(session.kit.map(name).join(', '))+'</p><p><strong>Herwerkregistraties:</strong> '+session.attempts+'</p><p class="wo-subtle">Werkbon ter beoordeling door docent. Geen bewijs van praktische beheersing.</p><div class="wo-footer-actions">'+action('Werkbon downloaden','download','class="primary"')+action('Nieuwe poging','redo')+'</div></div></div>';
 }
 function modal(){
  if(!overlay)return '';
  const o=order(),d=step(),s=session.state;
  return '<div class="wo-modal" role="dialog" aria-modal="true" aria-label="'+(overlay==='info'?'Werkordergegevens':'Vergrote werkstukillustratie')+'"><div class="wo-modal-head"><h3>'+(overlay==='info'?'Werkordergegevens':'Vergrote werkstukillustratie')+'</h3>'+action('Sluiten','close')+'</div>'+(overlay==='info'?orderInfo(o):'<div class="wo-zoom-grid">'+scene(o,'wo-zoom-scene')+'<div>'+((d&&s&&s.tool)?toolPhoto(s.tool,'wo-zoom-tool'):'')+'<p>Fotorealistische AI-illustratie van het model. Gebruik de schematische meetwaarden voor de opdracht, niet de foto.</p></div></div>')+'</div>';
 }
 function render(){
  if(!active)return;
  if(!session){list();return}
  let content=session.phase==='brief'?brief():session.phase==='kit'?kit():session.phase==='run'?run():session.phase==='report'?reportPage():complete();
  root.innerHTML='<div class="wo-app">'+content+modal()+'</div>';
 }
 function updateRange(value){
  const d=step(),s=session.state,n=Number(value);if(!d||d.type!=='measure'||!Number.isFinite(n))return;
  s.value=Math.max(d.min,Math.min(d.max,Math.round((n-d.min)/d.step)*d.step+d.min));
  const m=root.querySelector('#wo-measure-model'),h=root.querySelector('#wo-track-handle'),r=root.querySelector('#wo-reading'),input=root.querySelector('#wo-range');
  if(m)m.innerHTML=measureDiagram(d,s);if(h)h.style.left=pct(d,s.value)+'%';if(r)r.textContent=fmt(s.value)+' '+d.unit;if(input)input.value=s.value;save();
 }
 function evaluate(){
  const d=step(),s=session.state,toolOK=!d.tool||s.tool===d.tool;
  if(d.tool&&!s.tool)return {complete:false,ok:false,detail:'Kies eerst het gereedschap uit de werkset.'};
  if(!toolOK)return {complete:true,ok:false,detail:'Geselecteerd hulpmiddel: '+name(s.tool)+'. Deze functie past niet bij de handeling.'};
  let complete=true,ok=false,detail='';
  switch(d.type){
   case 'place':complete=!!s.position;ok=s.position===d.correct;detail='Zone '+s.position+' · '+(d.tool?name(s.tool):'visuele aanwijzing');break;
   case 'choice':complete=!!s.chosen;ok=s.chosen===d.correct;detail=d.options.find(x=>x[0]===s.chosen)?.[1]||'';break;
   case 'measure':
    complete=d.kind==='level'||Number.isFinite(numeric(s.read));
    ok=Math.abs(s.value-d.target)<.001&&(d.kind==='level'||Math.abs(numeric(s.read)-d.target)<.001);
    detail='Instelling '+fmt(s.value)+' '+d.unit+(d.kind==='level'?'':' · genoteerd '+s.read+' '+d.unit);break;
   case 'wiremap':complete=s.ports.every(Boolean)&&!!s.diagnosis;ok=s.diagnosis===d.fault;detail='Diagnose: '+({ok:'pinnen correct',swap:'pinnen 1/2 verwisseld',open:'pin 4 onderbroken'}[s.diagnosis]||'—');break;
   case 'wire':complete=s.slots.every(Boolean);ok=s.slots.join()===wireOrder.join();detail='Pin 1–8: '+s.slots.map(id=>getWire(id)?.[1]||'—').join(' / ');break;
   case 'probe':
    complete=!!s.mode&&s.probes.red!==null&&s.probes.black!==null&&(d.kind==='voltage'?Number.isFinite(numeric(s.read)):!!s.diagnosis);
    if(d.kind==='voltage'){ok=probeReady(d,s)&&s.probes.red==='+'&&s.probes.black==='−'&&Math.abs(numeric(s.read)-d.voltage)<.001;detail='Stand '+s.mode+' · probes '+s.probes.red+'/'+s.probes.black+' · '+s.read+' V'}
    else{ok=probeReady(d,s)&&s.diagnosis===(d.closed?'closed':'open');detail='Stand '+s.mode+' · probes '+s.probes.red+'/'+s.probes.black+' · '+(s.diagnosis==='closed'?'doorgang':'onderbroken')}
    break;
   case 'trace':complete=!!s.diagnosis&&!!s.seen[s.diagnosis];ok=s.diagnosis===d.correct&&s.seen[s.diagnosis]==='match';detail='Onderzocht: '+Object.entries(s.seen).map(([p,v])=>p+' '+(v==='match'?'signaal':'geen signaal')).join('; ')+' · gekozen '+s.diagnosis;break;
   case 'inspect':complete=!!s.diagnosis&&d.points.every(p=>!!s.seen[p]);ok=s.diagnosis===d.defect;detail='Inspectie: '+Object.entries(s.seen).map(([p,v])=>p+' '+(v==='defect'?'afwijking':'geen afwijking')).join('; ')+' · aangewezen '+s.diagnosis;break;
   case 'route':complete=s.path.length>1&&s.path.at(-1)==='E';ok=s.path.join()===d.route.join();detail='Gevolgde route: '+s.path.join(' → ');break;
  }
  return {complete,ok,detail:detail||'Handeling niet voltooid'};
 }
 function check(){
  const d=step(),r=evaluate();
  if(!r.complete){setNotice(r.detail.startsWith('Kies eerst')?r.detail:'Handeling nog niet compleet. Rond de registratie of controle af.','error');render();return}
  if(!r.ok){record(d.title,'Herwerk nodig',r.detail,false);setNotice('Niet vrijgegeven. '+(mode==='guided'?d.hint:'Controleer de werkorderspecificatie, het gereedschap en je registratie.'),'error');save();render();return}
  record(d.title,'Gecontroleerd',r.detail,true);
  session.pos++;
  if(session.pos>=session.steps.length){session.phase='report';setNotice('Alle handelingen zijn gecontroleerd. Stel nu de werkbon op.','success')}
  else {newState();setNotice(d.feedback,'success')}
  save();render();
 }
 function speak(){
  if(mode==='test')return;const text=session.phase==='kit'?order().kitHint:step()?.hint||'Lees de werkorder.';setNotice(text);render();
  if('speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined'){window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='nl-NL';const v=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('nl'));if(v)u.voice=v;window.speechSynthesis.speak(u)}
 }
 function finish(){
  if(session.findings.trim().length<8||session.resolution.trim().length<8){setNotice('Noteer je bevinding én uitvoering/eindadvies in eigen woorden.','error');render();return}
  session.phase='complete';session.finished=new Date().toISOString();db.records[draftKey()]={...session};delete db.drafts[draftKey()];persist();setNotice('');render();
 }
 function exportHTML(){
  const o=order(),date=new Date(session.finished).toLocaleString('nl-NL');
  return '<!doctype html><html lang="nl"><meta charset="utf-8"><title>'+esc(o.id)+' Werkbon</title><style>body{font:15px Arial,sans-serif;color:#142b3c;max-width:900px;margin:32px auto;padding:15px}h1{border-bottom:3px solid #e1a824;padding-bottom:12px}h2{font-size:18px}table{border-collapse:collapse;width:100%;font-size:13px}th,td{border:1px solid #b7c8d3;padding:8px;vertical-align:top;text-align:left}th{background:#e8f1f8}p{white-space:pre-wrap}small{color:#526879}@media print{body{margin:0}tr{break-inside:avoid}}</style><body><h1>GereedschAAp · Werkbon '+esc(o.id)+'</h1><p><strong>Student:</strong> '+esc(session.student||'Niet ingevuld')+'\n<strong>Opdracht:</strong> '+esc(o.title)+'\n<strong>Object:</strong> '+esc(o.asset)+'\n<strong>Opdrachtgever:</strong> '+esc(o.client)+'\n<strong>Werkwijze:</strong> '+esc(modes[mode])+'\n<strong>Afgerond:</strong> '+esc(date)+'</p><h2>Werkorder</h2><p>'+esc(o.ticket)+'</p><ul>'+o.specs.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul><h2>Gereedschappen</h2><p>'+esc(session.kit.map(name).join(', '))+'</p><h2>Werkregistratie</h2><table><thead><tr><th>Handeling</th><th>Status</th><th>Registratie</th></tr></thead><tbody>'+session.log.map(x=>'<tr><td>'+esc(x.title)+'</td><td>'+esc(x.result)+'</td><td>'+esc(x.detail)+'</td></tr>').join('')+'</tbody></table><h2>Bevindingen student</h2><p>'+esc(session.findings)+'</p><h2>Uitvoering, eindcontrole en advies</h2><p>'+esc(session.resolution)+'</p><h2>Resultaat</h2><p>'+session.steps.length+' handelingen gecontroleerd · '+session.attempts+' herwerkregistraties.</p><small>Digitale oefenregistratie, geen bewijs van praktische beheersing. Beoordeling door docent blijft nodig.</small></body></html>';
 }
 function download(){
  const blob=new Blob([exportHTML()],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='GereedschAAp-'+session.id+'-werkbon.html';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
 }
 function placeWire(id,pos){if(!getWire(id)||pos<0||pos>7)return;const s=session.state,i=s.slots.indexOf(id);if(i!==-1)s.slots[i]=null;s.slots[pos]=id;s.selected=null}
 function placeProbe(n,p){const d=step(),s=session.state,ports=d.kind==='voltage'?['+','−']:['A','B'];if(['red','black'].includes(n)&&ports.includes(p)){s.probes[n]=p;s.selected=null}}
 function appendRoute(n){const p=session.state.path;if(['A','B','C','D','E'].includes(n)&&!p.includes(n)&&p.at(-1)!=='E')p.push(n)}
 function onAction(a){
  const [k,v]=a.split(':');if(k==='open'){start(v);return}
  if(!session)return;
  if(k==='back'){save();session=null;overlay=null;setNotice('');render();return}
  if(k==='info'||k==='zoom'){overlay=k;render();root.querySelector('[data-wo="close"]')?.focus();return}
  if(k==='close'){overlay=null;render();return}
  if(k==='hint'&&mode!=='test'){hint=!hint;setNotice('');render();return}
  if(k==='speak'){speak();return}
  if(k==='redo'){start(session.id,true);return}
  if(k==='download'){download();return}
  if(k==='kit'){session.phase='kit';hint=mode==='guided';setNotice('');save();render();return}
  if(k==='kitselect'&&session.phase==='kit'){
   if(!session.kitOptions.includes(v))return;
   const i=session.kit.indexOf(v);if(i===-1)session.kit.push(v);else session.kit.splice(i,1);setNotice('');save();render();return
  }
  if(k==='kitcheck'&&session.phase==='kit'){kitCheck();return}
  if(k==='finish'&&session.phase==='report'){finish();return}
  if(session.phase!=='run')return;
  if(k==='check'){check();return}
  const d=step(),s=session.state;setNotice('');
  switch(k){
   case 'tool':if(session.kit.includes(v))s.tool=v;break;
   case 'point':if(d.targets?.some(x=>x[0]===v))s.position=v;break;
   case 'choice':if(d.options?.some(x=>x[0]===v))s.chosen=v;break;
   case 'end':if(['0','1'].includes(v))s.ports[+v]=!s.ports[+v];break;
   case 'wire':if(getWire(v))s.selected=v;break;
   case 'slot':if(s.selected)placeWire(s.selected,+v);else s.slots[+v]=null;break;
   case 'wireclear':s.slots.fill(null);s.selected=null;break;
   case 'probe':if(['red','black'].includes(v))s.selected=v;break;
   case 'port':if(s.selected)placeProbe(s.selected,v);break;
   case 'route':appendRoute(v);break;
   case 'routeclear':s.path=['A'];break;
   case 'trace':if(s.tool!==d.tool){setNotice('Selecteer eerst het geschikte meetgereedschap.','error');break}if(d.ports.includes(v)){s.current=v;s.seen[v]=v===d.correct?'match':'none'}break;
   case 'inspect':if(s.tool!==d.tool){setNotice('Selecteer eerst het geschikte inspectiegereedschap.','error');break}if(d.points.includes(v)){s.current=v;s.seen[v]=v===d.defect?'defect':'good'}break;
  }
  save();render();
 }
 function drop(payload,dest){
  if(session?.phase!=='run'||!payload||!dest)return;const d=step(),s=session.state,[type,id]=payload.split(':'),[tag,arg]=dest.split(':');
  if(type==='tool'&&session.kit.includes(id)){
   s.tool=id;
   if(tag==='point'&&d.type==='place')s.position=arg;
   if(tag==='route'&&d.type==='route')appendRoute(arg);
  }else if(type==='wire'&&tag==='slot'&&d.type==='wire')placeWire(id,+arg);
  else if(type==='probe'&&tag==='port'&&d.type==='probe')placeProbe(id,arg);
  else if(type==='end'&&tag==='end'&&d.type==='wiremap'&&id===arg)s.ports[+arg]=true;
  setNotice('');save();render();
 }
 function bind(el){
 if(wired.has(el))return;wired.add(el);
 el.addEventListener('click',e=>{if(!active)return;const b=e.target.closest('[data-wo]');if(!b||b.disabled)return;if(overlay&&!['close'].includes(b.dataset.wo))return;onAction(b.dataset.wo)});
 el.addEventListener('change',e=>{if(!active||overlay)return;const {id,value}=e.target;if(!session&&id==='wo-mode'&&modes[value]){mode=value;render();return}
 if(session?.phase==='run'){if(id==='wo-diagnosis')session.state.diagnosis=value;if(id==='wo-meter'){session.state.mode=value;save();render();return}save()}});
 el.addEventListener('input',e=>{if(!active||!session||overlay)return;const {id,value}=e.target;if(session.phase==='run'){if(id==='wo-range')updateRange(value);if(id==='wo-read')session.state.read=value}if(session.phase==='report'){if(id==='wo-student')session.student=value.slice(0,140);if(id==='wo-findings')session.findings=value.slice(0,2500);if(id==='wo-resolution')session.resolution=value.slice(0,2500)}save()});
 el.addEventListener('dragstart',e=>{if(!active||overlay)return;const b=e.target.closest('[data-drag]');if(!b)return;drag=b.dataset.drag;e.dataTransfer.setData('text/plain',drag);e.dataTransfer.effectAllowed='move'});
 el.addEventListener('dragover',e=>{if(active&&drag&&e.target.closest('[data-drop]')){e.preventDefault();e.dataTransfer.dropEffect='move'}});
 el.addEventListener('drop',e=>{const b=e.target.closest('[data-drop]');if(active&&!overlay&&b&&drag){e.preventDefault();drop(drag,b.dataset.drop);drag=null}});
 el.addEventListener('dragend',()=>{drag=null});
 const move=e=>{if(!rangeDrag)return;const b=rangeDrag.getBoundingClientRect(),d=step();if(!b.width)return;updateRange(d.min+Math.max(0,Math.min(1,(e.clientX-b.left)/b.width))*(d.max-d.min))};
 el.addEventListener('pointerdown',e=>{if(!active||overlay||session?.phase!=='run'||step()?.type!=='measure')return;const t=e.target.closest('[data-wo-track]');if(!t)return;e.preventDefault();rangeDrag=t;try{t.setPointerCapture(e.pointerId)}catch{}move(e)});
 el.addEventListener('pointermove',e=>{if(active&&rangeDrag)move(e)});el.addEventListener('pointerup',()=>rangeDrag=null);el.addEventListener('pointercancel',()=>rangeDrag=null);
 el.addEventListener('keydown',e=>{if(active&&overlay&&e.key==='Escape'){e.preventDefault();onAction('close')}});
 }
 return {mount(el,tools){root=el;lookup=new Map(tools.map(t=>[t.id,t]));active=true;bind(root);render()},leave(){save();active=false;session=null;overlay=null;drag=null;rangeDrag=null;setNotice('')},summary(){return Object.fromEntries(Object.keys(modes).map(m=>[m,orders.filter(o=>db.records[m+':'+o.id]).length]))},count:orders.length};
})();
