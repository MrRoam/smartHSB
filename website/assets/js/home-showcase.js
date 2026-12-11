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
  const playback = controls.querySelector('.showcase-play');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  let current = 0;
  let timer;
  let paused = false;
  let hovering = false;

  const markers = slides.map((slide, index) => {
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = 'showcase-marker';
    marker.setAttribute('aria-label', '切换到' + slide.getAttribute('aria-label'));
    marker.addEventListener('click', () => show(index));
    controls.insertBefore(marker, playback);
    slide.hidden = false;
    return marker;
  });

  function schedule() {
    clearTimeout(timer);
    const motionOff = reduced.matches || document.body.classList.contains('motion-off');
    playback.hidden = motionOff;
    if (motionOff || paused || hovering || document.hidden || hero.contains(document.activeElement)) return;
    timer = setTimeout(() => show(current + 1), 7000);
  }

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      slide.inert = position !== current;
      markers[position].setAttribute('aria-current', String(position === current));
    });
    schedule();
  }

  playback.addEventListener('click', () => {
    paused = !paused;
    playback.classList.toggle('is-paused', paused);
    playback.setAttribute('aria-label', paused ? '恢复自动轮播' : '暂停自动轮播');
    schedule();
  });
  controls.addEventListener('keydown', event => {
    if (!event.target.matches('.showcase-marker') || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    markers[current].focus();
  });
  hero.addEventListener('pointerenter', event => {
    hovering = event.pointerType === 'mouse';
    schedule();
  });
  hero.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  hero.addEventListener('focusin', schedule);
  hero.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  new MutationObserver(schedule).observe(document.body, { attributes:true, attributeFilter:['class'] });
  show(0);
  controls.hidden = false;
})();
