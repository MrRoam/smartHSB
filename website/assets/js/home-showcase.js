(() => {
  const hero = document.querySelector('.showcase');
  if (!hero) return;
  const slides = Array.from(hero.querySelectorAll('.showcase-track > [data-hero-slide]'));
  if (slides.length < 2) return;

  const controls = hero.querySelector('.showcase-controls');
  const status = controls.querySelector('output');
  let current = 0;
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => { slide.hidden = position !== current; });
    status.textContent = (current + 1) + ' / ' + slides.length;
  }

  controls.querySelector('[data-prev]').onclick = () => show(current - 1);
  controls.querySelector('[data-next]').onclick = () => show(current + 1);
  controls.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  show(0);
  controls.hidden = false;
})();
