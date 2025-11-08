(() => {
  const wrapper = document.getElementById('wrapper');
  const layers = Array.from(document.querySelectorAll('.layer'));

  const mouseXSpan = document.getElementById('mouse-x');
  const mouseYSpan = document.getElementById('mouse-y');
  const mouseCXSpan = document.getElementById('mouse-cx');
  const mouseCYSpan = document.getElementById('mouse-cy');


  const state = layers.map(() => ({ tx: 0, ty: 0, x: 0, y: 0 }));

  
  function handleMove(e) {
    const rect = wrapper.getBoundingClientRect();
    const fromLeftX = Math.round(e.clientX - rect.left);
    const fromLeftY = Math.round(e.clientY - rect.top);

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const fromCenterX = Math.round(e.clientX - centerX);
    const fromCenterY = Math.round(e.clientY - centerY);

    
    mouseXSpan.textContent = fromLeftX;
    mouseYSpan.textContent = fromLeftY;
    mouseCXSpan.textContent = fromCenterX;
    mouseCYSpan.textContent = fromCenterY;

    layers.forEach((layer, i) => {
      const speedAttr = layer.getAttribute('data-speed');
      const speed = speedAttr ? parseFloat(speedAttr) : 0.05;
    
      const tx = -fromCenterX * speed;
      const ty = -fromCenterY * speed;
      state[i].tx = tx;
      state[i].ty = ty;
    });
  }


  function lerp(a, b, n) { return (1 - n) * a + n * b; }

 
  function animate() {
    layers.forEach((layer, i) => {
      const st = state[i];
      
      const smooth = 0.12;
      st.x = lerp(st.x, st.tx, smooth);
      st.y = lerp(st.y, st.ty, smooth);
    
      layer.style.transform = `translate3d(${st.x}px, ${st.y}px, 0)`;
    });
    requestAnimationFrame(animate);
  }

  wrapper.addEventListener('mousemove', handleMove, { passive: true });

 
  wrapper.addEventListener('touchmove', (ev) => {
    if (ev.touches && ev.touches[0]) handleMove(ev.touches[0]);
  }, { passive: true });

  requestAnimationFrame(animate);

})();
