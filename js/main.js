'use strict';
const el = document.getElementById('content'), nav = document.getElementById('nav');
const esc = x => String(x ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn = (label, action, attrs='') => '<button data-action="'+esc(action)+'" '+attrs+'>'+esc(label)+'</button>';
const shuffle = a => { a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a; };
function readLocal(key,fallback){try{const x=JSON.parse(localStorage.getItem(key));return x??fallback}catch{return fallback}}
function writeLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
let tools=[],cats=[],questions=[],tasks=[],stock=[],view='home',page=0,search='',cat='',current=null,tab=0,quiz=null,task=null,selected=new Set(),played=false,taskFeedback='',material=null,bench=null;
let done=new Set(readLocal('gereedschaap.done',[])), solved=new Set(readLocal('gereedschaap.tasks',[])), best=readLocal('gereedschaap.quizBest',0);
const fields=[['Waarom','waarom'],['Wanneer','wanneer'],['Hoe','werkwijze'],['Veiligheid','veiligheid'],['Fouten','veelgemaakte_fouten'],['Onderhoud','onderhoud'],['Varianten','varianten']];
let lookup = new Map(),quizMode='text';
function stopSpeech(){if('speechSynthesis' in window)speechSynthesis.cancel()}
function updateProgress(){document.getElementById('progress').textContent=done.size+' / '+tools.length+' bekeken'}
function go(v){stopSpeech();view=v;page=0;current=null;quiz=null;task=null;selected.clear();taskFeedback='';material=null;bench=null;render()}
function category(){return '<select id="cat" aria-label="Categorie"><option value="">Alle categorieën</option>'+cats.map(c=>'<option value="'+esc(c.id)+'" '+(cat===c.id?'selected':'')+'>'+esc(c.naam)+' ('+c.aantal+')</option>').join('')+'</select>'}
function pager(n,size){return '<div class="pager">'+btn('← Vorige','prev',page===0?'disabled':'')+'<span>Pagina '+(n?page+1:0)+' / '+Math.ceil(n/size)+'</span>'+btn('Volgende →','next',(page+1)*size>=n?'disabled':'')+'</div>'}
function photo(t,small=false){
 const p=window.toolPhotos?.[t.id], clazz=small?'thumb':'tool-photo';
 if(p)return '<span '+(small?'aria-hidden="true"':'role="img" aria-label="'+esc(t.naam)+'"')+' class="'+clazz+'" style="background-image:url(assets/gereedschappen/'+esc(p.file)+');background-size:300% 300%;background-position:'+(p.col*50)+'% '+(p.row*50)+'%"></span>';
 return '<span class="'+clazz+' no-photo" '+(!small?'id="photo"':'')+'>Afbeelding volgt</span>';
}
function loadIndividualPhoto(t){const slot=document.getElementById('photo');if(!slot||!t.afbeelding||t.afbeelding_status!=='bestand')return;const img=new Image();img.alt=t.naam;img.onload=()=>{if(current?.id===t.id&&document.getElementById('photo')===slot){slot.classList.remove('no-photo');slot.replaceChildren(img)}};img.src=t.afbeelding}
function killroy(){
 if(played)return;played=true;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const canvas=document.getElementById('killroy');if(!canvas)return;
 const im=new Image();im.onload=()=>{
  if(!canvas.isConnected)return;
  // Crop the eight original transparent poses; exclude the inter-frame arrows.
  const rects=[[0,0,420,391],[451,0,420,391],[899,0,420,391],[1346,0,428,391],[0,427,420,391],[451,427,420,391],[899,427,420,391],[1346,427,428,391]];
  const durations=[480,230,230,650,650,650,220,420];
  const ctx=canvas.getContext('2d');let i=0;
  function show(){if(!canvas.isConnected)return;if(i===rects.length){canvas.style.display='none';return}const [x,y,w,h]=rects[i];ctx.clearRect(0,0,430,391);ctx.drawImage(im,x,y,w,h,0,0,w,h);canvas.style.display='block';setTimeout(show,durations[i++]);}
  show();
 };im.src='assets/mascotte/maartin-killroy.png';
}
function render(){
 nav.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.view===view));updateProgress();
 if(view==='home'){
  const tiles=[['Gereedschapswand',tools.length+' gereedschappen ontdekken','catalog'],['Instructieruimte','Waarom, wanneer en hoe','instruct'],['Werkbank','Oefen een handeling','bench'],['Toetsruimte','Oefen je kennis','quiz'],['Gereedschapskoffer','Kies gereedschap voor een klus','tasks'],['Magazijn','Materialen en bevestiging','stock'],['Mijn voortgang','Bekijk wat je hebt geleerd','progress']];
  el.innerHTML='<div class="home-hero"><div><h2>Welkom bij mAArtin</h2><p>Kies een onderdeel van de werkplaats en leer met het juiste gereedschap werken.</p></div><img class="home-robot" src="assets/mascotte/maartin.png" alt="mAArtin"><canvas id="killroy" width="430" height="391" aria-hidden="true"></canvas></div><div class="tiles">'+tiles.map(([n,d,v])=>'<button data-action="go:'+v+'">'+esc(n)+'<small>'+esc(d)+'</small></button>').join('')+'</div>';killroy();return;
 }
 if(view==='catalog'||view==='instruct'){
  if(current){
   const f=fields[tab][1], value=current[f];
   const content=Array.isArray(value)?(value.length?'<ol>'+value.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol>':'Nog niet uitgewerkt.'):esc(value||'Nog niet uitgewerkt.');
   el.innerHTML='<div class="toolbar">'+btn('← Terug','back')+'<h2>'+esc(current.naam)+'</h2></div><p class="muted">'+esc(current.id)+' · '+esc(cats.find(c=>c.id===current.categorie)?.naam||current.categorie)+(current.status==='concept'?' · conceptinstructie':'')+'</p><div class="tool-detail">'+photo(current)+'<div><div class="tabs">'+fields.map(([n],i)=>btn(n,'tab:'+i,tab===i?'class="active"':'')).join('')+'</div><div class="lesson">'+content+'</div></div></div><div class="toolbar detail-actions">'+btn('Lees voor','speak','class="primary"')+btn('Stop','stop')+btn(done.has(current.id)?'✓ Bekeken':'Markeer als bekeken','done')+'</div><p class="muted">AI-illustraties: gebruik echte schaalverdelingen, profielen en specificaties bij praktijkwerk.</p>';
   loadIndividualPhoto(current);return;
  }
  const filtered=tools.filter(t=>(!cat||t.categorie===cat)&&[t.naam,t.waarom,t.wanneer,...(t.alternatieve_namen||[])].join(' ').toLowerCase().includes(search.toLowerCase()));
  page=Math.min(page,Math.max(0,Math.ceil(filtered.length/9)-1));
  el.innerHTML='<h2>'+(view==='instruct'?'Instructieruimte':'Gereedschapswand')+'</h2><div class="toolbar">'+category()+'<input id="search" placeholder="Zoek gereedschap of toepassing" value="'+esc(search)+'" aria-label="Zoeken"></div><p class="muted">'+filtered.length+' gereedschappen'+(view==='instruct'?' · kies een gereedschap voor de instructie':'')+'</p><div class="catalog-grid">'+filtered.slice(page*9,page*9+9).map(t=>'<button class="tool-card" data-action="tool:'+esc(t.id)+'">'+photo(t,true)+'<span>'+(done.has(t.id)?'✓ ':'')+esc(t.naam)+'</span></button>').join('')+'</div>'+(!filtered.length?'<p>Geen gereedschap gevonden.</p>':'')+pager(filtered.length,9);return;
 }
 if(view==='quiz'){
  if(!quiz){el.innerHTML='<h2>Toetsruimte</h2><p>Oefen tien vragen over het doel, gebruik en veiligheid van gereedschappen.</p><div class="selection">'+category()+'<select id="quizMode" aria-label="Soort oefentoets"><option value="text" '+(quizMode==='text'?'selected':'')+'>Kennisvragen</option><option value="photo" '+(quizMode==='photo'?'selected':'')+'>Herkennen op afbeelding</option></select>'+btn('Start oefentoets','startquiz','class="primary"')+'</div><p class="warning" style="margin-top:24px">Dit is een oefentoets op basis van conceptvragen, geen officiële beoordeling.</p>';return}
  if(quiz.i>=quiz.q.length){el.innerHTML='<h2>Resultaat</h2><p style="font-size:58px;font-weight:bold;color:var(--yellow)">'+quiz.score+' / '+quiz.q.length+'</p><p>'+Math.round(100*quiz.score/quiz.q.length)+'% goed.</p>'+btn('Opnieuw oefenen','restart','class="primary"');return}
  const q=quiz.q[quiz.i];
  if(quiz.mode==='photo'){
   el.innerHTML='<h2>Herken het gereedschap · '+(quiz.i+1)+' / '+quiz.q.length+'</h2><p class="muted">Score: '+quiz.score+'</p><div class="photo-quiz">'+photo({...lookup.get(q.gereedschap_id),naam:'Gereedschap om te herkennen'})+'<div><p>Welk gereedschap zie je?</p><div class="answers">'+quiz.options.map((a,i)=>btn(a,'answer:'+i,quiz.answered?'disabled class="'+(a===q.antwoord?'correct':i===quiz.chosen?'incorrect':'')+'"':'')).join('')+'</div></div></div>'+(quiz.answered?'<div class="quiz-feedback"><p class="'+(quiz.correct?'good':'bad')+'">'+(quiz.correct?'Goed!':'Juiste antwoord is groen gemarkeerd.')+'</p>'+btn('Volgende →','nextq','class="primary"')+'</div>':'');return;
  }
  el.innerHTML='<h2>Vraag '+(quiz.i+1)+' / '+quiz.q.length+'</h2><p class="muted">Score: '+quiz.score+'</p><div class="question">'+esc(q.vraag)+'</div><div class="answers">'+quiz.options.map((a,i)=>btn(a,'answer:'+i,quiz.answered?'disabled class="'+(a===q.antwoord?'correct':i===quiz.chosen?'incorrect':'')+'"':'')).join('')+'</div>'+(quiz.answered?'<div class="quiz-feedback"><p class="'+(quiz.correct?'good':'bad')+'">'+(quiz.correct?'Goed!':'Juiste antwoord is groen gemarkeerd.')+'</p>'+btn('Volgende →','nextq','class="primary"')+'</div>':'');return;
 }
 if(view==='bench'){
  if(!bench){el.innerHTML='<h2>Werkbank</h2><p>Oefen op een digitale werkbank. Kies een handeling.</p><div class="items">'+[['Waterpas afstellen','level'],['Een lengte meten','ruler'],['Schuifmaat aflezen','caliper']].map(([n,k])=>btn(n,'bench:'+k)).join('')+'</div><p class="warning" style="margin-top:20px">Dit zijn vereenvoudigde oefensimulaties, geen vervanging van praktijkles.</p>';return}
  const b=bench, level=b.kind==='level', ruler=b.kind==='ruler', label=level?'Waterpas afstellen':ruler?'Een lengte meten':'Schuifmaat aflezen';
  const unit=level?'°':ruler?'cm':'mm';
  el.innerHTML='<div class="toolbar">'+btn('← Werkbank','benchback')+'<h2>'+label+'</h2></div><p>'+ (level?'Stel de plank zo af dat de luchtbel precies tussen de streepjes staat.':ruler?'Schuif het meetpunt naar het uiteinde van het werkstuk.': 'Sluit de bekken voorzichtig rond het oefenblok. Lees de waarde af.')+'</p><div class="bench-stage">'+(level?'<div class="level-tool" id="levelTool"><div class="vial"><i></i><b id="bubble"></b><i></i></div></div>':ruler?'<div class="ruler-work" style="width:'+b.target*5+'%"></div><div class="ruler-scale">'+Array.from({length:11},(_,i)=>'<span>'+i*2+'</span>').join('')+'</div><div class="cursor" id="measureCursor"></div>':'<div class="caliper-body"><div class="caliper-block" style="width:'+b.target*4+'px"></div><div class="caliper-jaw left"></div><div class="caliper-jaw right" id="caliperJaw"></div><div class="caliper-readout" id="readout"></div></div>')+'</div><div class="toolbar bench-controls"><input type="range" id="benchRange" aria-label="'+label+'" min="'+(level?-12:0)+'" max="'+(level?12:ruler?20:70)+'" step="'+(level?1:ruler?.5:.5)+'" value="'+b.value+'"><strong id="benchValue">'+b.value.toFixed(1)+' '+unit+'</strong>'+btn('Controleer','benchcheck','class="primary"')+btn('Nieuwe oefening','bench:'+b.kind)+'</div><p id="benchFeedback" class="muted">'+esc(b.feedback||'')+'</p>';updateBench();return;
 }
 if(view==='stock'){
  el.innerHTML='<h2>Magazijn</h2><p>Kies een materiaal om de toepassing te bekijken.</p><div class="items">'+stock.slice(page*9,page*9+9).map(m=>btn(m.naam,'material:'+m.id,material?.id===m.id?'class="active"':'')).join('')+'</div>'+pager(stock.length,9)+'<p class="stock-info" id="material">'+(material?'<strong>'+esc(material.naam)+':</strong> '+esc(material.toepassing):'')+'</p>';return;
 }
 if(view==='tasks'){
  if(!task){el.innerHTML='<h2>Gereedschapskoffer</h2><p>Welke gereedschappen neem je mee? Kies een klus.</p><div class="items">'+tasks.slice(page*9,page*9+9).map(t=>btn((solved.has(t.id)?'✓ ':'')+t.titel,'task:'+t.id)).join('')+'</div>'+pager(tasks.length,9);return}
  el.innerHTML='<h2>'+esc(task.titel)+'</h2><p>'+esc(task.omschrijving)+'</p><div class="items">'+task.choices.map(t=>btn((selected.has(t.id)?'✓ ':'')+t.naam,'pick:'+t.id,selected.has(t.id)?'class="active"':'')).join('')+'</div><div class="toolbar" style="margin-top:9px">'+btn('Controleer','checktask','class="primary"')+btn('Andere klus','backtask')+'</div><p class="task-feedback" id="feedback">'+esc(taskFeedback)+'</p>';return;
 }
 if(view==='progress'){
  el.innerHTML='<h2>Mijn voortgang</h2><p><strong>'+done.size+' van '+tools.length+'</strong> gereedschappen bekeken.</p><progress class="prg" value="'+done.size+'" max="'+(tools.length||1)+'"></progress><p><strong>'+solved.size+' van '+tasks.length+'</strong> gereedschapskoffer-opdrachten goed.</p><p><strong>'+best+'%</strong> beste oefentoetsresultaat.</p><p class="warning">Voortgang wordt lokaal in deze browser opgeslagen. Bekeken inhoud en oefenscores zijn geen bewijs van praktische beheersing.</p>';return;
 }
}
function updateBench(){
 if(!bench)return;
 const b=bench, val=document.getElementById('benchValue');if(!val)return;
 val.textContent=b.value.toFixed(1)+' '+(b.kind==='level'?'°':b.kind==='ruler'?'cm':'mm');
 if(b.kind==='level'){document.getElementById('levelTool').style.transform='rotate('+b.value+'deg)';document.getElementById('bubble').style.left=(50-b.value*3)+'%'}
 if(b.kind==='ruler')document.getElementById('measureCursor').style.left=(b.value*5)+'%';
 if(b.kind==='caliper'){document.getElementById('caliperJaw').style.left=(60+b.value*4)+'px';document.getElementById('readout').textContent=b.value.toFixed(1)+' mm'}
}
function options(){const q=quiz.q[quiz.i];if(quiz.mode==='photo'){const pool=tools.filter(t=>t.id!==q.gereedschap_id&&window.toolPhotos?.[t.id]&&t.categorie===lookup.get(q.gereedschap_id)?.categorie).map(t=>t.naam);const fallback=tools.filter(t=>t.id!==q.gereedschap_id&&window.toolPhotos?.[t.id]).map(t=>t.naam);quiz.options=shuffle([q.antwoord,...shuffle([...new Set(pool)]).concat(shuffle(fallback).filter(x=>!pool.includes(x))).slice(0,3)]);quiz.answered=false;quiz.chosen=-1;return}const kind=q.id.split('-').pop();const pool=questions.filter(x=>x.id.split('-').pop()===kind&&x.antwoord!==q.antwoord).map(x=>x.antwoord);quiz.options=shuffle([q.antwoord,...shuffle([...new Set(pool)]).slice(0,3)]);quiz.answered=false;quiz.chosen=-1}
nav.addEventListener('click',e=>{const b=e.target.closest('button[data-view]');if(b&&tools.length)go(b.dataset.view)});
el.addEventListener('change',e=>{if(e.target.id==='cat'){cat=e.target.value;page=0;render()}if(e.target.id==='quizMode'){quizMode=e.target.value;render()}});
el.addEventListener('input',e=>{if(e.target.id==='benchRange'){bench.value=Number(e.target.value);bench.feedback='';document.getElementById('benchFeedback').textContent='';updateBench();return}if(e.target.id==='search'){search=e.target.value;page=0;const pos=e.target.selectionStart;render();const i=document.getElementById('search');i.focus();i.setSelectionRange(pos,pos)}});
el.addEventListener('click',e=>{
 const a=e.target.closest('button')?.dataset.action;if(!a)return;const [k,v]=a.split(':');
 if(k==='go')return go(v);
 if(k==='prev'){page--;material=null}
 if(k==='next'){page++;material=null}
 if(k==='tool'){current=lookup.get(v);tab=view==='instruct'?2:0}
 if(k==='back'){current=null;stopSpeech()}
 if(k==='tab'){tab=+v;stopSpeech()}
 if(k==='done'){done.add(current.id);writeLocal('gereedschaap.done',[...done])}
 if(k==='speak'){if(!('speechSynthesis'in window))return alert('Spraak niet beschikbaar in deze browser.');stopSpeech();const value=current[fields[tab][1]];const u=new SpeechSynthesisUtterance(current.naam+'. '+(Array.isArray(value)?value.join('. '):value||'Nog niet uitgewerkt.'));u.lang='nl-NL';const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('nl'));if(voice)u.voice=voice;speechSynthesis.speak(u);return}
 if(k==='stop'){stopSpeech();return}
 if(k==='startquiz'){const ids=new Set(tools.filter(t=>!cat||t.categorie===cat).map(t=>t.id));const photoIds=tools.filter(t=>ids.has(t.id)&&window.toolPhotos?.[t.id]&&!['ALG004', 'ALG005', 'ALG006', 'ALG031', 'ALG032', 'BOR003', 'BOR004', 'BOR005', 'BOR006', 'BOR017', 'BOR018', 'BOR019', 'BOR020', 'BOR021', 'BOR022', 'BOR023', 'BOR024', 'BOR025', 'ELT008', 'ELT009', 'ELT010', 'ELT011', 'ELT017', 'ELT018', 'ELE005', 'ICT009', 'ICT014', 'ICT018', 'BOU013', 'INS013', 'NET012', 'NET013', 'NET014', 'NET015', 'NET016', 'NET017', 'VEI011', 'VEI012', 'VEI013'].includes(t.id));const q=quizMode==='photo'?shuffle(photoIds).slice(0,10).map(t=>({gereedschap_id:t.id,antwoord:t.naam})):shuffle(questions.filter(q=>ids.has(q.gereedschap_id))).slice(0,10);if(!q.length){if(!document.getElementById('photo-quiz-empty'))el.insertAdjacentHTML('beforeend','<p id="photo-quiz-empty" class="warning" style="margin-top:12px">Voor deze categorie zijn nog geen geschikte afbeeldingsvragen beschikbaar. Kies kennisvragen of een andere categorie.</p>');return;}quiz={q,i:0,score:0,mode:quizMode};options()}
 if(k==='answer'&&!quiz.answered){quiz.answered=true;quiz.chosen=+v;quiz.correct=quiz.options[+v]===quiz.q[quiz.i].antwoord;if(quiz.correct)quiz.score++}
 if(k==='nextq'&&quiz.answered){quiz.i++;if(quiz.i<quiz.q.length)options();else{best=Math.max(best,Math.round(100*quiz.score/quiz.q.length));writeLocal('gereedschaap.quizBest',best)}}
 if(k==='restart')quiz=null;
 if(k==='bench'){const target=v==='level'?0:v==='ruler'?Math.floor(6+Math.random()*10):Math.floor(15+Math.random()*35);bench={kind:v,target,value:v==='level'?9:v==='ruler'?1:65,feedback:''}}
 if(k==='benchback')bench=null;
 if(k==='benchcheck'&&bench){const ok=Math.abs(bench.value-bench.target)<0.01;bench.feedback=ok?'Goed! '+(bench.kind==='level'?'De plank staat waterpas.':'De juiste maat is gevonden.'):'Nog niet. '+(bench.kind==='level'?'Kijk naar de positie van de luchtbel.':'Kijk naar het einde van het werkstuk.');}
 if(k==='material')material=stock.find(t=>t.id===v);
 if(k==='task'){const t=tasks.find(t=>t.id===v),ids=new Set(t.gereedschap_ids);task={...t,choices:shuffle([...tools.filter(t=>ids.has(t.id)),...shuffle(tools.filter(t=>!ids.has(t.id))).slice(0,Math.max(0,9-ids.size))])};selected.clear();taskFeedback=''}
 if(k==='pick'){selected.has(v)?selected.delete(v):selected.add(v);taskFeedback=''}
 if(k==='backtask'){task=null;selected.clear();taskFeedback=''}
 if(k==='checktask'){const ids=new Set(task.gereedschap_ids), correct=selected.size===ids.size&&[...selected].every(x=>ids.has(x));if(correct){solved.add(task.id);writeLocal('gereedschaap.tasks',[...solved])}taskFeedback=correct?'Goed! Je hebt de verwachte gereedschappen gekozen.':'Verwachte keuze: '+tools.filter(t=>ids.has(t.id)).map(t=>t.naam).join(', ')}
 render();
});
Promise.all(['gereedschappen','categorieen','vragen','opdrachten','materialen'].map(n=>fetch('data/'+n+'.json').then(r=>{if(!r.ok)throw Error(n+' ontbreekt');return r.json()}))).then(x=>{[tools,cats,questions,tasks,stock]=x;lookup=new Map(tools.map(t=>[t.id,t]));done=new Set([...done].filter(id=>lookup.has(id)));render()}).catch(e=>{el.textContent='Database kon niet worden geladen: '+e.message+'. Open via GitHub Pages en controleer de map data.'});
