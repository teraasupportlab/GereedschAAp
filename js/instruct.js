'use strict';
// Instructieruimte: korte lessen, schematische animaties en optionele gesproken uitleg.
window.GereedschapInstruct=(()=>{
 const lessons=window.GereedschapLessen||[],key='gereedschaap.instructie.v16';
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function read(){try{const a=JSON.parse(localStorage.getItem(key));return new Set(Array.isArray(a)?a:[])}catch{return new Set()}}
 const completed=read(), wired=new WeakSet(), revisionKey='gereedschaap.instructie.schuifmaat.v18';
 // The caliper lesson gained a required step; keep all other historical progress.
 try{if(localStorage.getItem(revisionKey)!=='complete')completed.delete('schuifmaat')}catch{}
 const areas=[...new Set(lessons.map(l=>l.area))],gSize=5,tSize=7;
 const short={schuifmaat:'Schuifmaat',schroefprofiel:'PH / PZ',strippen:'Strippen',veren:'Buig- & trekveer',esd:'ESD',wiremap:'Kabeltester',rolmaat:'Rolmaat',waterpas:'Waterpas',winkelhaak:'Winkelhaak',profielen:'Inbus / Torx',ontbramen:'Ontbramen',schroeven:'Schroevenmat',kabelzoeken:'Kabelzoeker',boortypes:'Boortypes'};
 let filter='',gPage=0,tPage=0,preview=lessons[0]?.id;
 const list=()=>lessons.filter(l=>!filter||l.area===filter);
 const pageCount=(n,size)=>Math.max(1,Math.ceil(n/size));
 let root,lookup=new Map(),active=false,current=null,step=0,frame=null,narration=null,speaking=false,visited=new Set();
 const action=(n,a,extra='')=>'<button type="button" data-ins="'+esc(a)+'" '+extra+'>'+esc(n)+'</button>';
 function photo(id,cls='in-photo'){const p=window.toolPhotos?.[id],name=lookup.get(id)?.naam||id;return p?'<span class="'+cls+'" role="img" aria-label="'+esc(name)+'" title="'+esc(name)+'" style="background-image:url(assets/gereedschappen/'+esc(p.file)+');background-size:300% 300%;background-position:'+(p.col*50)+'% '+(p.row*50)+'%"></span>':'<span class="'+cls+' in-photo-missing">'+esc(name)+'</span>'}
 function stopSpeech(){
  if(narration){narration.onend=null;narration.onerror=null;narration=null}
  speaking=false;if('speechSynthesis' in window)window.speechSynthesis.cancel();
 }
 function stopAnimation(){if(frame!==null&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(frame);frame=null}
 function animate(){
  stopAnimation();const canvas=root?.querySelector?.('#in-demo');if(!canvas||!current)return;
  const id=current.id,st=step,draw=p=>window.GereedschapDemonstraties?.draw(canvas,id,st,p);
  if(typeof requestAnimationFrame!=='function'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){draw(1);return}
  const duration=id==='schuifmaat'?(st===1||st===3?3600:st===0?3000:1900):id==='wiremap'?4800:id==='veren'&&st===2?3900:id==='strippen'&&st===1?3300:2500;let start=null;const run=now=>{if(!active||current?.id!==id||step!==st)return;start??=now;const progress=Math.min(1,(now-start)/duration),p=Math.max(0,Math.min(1,(progress-.08)/.84));draw(p);frame=progress<1?requestAnimationFrame(run):null};
  draw(0);frame=requestAnimationFrame(run);
 }
 function barArrow(a,dir,disabled,label){return action(dir==='left'?'‹':'›',a,'class="in-bar-arrow" aria-label="'+esc(label)+'" title="'+esc(label)+'" '+(disabled?'disabled':''))}
 function renderList(){
  const pool=list();
  tPage=Math.max(0,Math.min(tPage,pageCount(pool.length,tSize)-1));gPage=Math.max(0,Math.min(gPage,pageCount(areas.length,gSize)-1));
  const l=pool.find(x=>x.id===preview)||pool[0];preview=l?.id;
  const thumbs=pool.slice(tPage*tSize,(tPage+1)*tSize).map(x=>'<button type="button" class="in-lesson-thumb '+(x.id===preview?'on':'')+'" data-ins="choose:'+esc(x.id)+'" title="'+esc(x.title)+'" aria-pressed="'+(x.id===preview)+'">'+photo(x.tools[0],'in-lesson-icon')+'<span>'+esc(short[x.id]||x.title)+(completed.has(x.id)?' ✓':'')+'</span></button>').join('');
  const groups=areas.slice(gPage*gSize,(gPage+1)*gSize).map(x=>action(x,'filter:'+x,'class="in-category '+(filter===x?'on':'')+'" aria-pressed="'+(filter===x)+'" title="'+esc(x)+'"')).join('');
  const scene=l?'<div class="in-preview-images '+(l.tools.length>1?'multiple':'')+'">'+l.tools.map(id=>photo(id,'in-preview-photo')).join('')+'</div>':'';
  root.innerHTML='<div class="in-app in-browser"><div class="in-preview">'+scene+'<section class="in-preview-text"><div class="in-preview-head"><h2>Instructieruimte</h2><span>'+completed.size+' / '+lessons.length+' bekeken</span></div>'+(l?'<h3>'+esc(l.title)+'</h3><p>'+esc(l.intro)+'</p><div class="in-preview-steps">'+l.steps.map(s=>'<span>'+esc(s[0])+'</span>').join('')+'</div><div class="in-preview-bottom">'+action('▶ Open les','open:'+l.id,'class="primary"')+'<span>'+esc(l.area)+' · '+l.steps.length+' stappen'+(completed.has(l.id)?' · ✓ Bekeken':'')+'</span></div>':'<p>Kies een categorie.</p>')+'</section></div><div class="in-thumbbar" aria-label="Les-thumbnails">'+barArrow('thumbprev','left',tPage===0,'Vorige lessen')+'<div class="in-thumbgrid">'+thumbs+'</div>'+barArrow('thumbnext','right',tPage>=pageCount(pool.length,tSize)-1,'Volgende lessen')+'</div><div class="in-catbar" aria-label="Les-categorieën">'+action('Alle lessen','all','class="in-all '+(!filter?'on':'')+'" aria-pressed="'+!filter+'"')+barArrow('groupprev','left',gPage===0,'Vorige categorieën')+'<div class="in-catgrid">'+groups+'</div>'+barArrow('groupnext','right',gPage>=pageCount(areas.length,gSize)-1,'Volgende categorieën')+'</div></div>';
 }
 function renderLesson(){
  const [title,sub,text,tip]=current.steps[step],last=step===current.steps.length-1, all=current.steps.every((_,i)=>visited.has(i));
  root.innerHTML='<div class="in-app in-lesson"><div class="in-header"><div class="in-title">'+action('← Lessen','back','class="in-back"')+'<div><h2>'+esc(current.title)+'</h2><p>'+esc(current.area)+' · '+esc(sub)+'</p></div></div><span class="in-status">Stap '+(step+1)+' / '+current.steps.length+'</span></div><div class="in-main"><section class="in-visual" aria-label="Demonstratie"><div class="in-visual-top"><span>Bewegende demonstratie · model</span>'+action('↻ Opnieuw afspelen','replay','class="in-replay"')+'</div><canvas id="in-demo" width="800" height="380" role="img" aria-label="'+esc(title+'. '+text)+'">'+esc(text)+'</canvas><div class="in-tools">'+current.tools.map(id=>'<div class="in-tool-chip">'+photo(id,'in-small-photo')+'<span>'+esc(lookup.get(id)?.naam||id)+'</span></div>').join('')+'</div></section><section class="in-explanation"><div class="in-step-title"><img src="assets/mascotte/maartin.png" alt=""><h3>'+esc(title)+'</h3></div><p class="in-step-text">'+esc(text)+'</p><div class="in-tip"><strong>Let op</strong><p>'+esc(tip)+'</p></div>'+action(speaking?'■ Stop uitleg':'▶ Luister naar mAArtin',speaking?'stop':'speak','class="in-voice"')+'</section></div><div class="in-footer">'+action('‹ Vorige','prev',step===0?'disabled':'')+'<div class="in-steps" style="--in-step-count:'+current.steps.length+'" aria-label="Lesstappen">'+current.steps.map((s,i)=>action((i+1)+'. '+s[0],'step:'+i,'class="in-step '+(i===step?'on':'')+'" aria-current="'+(i===step?'step':'false')+'"')).join('')+'</div>'+(last?action(completed.has(current.id)?'✓ Bekeken':'Les afronden','finish','class="primary" '+(!all?'disabled':'')):action('Volgende ›','next','class="primary"'))+'</div></div>';
  animate();
 }
 function render(){if(!active)return;current?renderLesson():renderList()}
 function speak(){
  if(!current||!('speechSynthesis' in window))return;
  stopSpeech();const [title,,text,tip]=current.steps[step],u=new SpeechSynthesisUtterance(title+'. '+text+' Let op. '+tip);u.lang='nl-NL';const voice=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('nl'));if(voice)u.voice=voice;narration=u;speaking=true;
  const refresh=()=>{if(narration!==u)return;narration=null;speaking=false;const b=root?.querySelector?.('.in-voice');if(b){b.textContent='▶ Luister naar mAArtin';b.dataset.ins='speak'}};
  u.onend=u.onerror=refresh;window.speechSynthesis.speak(u);const b=root?.querySelector?.('.in-voice');if(b){b.textContent='■ Stop uitleg';b.dataset.ins='stop'}
 }
 function move(i){if(!current||i<0||i>=current.steps.length)return;stopSpeech();stopAnimation();step=i;visited.add(i);render()}
 function click(a){
  const [cmd,arg]=a.split(':');
  if(!current){
   if(cmd==='choose'&&list().some(l=>l.id===arg)){preview=arg;render();return}
   if(cmd==='filter'&&areas.includes(arg)){filter=arg;tPage=0;preview=list()[0]?.id;render();return}
   if(cmd==='all'){filter='';tPage=0;preview=lessons[0]?.id;render();return}
   if(cmd==='groupprev'||cmd==='groupnext'){gPage+=cmd==='groupprev'?-1:1;render();return}
   if(cmd==='thumbprev'||cmd==='thumbnext'){tPage=Math.max(0,Math.min(pageCount(list().length,tSize)-1,tPage+(cmd==='thumbprev'?-1:1)));preview=list()[tPage*tSize]?.id;render();return}
  }
  if(cmd==='open'){const l=lessons.find(x=>x.id===arg);if(!l)return;stopSpeech();stopAnimation();current=l;preview=l.id;step=0;visited=new Set([0]);render();return}
  if(cmd==='back'){stopSpeech();stopAnimation();current=null;render();return}if(!current)return;
  if(cmd==='prev')move(step-1);if(cmd==='next')move(step+1);if(cmd==='step')move(Number(arg));
  if(cmd==='replay')animate();
  if(cmd==='speak')speak();
  if(cmd==='stop'){stopSpeech();const b=root?.querySelector?.('.in-voice');if(b){b.textContent='▶ Luister naar mAArtin';b.dataset.ins='speak'}}
  if(cmd==='finish'&&step===current.steps.length-1&&current.steps.every((_,i)=>visited.has(i))){completed.add(current.id);try{if(current.id==='schuifmaat')localStorage.setItem(revisionKey,'complete');localStorage.setItem(key,JSON.stringify([...completed]))}catch{}stopSpeech();stopAnimation();current=null;render()}
 }
 function bind(el){if(wired.has(el))return;wired.add(el);el.addEventListener('click',e=>{if(!active)return;const b=e.target.closest('[data-ins]');if(b&&!b.disabled)click(b.dataset.ins)})}
 return {mount(el,tools){root=el;lookup=new Map(tools.map(t=>[t.id,t]));active=true;current=null;step=0;filter='';gPage=tPage=0;preview=lessons[0]?.id;bind(root);render()},leave(){stopAnimation();stopSpeech();active=false;current=null},summary(){return {done:lessons.filter(l=>completed.has(l.id)).length,total:lessons.length}}};
})();
