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
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  let current = 0;
  let timer;

  const markers = slides.map((slide, index) => {
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = 'showcase-marker';
    marker.setAttribute('aria-label', '切换到' + slide.getAttribute('aria-label'));
    marker.addEventListener('click', () => show(index));
    controls.append(marker);
    slide.hidden = false;
    return marker;
  });

  function schedule() {
    clearTimeout(timer);
    const motionOff = reduced.matches || document.body.classList.contains('motion-off');
    if (motionOff || document.hidden || hero.contains(document.activeElement) && document.activeElement.matches(':focus-visible')) return;
    timer = setTimeout(() => show(current + 1), 7000);
  }

  function show(index) {
    const previous = current;
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      slide.classList.toggle('slide-incoming', previous !== current && position === current);
      slide.classList.toggle('slide-outgoing', previous !== current && position === previous);
      slide.inert = position !== current;
      markers[position].setAttribute('aria-current', String(position === current));
    });
    schedule();
  }

  controls.addEventListener('keydown', event => {
    if (!event.target.matches('.showcase-marker') || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    markers[current].focus();
  });
  hero.addEventListener('focusin', schedule);
  hero.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  new MutationObserver(schedule).observe(document.body, { attributes:true, attributeFilter:['class'] });
  show(0);
  controls.hidden = false;
})();
