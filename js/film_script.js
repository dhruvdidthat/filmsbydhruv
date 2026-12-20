// Let the poster behave like a loose print under a mouse. Touch needs no extra gesture.
const poster = document.querySelector('.poster-bed');
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  poster.addEventListener('pointermove', event => {
    const rect = poster.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    poster.style.setProperty('--ry', (x * 6).toFixed(2) + 'deg');
    poster.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg');
  }, { passive: true });
}

// Project a twisting strip of 35 mm film behind the reel, leaving the player unobstructed.
const canvas = document.querySelector('.film-ribbon');
const context = canvas.getContext('2d');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
if (context) {
  const stage = canvas.parentElement;
  let visible = true;
  let frame = 0;
  let aim = 0;
  let tilt = 0;
  let introStart = performance.now();

  function draw(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    const bounds = stage.getBoundingClientRect();
    const width = bounds.width;
    const height = bounds.height;
    const scale = Math.min(devicePixelRatio || 1, 1.5);
    const w = Math.round(width * scale), h = Math.round(height * scale);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.clearRect(0, 0, width, height);
    const intro = motion.matches ? Math.min(1, (now - introStart) / 2800) : 1;
    tilt = motion.matches ? tilt + (aim - tilt) * .12 : 0;
    const phase = .6 * intro + tilt * .3 + (motion.matches ? bounds.top / Math.max(height,1) * .55 : 0);
    function point(u, v) {
      const turn = u * 7.4 + phase;
      const depth = Math.sin(turn);
      return [width * u + v * 24 * depth, height * (.73 + .17 * Math.sin(u * 6 + phase))
        + v * Math.min(65,height * .1) * Math.cos(turn)];
    }
    function panel(start, end, low, high, fill) {
      const corners = [point(start, low), point(end, low), point(end, high), point(start, high)];
      context.beginPath();
      corners.forEach(([x,y], i) => i ? context.lineTo(x,y) : context.moveTo(x,y));
      context.closePath();
      context.fillStyle = fill;
      context.fill();
    }
    const count = Math.max(12, Math.round(width / 48));
    for (let i = -2; i < count + 2; i++) {
      const u = i / count;
      const colour = Math.cos(u * 7.4 + phase) > 0 ? 'rgba(246,151,137,.27)' : 'rgba(152,219,203,.28)';
      panel(u, u + 1/count, -1, 1, colour);
      panel(u+.06/count, u+.94/count, -.68, .68, 'rgba(26,13,38,.56)');
      for (const side of [-.91,.77]) {
        for (let j=0; j<3; j++) panel(u+(j+.12)/(3*count), u+(j+.58)/(3*count), side, side+.13, 'rgba(25,16,35,.82)');
      }
    }
    if (motion.matches && (intro < 1 || Math.abs(aim - tilt) > .003)) schedule();
  }
  function schedule() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  stage.addEventListener('pointermove', e => {
    if (!motion.matches || e.pointerType !== 'mouse') return;
    aim = 2 * e.clientX / stage.clientWidth - 1;
    schedule();
  }, { passive: true });
  stage.addEventListener('pointerleave', () => { aim = 0; schedule(); });
  window.addEventListener('scroll', () => { if (motion.matches) schedule(); }, { passive: true });
  window.addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(stage);
  }
  schedule();
}
if ('IntersectionObserver' in window) {
  const titles = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      titles.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.tile-section').forEach(section => titles.observe(section));
}
