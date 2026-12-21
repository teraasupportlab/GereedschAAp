'use strict';
(() => {
  const canvas = document.getElementById('intro-killroy');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx=canvas.getContext('2d');
  if (!ctx) return;
  // Eight isolated poses. Row two is vertically aligned so the hands remain
  // on the same panel edge as the first row; no illustrated bar is present.
  const source = new Image();
  const columns = [0,444,887,1331,1774];
  const frames = Array.from({length:8},(_,i)=> {
    const col=i%4;
    return [columns[col],i<4?0:425,columns[col+1]-columns[col],396];
  });
  const delays = [460,240,240,700,780,780,240,400];
  let step=0;
  source.onload=()=>{
    if(!canvas.isConnected) return;
    function next(){
      if(!canvas.isConnected) return;
      if(step===frames.length){
        canvas.hidden=true;
        ctx.clearRect(0,0,canvas.width,canvas.height);
        return;
      }
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(source,...frames[step],0,0,canvas.width,canvas.height);
      canvas.hidden=false;
      setTimeout(next,delays[step++]);
    }
    setTimeout(next,350);
  };
  source.src='assets/mascotte/maartin-killroy-zonder-balk.png';
})();
