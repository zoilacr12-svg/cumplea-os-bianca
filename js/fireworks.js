(() => {
  const canvas = document.getElementById('fireworks');
  const ctx = canvas.getContext('2d');
  const toggle = document.getElementById('fireworksToggle');
  const toggleText = document.getElementById('toggleText');
  let width, height, particles = [], rockets = [], active = true, lastLaunch = 0;
  const colors = ['#f8d88d', '#e9a8e8', '#a9d9ff', '#ffffff', '#f4b7a4'];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize); resize();

  function launch(x = Math.random() * width, targetY = height * (.18 + Math.random() * .38)) {
    rockets.push({ x, y: height + 5, targetY, vx: (Math.random() - .5) * 1.2, vy: -(7 + Math.random() * 2), color: colors[Math.floor(Math.random()*colors.length)] });
  }
  function burst(x, y, color) {
    const count = 48 + Math.floor(Math.random() * 35);
    for (let i=0; i<count; i++) {
      const angle = Math.PI * 2 * i / count, speed = 1.2 + Math.random() * 3.8;
      particles.push({ x, y, vx: Math.cos(angle)*speed, vy: Math.sin(angle)*speed, alpha:1, decay:.009 + Math.random()*.012, radius:1 + Math.random()*1.5, color });
    }
  }
  function frame(time) {
    ctx.clearRect(0,0,width,height);
    if (active && time - lastLaunch > 850 + Math.random()*700) {
      launch(width*(.15 + Math.random()*.7)); lastLaunch = time;
    }
    rockets = rockets.filter(r => {
      r.x += r.vx; r.y += r.vy; r.vy += .045;
      ctx.beginPath(); ctx.arc(r.x,r.y,2,0,Math.PI*2); ctx.fillStyle=r.color; ctx.fill();
      if (r.y <= r.targetY || r.vy >= 0) { burst(r.x,r.y,r.color); return false; }
      return true;
    });
    particles = particles.filter(p => p.alpha > 0);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += .035; p.vx *= .992; p.alpha -= p.decay;
      ctx.globalAlpha = Math.max(0,p.alpha); ctx.fillStyle=p.color;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.radius,0,Math.PI*2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  toggle.addEventListener('click', () => {
    active = !active;
    toggle.classList.toggle('paused', !active);
    toggle.setAttribute('aria-pressed', String(active));
    toggleText.textContent = active ? 'Fuegos artificiales: activos' : 'Fuegos artificiales: pausados';
    if (active) launch(width*.5, height*.3);
  });
  // Un pequeño espectáculo inicial.
  setTimeout(() => { if (active) { launch(width*.28, height*.28); launch(width*.72, height*.22); } }, 500);
})();