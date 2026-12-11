(() => {
  const hero = document.querySelector('.showcase');
  if (!hero) return;
  const art = hero.querySelector('.showcase-art');
  const parallax = matchMedia('(prefers-reduced-motion:no-preference) and (hover:hover) and (pointer:fine) and (min-width:960px)');
  if (art) {
    art.addEventListener('pointermove', event => {
      if (!parallax.matches || document.body.classList.contains('motion-off')) return;
      const box = art.getBoundingClientRect();
      art.style.setProperty('--shift-x', ((event.clientX - box.left) / box.width - 0.5) * 10 + 'px');
      art.style.setProperty('--shift-y', ((event.clientY - box.top) / box.height - 0.5) * 10 + 'px');
    });
    art.addEventListener('pointerleave', () => {
      art.style.removeProperty('--shift-x');
      art.style.removeProperty('--shift-y');
    });
  }

  const slides = Array.from(hero.querySelectorAll('.showcase-track > [data-hero-slide]'));
  if (slides.length < 2) return;

  const controls = hero.querySelector('.showcase-controls');
  const status = controls.querySelector('output');
  let current = 0;
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => { slide.inert = position !== current; });
    status.textContent = (current + 1) + ' / ' + slides.length;
  }

  controls.querySelector('[data-prev]').onclick = () => show(current - 1);
  controls.querySelector('[data-next]').onclick = () => show(current + 1);
  controls.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  slides.forEach(slide => { slide.hidden = false; });
  show(0);
  controls.hidden = false;
})();
