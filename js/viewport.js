'use strict';
(() => {
  const frame = document.getElementById('frame');
  function fit() {
    const scale = Math.min(innerWidth / 1000, innerHeight / 500, 1);
    frame.style.transform = 'translate(-50%, -50%) scale(' + scale + ')';
  }
  addEventListener('resize', fit, {passive:true}); fit();
})();
