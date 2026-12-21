'use strict';
window.GereedschapBench=(()=>{
 const defs=window.BenchData, modes={guided:'Begeleid oefenen',solo:'Zelfstandig oefenen',test:'Toetsen'};
 const wires=[
  ['wo','Wit/oranje','#f18b25',true],['o','Oranje','#f18b25',false],['wg','Wit/groen','#26a45f',true],['b','Blauw','#2485fa',false],
  ['wb','Wit/blauw','#2485fa',true],['g','Groen','#26a45f',false],['wbr','Wit/bruin','#955834',true],['br','Bruin','#955834',false]
 ],wireOrder=wires.map(w=>w[0]),getWire=id=>wires.find(w=>w[0]===id);
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=x=>Number(x).toLocaleString('nl-NL',{maximumFractionDigits:2});
 const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const getSaved=()=>{try{return JSON.parse(localStorage.getItem('gereedschaap.werkbank.v10'))||{}}catch{return {}}};
 let saved=getSaved(),root=null,lookup=new Map(),mode='guided',active=null,state=null,hint=false,feedback='',outcome=null,drag=null,rangeDrag=null,enabled=false,enlarged=false;
 const wired=new WeakSet();
 function persist(ok){try{const stat=saved[mode]||={};const old=stat[active.id]||{attempts:0,correct:0};stat[active.id]={attempts:old.attempts+1,correct:old.correct+(ok?1:0)};localStorage.setItem('gereedschaap.werkbank.v10',JSON.stringify(saved))}catch{}}
 const action=(label,act,extra='')=>'<button data-wb="'+esc(act)+'" '+extra+'>'+esc(label)+'</button>';
 function photo(id,cls='wb-photo'){
  const p=window.toolPhotos?.[id],name=lookup.get(id)?.naam||'Gereedschap';
  return p?'<span class="'+cls+'" role="img" aria-label="'+esc(name)+'" style="background-image:url(assets/gereedschappen/'+esc(p.file)+');background-size:300% 300%;background-position:'+(p.col*50)+'% '+(p.row*50)+'%"></span>':'<span class="'+cls+' wb-missing">Tool</span>';
 }
 function showList(){
  const score=saved[mode]||{},solved=defs.filter(d=>score[d.id]?.correct>0).length;
  root.innerHTML='<div class="wb-list"><div class="wb-heading"><h2>Werkbank</h2><label>Oefenniveau <select id="wb-mode">'+Object.entries(modes).map(([v,n])=>'<option value="'+v+'" '+(v===mode?'selected':'')+'>'+n+'</option>').join('')+'</select></label></div><div class="wb-listline"><span>20 interactieve praktijksimulaties</span><span class="wb-count">'+solved+' / 20 succesvol in dit niveau</span></div><div class="wb-cards">'+defs.map(d=>'<button class="wb-card" data-group="'+esc(d.group)+'" data-wb="start:'+d.id+'">'+photo(d.tool,'wb-card-photo')+'<span><strong>'+esc(d.title)+'</strong><small>'+esc(d.group)+(score[d.id]?.correct?' · ✓':'')+'</small></span></button>').join('')+'</div><p class="wb-disclaimer">Digitale oefeningen; praktijkwerk alleen met toestemming en begeleiding.</p></div>';
 }
 function start(id){active=defs.find(d=>d.id===id);if(!active)return;
  enlarged=false;state=active.create();state.options=active.choices?mix(active.choices):null;state.wireChoices=mix(wires);state.readValue='';state.selected=null;hint=mode==='guided';feedback='';outcome=null;drag=null;rangeDrag=null;render();
 }
 function modeSelect(id,opts,val){return '<select id="'+id+'" aria-label="Meetstand"'+btnLocked()+'>'+opts.map(([v,n])=>'<option value="'+v+'" '+(val===v?'selected':'')+'>'+n+'</option>').join('')+'</select>'}
 function wireChip(id){const w=getWire(id);return w?'<span class="wb-wire-chip" style="--wire:'+w[2]+';--stripe:'+(w[3]?'#ffffff':'var(--wire)')+'"></span>':''}
 function btnLocked(){return outcome!==null?' disabled':''}
 function choiceButton(name,id,selected=false,extra=''){return action(name,id,'class="wb-choice'+(selected?' selected':'')+'"'+btnLocked()+' '+extra)}
 function trackPct(n){return Math.max(0,Math.min(100,(n-active.min)/(active.max-active.min)*100))}
 function rangeObject(){
  const a=active,s=state,p=trackPct(s.value),t=trackPct(s.target),kind=a.kind;
  let html='';
  if(kind==='level')html='<div class="wb-level-model" style="transform:rotate('+s.value+'deg)"><div class="wb-level"><i></i><div class="wb-vial"><b style="left:'+Math.max(11,Math.min(89,50+s.value*3))+'%"></b></div><i></i></div><div class="wb-wood"></div></div><div class="wb-datum"></div>';
  else if(kind==='ruler')html='<div class="wb-measure-rail"><div class="wb-measure-wood" style="width:'+t+'%"></div><div class="wb-ruler-ticks">'+Array.from({length:11},(_,i)=>'<span>'+i*2+'</span>').join('')+'</div><div class="wb-marker" style="left:'+p+'%"></div></div>';
  else if(kind==='outside'||kind==='inside'||kind==='depth'||kind==='clamp'){
    const part=kind==='inside'?'<div class="wb-hollow" style="width:'+t+'%"><span>Opening</span></div>':kind==='depth'?'<div class="wb-depth-hole" style="width:'+t+'%"><span>Uitsparing</span></div>':'<div class="wb-metal-block" style="width:'+t+'%"><span>Oefenblok</span></div>';
    html='<div class="wb-measure-rail wb-caliper '+kind+'">'+part+'<div class="wb-caliper-beam"></div><div class="wb-fixed-jaw"></div>'+(kind==='depth'?'<div class="wb-depth-rod" style="width:'+p+'%"></div>':'<div class="wb-moving-jaw" style="left:'+p+'%"></div>')+'<div class="wb-digital" style="left:'+Math.max(0,Math.min(71,p))+'%">'+fmt(s.value)+' mm</div></div>';
  } else if(kind==='torque') html='<div class="wb-torque-photo">'+photo(a.tool)+'</div><div class="wb-dial"><div class="wb-dial-tick"></div><i style="transform:rotate('+(-120+(s.value/a.max)*240)+'deg)"></i><b>'+fmt(s.value)+'<small>Nm</small></b></div>';
  else if(kind==='strip') html='<div class="wb-measure-rail wb-strip"><div class="wb-wire-base"></div><div class="wb-strip-highlight" style="width:'+p+'%"></div><div class="wb-marker" style="left:'+p+'%"></div><div class="wb-ruler-ticks">'+Array.from({length:11},(_,i)=>'<span>'+i*2+'</span>').join('')+'</div></div>';
  else if(kind==='bend')html='<div class="wb-bend"><div class="wb-pipe wb-pipe-base"></div><div class="wb-pipe wb-pipe-target" style="transform:rotate('+(-s.target)+'deg)"></div><div class="wb-pipe wb-pipe-live" style="transform:rotate('+(-s.value)+'deg)"></div><div class="wb-pipe-pivot"></div></div>';
  return html;
 }
 function toolBadge(){return '<div class="wb-tool-badge">'+photo(active.tool)+'<span>'+esc(lookup.get(active.tool)?.naam||'Gereedschap')+'</span></div>'}
 function wireSlots(){return '<div class="wb-rj45"><div class="wb-slot-label">Numerieke pinvolgorde</div><div class="wb-slots">'+state.slots.map((w,i)=>'<button class="wb-slot" data-wb="slot:'+i+'" data-drop="slot:'+i+'" aria-label="Pin '+(i+1)+(w?', '+esc(getWire(w)[1]):', leeg')+'"'+btnLocked()+'><b>'+(i+1)+'</b>'+(w?wireChip(w):'<span class="wb-slot-empty">–</span>')+'</button>').join('')+'</div><div class="wb-connector-body">RJ45</div></div>'}
 const meterReady=()=>state.mode===(active.id==='voltage'?'dc':'continuity')&&state.probes.red!==null&&state.probes.black!==null&&state.probes.red!==state.probes.black;
 const meterValue=()=>active.id==='voltage'?(state.probes.red==='+'?state.voltage:-state.voltage):null;
 function meterScene(){const s=state,volts=active.id==='voltage',ready=meterReady(),display=ready?(volts?fmt(meterValue())+' V':s.closed?'DOORGANG':'OL · OPEN'):'—';
  return '<div class="wb-meter">'+photo(active.tool)+'<div class="wb-meter-display">'+esc(display)+'</div></div><div class="wb-mock-circuit"><div class="wb-circuit-title">'+(volts?'Virtuele batterij':'Losse oefendraad')+'</div><div class="wb-circuit-ports">'+(volts?['+','−']:['A','B']).map(p=>'<button class="wb-port" data-wb="port:'+p+'" data-drop="port:'+p+'" '+btnLocked()+'>'+p+'<small>'+Object.keys(s.probes).filter(k=>s.probes[k]===p).map(k=>k==='red'?'rood':'zwart').join(' / ')+'</small></button>').join('')+'</div><div class="wb-circuit-line"></div></div>';
 }
 function testScene(){const s=state;const nums=s.fault==='swap'?[2,1,3,4,5,6,7,8]:s.fault==='open'?[1,2,3,'–',5,6,7,8]:[1,2,3,4,5,6,7,8];
  return '<div class="wb-tester-panel">'+photo(active.tool)+'<div class="wb-tester-results"><span>Wiremap</span><div><b>Main</b>'+Array.from({length:8},(_,i)=>'<i>'+(i+1)+'</i>').join('')+'</div><div><b>Remote</b>'+nums.map((n,i)=>'<i class="'+(s.ends.every(Boolean)&&n!==i+1?'wb-fault':'')+'">'+(s.ends.every(Boolean)?n:'·')+'</i>').join('')+'</div></div></div><div class="wb-test-ports">'+['Main','Remote'].map((n,i)=>'<button class="wb-port '+(s.ends[i]?'connected':'')+'" data-wb="end:'+i+'" data-drop="end:'+i+'" '+btnLocked()+'>'+n+'<small>'+(s.ends[i]?'Aangesloten':'Sluit aan')+'</small></button>').join('')+'</div>';
 }
 function stage(){
  const d=active,s=state;let art='';
  if(d.type==='range'){
    art='<div id="wb-object" class="wb-object">'+rangeObject()+'</div><div class="wb-track" data-wb-track aria-hidden="true"><div class="wb-track-line"></div><div id="wb-handle" style="left:'+trackPct(s.value)+'%" class="wb-track-handle">↔</div></div>';
  } else if(d.type==='choose'){
    art='<div class="wb-choice-target" data-drop="tool" aria-label="Gereedschap neerleggen">'+(s.chosen?photo(s.chosen):'<span class="wb-drop-plus">+</span>')+'<strong>'+esc(s.object)+'</strong><small>'+(s.chosen?'Gereedschap geplaatst':'Sleep het juiste gereedschap hierheen')+'</small></div>';
  } else if(d.type==='route'){
    art='<div class="wb-route"><div class="wb-route-line"></div>'+['A','B','C','D','E'].map(n=>'<button data-wb="route:'+n+'" data-drop="route:'+n+'" class="wb-node '+(s.path.includes(n)?'used':'')+' '+(s.path.at(-1)===n?'current':'')+'"'+btnLocked()+'>'+n+'</button>').join('')+'</div><div class="wb-route-caption">Gevolgd: '+esc(s.path.join(' → '))+'</div>';
  } else if(d.type==='wireorder')art=wireSlots();
  else if(d.type==='crimp')art='<div class="wb-crimp">'+photo(d.tool)+'<div class="wb-crimp-openings">'+['RJ45','RJ11'].map(n=>'<button data-wb="crimpport:'+n+'" data-drop="crimpport:'+n+'" class="wb-port '+(s.position===n?'connected':'')+'"'+btnLocked()+'>'+n+'<small>'+(s.position===n?(s.crimped?'Gesimuleerd gekrompen':'Geplaatst'):'Opening')+'</small></button>').join('')+'</div></div>';
  else if(d.type==='cabletest')art=testScene();
  else if(d.type==='meter')art=meterScene();
  else if(d.type==='solder')art='<div class="wb-pcb"><div class="wb-traces"></div>'+['A','B','C'].map(n=>'<button data-wb="pad:'+n+'" data-drop="pad:'+n+'" class="wb-pad '+(s.pad===n?'aimed':'')+' '+(s.pad===n&&s.joined?'joined':'')+'"'+btnLocked()+'><i></i>'+n+'</button>').join('')+'</div>';
  return '<div class="wb-stage '+esc(d.type)+'" aria-label="Virtuele werkbank">'+toolBadge()+art+'</div>';
 }
 function answerInput(placeholder){return '<label class="wb-read-label">Afgelezen waarde<input type="text" inputmode="decimal" id="wb-read" value="'+esc(state.readValue)+'" placeholder="'+esc(placeholder)+'" autocomplete="off" '+btnLocked()+'></label>'}
 function controls(){
  const d=active,s=state,locked=btnLocked();
  if(d.type==='range')return '<label class="wb-range-label">'+(d.kind==='level'?'Hoek instellen':d.kind==='bend'?'Buighoek':d.kind==='torque'?'Instelling':'Meetpunt verschuiven')+'<strong id="wb-value">'+fmt(s.value)+' '+d.unit+'</strong></label><input id="wb-range" type="range" min="'+d.min+'" max="'+d.max+'" step="'+d.step+'" value="'+s.value+'" aria-label="Meetinstrument instellen"'+locked+'>'+(d.read?answerInput(d.unit):'<p class="wb-control-note">Sleep het handvat op de werkbank of gebruik de schuifregelaar.</p>');
  if(d.type==='choose')return '<div class="wb-choices">'+s.options.map(([id,n])=>'<button class="wb-tool-choice '+(s.chosen===id?'selected':'')+'" data-wb="choose:'+id+'" draggable="'+(outcome===null)+'" data-drag="tool:'+id+'"'+locked+'>'+photo(id)+'<span>'+esc(n)+'</span></button>').join('')+'</div><p class="wb-control-note">Sleep of klik om te plaatsen.</p>';
  if(d.type==='route')return '<div class="wb-token" draggable="'+(outcome===null)+'" data-drag="route:tip">'+photo(active.tool)+'<strong>Trekveertip</strong></div><p class="wb-control-note">Klik of sleep naar het volgende knooppunt.</p>'+action('Route terugzetten','routeclear',locked);
  if(d.type==='wireorder')return '<div class="wb-wire-choices">'+s.wireChoices.map(([id,n])=>'<button class="wb-wire '+(s.selected===id?'selected':'')+'" data-wb="wire:'+id+'" data-drag="wire:'+id+'" draggable="'+(outcome===null)+'"'+locked+'>'+wireChip(id)+esc(n)+'</button>').join('')+'</div>'+action('Volgorde wissen','wireclear',locked);
  if(d.type==='crimp')return '<button class="wb-token" data-wb="crimpselect" data-drag="crimp:plug" draggable="'+(outcome===null)+'"'+locked+'><span class="wb-plug"></span> RJ45-stekker</button><p class="wb-control-note">Klik op een opening of sleep de stekker.</p>'+action('Simuleer krimpen','crimpgo','class="primary"'+(s.position===null||outcome!==null?' disabled':''));
  if(d.type==='cabletest')return '<div class="wb-probe-row">'+['A','B'].map((n,i)=>'<button class="wb-choice '+(s.ends[i]?'selected':'')+'" data-wb="end:'+i+'" data-drag="end:'+i+'" draggable="'+(outcome===null)+'"'+locked+'>'+n+' '+(s.ends[i]?'✓':'aansluiten')+'</button>').join('')+'</div><label class="wb-read-label">Diagnose<select id="wb-diagnosis"'+locked+'><option value="">Kies</option>'+[['ok','Alle pinnen correct'],['swap','Pinnen 1 en 2 verwisseld'],['open','Pin 4 onderbroken']].map(([v,n])=>'<option value="'+v+'" '+(s.diagnosis===v?'selected':'')+'>'+n+'</option>').join('')+'</select></label>';
  if(d.type==='meter'){
   const volt=d.id==='voltage';return '<label class="wb-read-label">Meetstand'+modeSelect('wb-meter-mode',[['','Kies'],['dc','V DC'],['ac','V AC'],['continuity','Doorgang']],s.mode)+'</label><div class="wb-probe-row">'+['red','black'].map(n=>'<button class="wb-choice wb-probe '+n+' '+(s.selected===n?'selected':'')+'" data-wb="probe:'+n+'" data-drag="probe:'+n+'" draggable="'+(outcome===null)+'"'+locked+'>'+(n==='red'?'Rode probe':'Zwarte probe')+'</button>').join('')+'</div><p class="wb-control-note">Kies een probe en klik een meetpunt, of sleep.</p>'+(volt?answerInput('V'):'<label class="wb-read-label">Resultaat<select id="wb-diagnosis"'+locked+'><option value="">Kies</option>'+[['closed','Doorgang'],['open','Onderbroken']].map(([v,n])=>'<option value="'+v+'" '+(s.diagnosis===v?'selected':'')+'>'+n+'</option>').join('')+'</select></label>');
  }
  if(d.type==='solder')return '<div class="wb-token" draggable="'+(outcome===null)+'" data-drag="solder:tool">'+photo(d.tool)+'<span>Virtuele soldeerbout</span></div><p class="wb-control-note">Klik of sleep naar een pad.</p>'+action('Simuleer verbinding','soldergo','class="primary"'+(s.pad===null||outcome!==null?' disabled':''));
  return '';
 }
 function zoomPanel(){
  if(!enlarged)return '';
  const drawing=active.type==='range'?rangeObject():active.type==='wireorder'?wireSlots():photo(active.tool);
  return '<div class="wb-zoom-panel" role="dialog" aria-modal="true" aria-label="Vergrote weergave"><div class="wb-zoom-head"><strong>Vergrote weergave</strong>'+action('Sluiten','zoomclose')+'</div><div class="wb-zoom-drawing">'+drawing+'</div><p class="wb-disclaimer">Digitale illustratie; geen echte maatverdeling of modelcertificering.</p></div>';
 }
 function render(){
  if(!enabled)return;if(!active){showList();return}
  root.innerHTML='<div class="wb-run"><div class="wb-heading"><div class="wb-title">'+action('← Werkbank','back')+'<h2>'+esc(active.title)+'</h2></div><span class="wb-mode-tag">'+modes[mode]+'</span></div><p class="wb-scenario">'+esc(state.scenario)+'</p><div class="wb-work">'+stage()+'<aside class="wb-controls">'+controls()+'</aside></div><div class="wb-actions">'+action('Controleer','check','class="primary"'+btnLocked())+action('Nieuwe opdracht','again')+action('Vergroot','zoom')+(mode==='test'?'':action(hint?'Aanwijzing verbergen':'Aanwijzing','hint'))+(mode==='test'?'':action('mAArtin spreekt','speak'))+'</div><div class="wb-feedback '+(outcome===true?'success':outcome===false?'error':'')+'" role="status">'+esc(feedback||(hint?active.hint:'Digitale simulatie · kies en controleer.'))+'</div>'+zoomPanel()+'</div>';
 }
 function updateRange(value){
  if(outcome!==null||active?.type!=='range')return;
  const n=Number(value);if(!Number.isFinite(n))return;
  state.value=Math.max(active.min,Math.min(active.max,Math.round((n-active.min)/active.step)*active.step+active.min));
  const obj=root.querySelector('#wb-object'),val=root.querySelector('#wb-value'),range=root.querySelector('#wb-range'),handle=root.querySelector('#wb-handle');
  if(obj)obj.innerHTML=rangeObject();if(val)val.textContent=fmt(state.value)+' '+active.unit;if(range)range.value=state.value;if(handle)handle.style.left=trackPct(state.value)+'%';
  feedback='';
 }
 const num=x=>{const s=String(x).trim().replace(',','.');return s===''?NaN:Number(s)};
 function evaluate(){
  const d=active,s=state;let ok=false,complete=true,answer='';
  switch(d.type){
   case 'range':
    complete=!d.read||Number.isFinite(num(s.readValue));
    ok=Math.abs(s.value-s.target)<.001&&(!d.read||Math.abs(num(s.readValue)-s.target)<.001);
    answer='De passende instelling of maat in deze opdracht is '+fmt(s.target)+' '+d.unit+'.';
    break;
   case 'choose':complete=!!s.chosen;ok=s.chosen===s.answer;answer='Verwachte keuze: '+d.choices.find(x=>x[0]===s.answer)[1]+'.';break;
   case 'route':complete=s.path.length>1&&s.path.at(-1)==='E';ok=s.path.join()===s.route.join();answer='Verwachte route: '+s.route.join(' → ')+'.';break;
   case 'wireorder':complete=s.slots.every(Boolean);ok=s.slots.join()===wireOrder.join();answer=d.hint;break;
   case 'crimp':complete=!!s.position&&s.crimped;ok=s.position==='RJ45'&&s.crimped;answer='De passende opening voor deze virtuele connector is RJ45.';break;
   case 'cabletest':complete=s.ends.every(Boolean)&&!!s.diagnosis;ok=s.fault===s.diagnosis;answer={ok:'Alle acht pinnen hebben de verwachte verbinding.',swap:'Pinnen 1 en 2 zijn verwisseld.',open:'Pin 4 heeft geen doorgang.'}[s.fault];break;
   case 'meter':
    complete=!!s.mode&&s.probes.red!==null&&s.probes.black!==null&&(d.id==='voltage'?Number.isFinite(num(s.readValue)):!!s.diagnosis);
    if(d.id==='voltage'){ok=meterReady()&&s.probes.red==='+'&&s.probes.black==='−'&&Math.abs(num(s.readValue)-s.voltage)<.001;answer='De virtuele batterij is '+fmt(s.voltage)+' V; de gevraagde meetrichting levert een positieve waarde.'}
    else{ok=meterReady()&&s.diagnosis===(s.closed?'closed':'open');answer=s.closed?'De gesimuleerde draad heeft doorgang.':'De gesimuleerde draad is onderbroken.'}
    break;
   case 'solder':complete=!!s.pad&&s.joined;ok=s.pad===s.target&&s.joined;answer='De werkorder vroeg pad '+s.target+'.';break;
  }
  return {complete,ok,answer};
 }
 function check(){
  if(outcome!==null)return;
  const r=evaluate();
  if(!r.complete){feedback='Maak eerst de handeling af en voer zo nodig de afgelezen waarde in.';render();return}
  persist(r.ok);
  if(r.ok){outcome=true;feedback='Goed gedaan! '+r.answer}
  else if(mode==='test'){outcome=false;feedback='Niet correct. '+r.answer}
  else {feedback='Nog niet goed. Probeer opnieuw. '+(mode==='guided'?active.hint:'Controleer je keuze of meetpunt.');}
  render();
 }
 function speak(){
  const line=feedback||(hint?active.hint:state.scenario);
  if('speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined'){
   window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(line);u.lang='nl-NL';const voices=window.speechSynthesis.getVoices();const v=voices.find(x=>x.lang.toLowerCase().startsWith('nl'));if(v)u.voice=v;window.speechSynthesis.speak(u);
  } else {feedback=line;render()}
 }
 function placeWire(id,pos){if(!getWire(id)||pos<0||pos>7)return;const previous=state.slots.indexOf(id);if(previous!==-1)state.slots[previous]=null;state.slots[pos]=id;state.selected=null}
 function placeProbe(probe,port){if(!['red','black'].includes(probe))return;const ports=active.id==='voltage'?['+','−']:['A','B'];if(!ports.includes(port))return;state.probes[probe]=port;state.selected=null}
 function appendRoute(n){if(!['A','B','C','D','E'].includes(n)||state.path.includes(n)||state.path.at(-1)==='E')return;state.path.push(n)}
 function onAction(a){
  const [k,v]=a.split(':');
  if(k==='start'){start(v);return}
  if(!active)return;
  if(k==='back'){active=null;state=null;enlarged=false;render();return}
  if(k==='again'){start(active.id);return}
  if(k==='zoom'){enlarged=true;render();root.querySelector('[data-wb="zoomclose"]')?.focus();return}
  if(k==='zoomclose'){enlarged=false;render();root.querySelector('[data-wb="zoom"]')?.focus();return}
  if(k==='speak'){speak();return}
  if(k==='hint'){hint=!hint;feedback='';render();return}
  if(k==='check'){check();return}
  if(outcome!==null)return;
  feedback='';
  switch(k){
   case 'choose':if(active.choices?.some(c=>c[0]===v))state.chosen=v;break;
   case 'route':appendRoute(v);break;
   case 'routeclear':state.path=['A'];break;
   case 'wire':state.selected=v;break;
   case 'slot':if(state.selected)placeWire(state.selected,+v);else state.slots[+v]=null;break;
   case 'wireclear':state.slots.fill(null);state.selected=null;break;
   case 'crimpselect':state.selected='plug';break;
   case 'crimpport':if(['RJ45','RJ11'].includes(v)){state.position=v;state.crimped=false}break;
   case 'crimpgo':if(state.position)state.crimped=true;break;
   case 'end':state.ends[+v]=!state.ends[+v];break;
   case 'probe':state.selected=v;break;
   case 'port':if(state.selected)placeProbe(state.selected,v);break;
   case 'pad':state.pad=v;state.joined=false;break;
   case 'soldergo':if(state.pad)state.joined=true;break;
  }
  render();
 }
 function drop(payload,destination){
  if(!active||outcome!==null||!payload||!destination)return;
  const [type,id]=payload.split(':'),[dest,arg]=destination.split(':');
  if(active.type==='choose'&&type==='tool'&&dest==='tool'){onAction('choose:'+id);return}
  if(active.type==='route'&&type==='route'&&dest==='route'){onAction('route:'+arg);return}
  if(active.type==='wireorder'&&type==='wire'&&dest==='slot')placeWire(id,+arg);
  else if(active.type==='meter'&&type==='probe'&&dest==='port')placeProbe(id,arg);
  else if(active.type==='crimp'&&type==='crimp'&&dest==='crimpport'){state.position=arg;state.crimped=false}
  else if(active.type==='cabletest'&&type==='end'&&dest==='end'&&id===arg)state.ends[+arg]=true;
  else if(active.type==='solder'&&type==='solder'&&dest==='pad'){state.pad=arg;state.joined=false}
  feedback='';render();
 }
 function bind(el){
  if(wired.has(el))return;wired.add(el);
  el.addEventListener('click',e=>{if(!enabled)return;const b=e.target.closest('[data-wb]');if(b&&!b.disabled)onAction(b.dataset.wb)});
  el.addEventListener('keydown',e=>{if(enabled&&enlarged&&e.key==='Escape'){e.preventDefault();onAction('zoomclose')}});
  el.addEventListener('change',e=>{if(!enabled)return;const {id,value}=e.target;if(id==='wb-mode'&&modes[value]){mode=value;render();return}if(!active||outcome!==null)return;if(id==='wb-meter-mode'){state.mode=value;feedback='';render()}else if(id==='wb-diagnosis')state.diagnosis=value});
  el.addEventListener('input',e=>{if(!enabled||!active||outcome!==null)return;const {id,value}=e.target;if(id==='wb-range')updateRange(value);else if(id==='wb-read')state.readValue=value});
  el.addEventListener('dragstart',e=>{if(!enabled||outcome!==null)return;const source=e.target.closest('[data-drag]');if(!source)return;drag=source.dataset.drag;e.dataTransfer.setData('text/plain',drag);e.dataTransfer.effectAllowed='move'});
  el.addEventListener('dragover',e=>{if(enabled&&drag&&e.target.closest('[data-drop]')){e.preventDefault();e.dataTransfer.dropEffect='move'}});
  el.addEventListener('drop',e=>{const b=e.target.closest('[data-drop]');if(enabled&&b&&drag){e.preventDefault();drop(drag,b.dataset.drop);drag=null}});
  el.addEventListener('dragend',()=>{drag=null});
  const move=e=>{if(!rangeDrag)return;const b=rangeDrag.getBoundingClientRect();const percent=Math.max(0,Math.min(1,(e.clientX-b.left)/b.width));updateRange(active.min+percent*(active.max-active.min))};
  el.addEventListener('pointerdown',e=>{if(!enabled||outcome!==null||active?.type!=='range')return;const t=e.target.closest('[data-wb-track]');if(!t)return;e.preventDefault();rangeDrag=t;try{t.setPointerCapture(e.pointerId)}catch{}move(e)});
  el.addEventListener('pointermove',e=>{if(enabled&&rangeDrag)move(e)});
  el.addEventListener('pointerup',()=>{rangeDrag=null});
  el.addEventListener('pointercancel',()=>{rangeDrag=null});
 }
 return {
  mount(el,tools){root=el;lookup=new Map(tools.map(t=>[t.id,t]));enabled=true;bind(root);render()},
  leave(){enabled=false;enlarged=false;active=null;state=null;drag=null;rangeDrag=null;feedback='';outcome=null},
  summary(){return Object.fromEntries(Object.keys(modes).map(k=>[k,defs.filter(d=>saved[k]?.[d.id]?.correct>0).length]))},
  count:defs.length
 };
})();
