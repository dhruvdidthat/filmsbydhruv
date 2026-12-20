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
