for (const root of document.querySelectorAll('.tour')) {
  const view = root.querySelector('.window');
  const strip = view.querySelector('.strip');
  const slides = [...strip.children];
  const count = slides.length;
  const tabs = [...root.querySelectorAll('[data-jump]')];
  const toggle = root.querySelector('.play');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const clone = (slide) => {
    const copy = slide.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    return copy;
  };
  strip.prepend(clone(slides[count - 1]));
  strip.append(clone(slides[0]));
  let current = 0,
    timer,
    settle,
    drag,
    wheelEnd,
    wheelDistance = 0,
    wheeled = false;
  let paused = reduce.matches,
    visible = false,
    hovering = false,
    keyboard = false;
  const speed = 6500;
  const messages = JSON.parse(document.querySelector('#translations').textContent);
  const copy = () => messages[document.documentElement.lang];
  if (!copy()) continue;
  const mod = (n) => ((n % count) + count) % count;
  const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
  const place = (n, dx = 0) =>
    (strip.style.transform = 'translate3d(' + (-(1 + n) * step() + dx) + 'px,0,0)');
  function schedule() {
    clearTimeout(timer);
    if (!visible || document.hidden || paused || hovering || keyboard || drag) return;
    timer = setTimeout(() => move(1), speed);
  }
  function rebase() {
    clearTimeout(settle);
    strip.classList.remove('moving');
    place(current);
  }
  function move(delta) {
    if (strip.classList.contains('moving')) rebase();
    const destination = current + delta;
    current = mod(destination);
    root.querySelector('.position b').textContent = String(current + 1).padStart(2, '0');
    tabs.forEach((t, i) => t.setAttribute('aria-pressed', i === current));
    const active = tabs[current];
    const bar = active.parentElement;
    bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2;
    slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(current !== i)));
    if (reduce.matches || Math.abs(delta) > 1) rebase();
    else {
      void strip.offsetWidth;
      strip.classList.add('moving');
      place(destination);
      settle = setTimeout(rebase, 660);
    }
    schedule();
  }
  function displayPlay() {
    root.classList.toggle('paused', paused);
    toggle.setAttribute('aria-label', paused ? copy().play : copy().pause);
    toggle.title = toggle.getAttribute('aria-label');
    schedule();
  }
  toggle.addEventListener('click', () => {
    paused = !paused;
    if (!paused) {
      hovering = false;
      keyboard = false;
    }
    displayPlay();
  });
  for (const button of root.querySelectorAll('[data-step]'))
    button.onclick = () => move(Number(button.dataset.step));
  tabs.forEach((t, i) => (t.onclick = () => move(i - current)));
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    move(e.key === 'ArrowRight' ? 1 : -1);
    if (tabs.includes(e.target)) tabs[current].focus({ preventScroll: true });
  });
  root.addEventListener('focusin', (e) => {
    keyboard = e.target.matches(':focus-visible');
    schedule();
  });
  root.addEventListener('focusout', () => {
    keyboard = false;
    schedule();
  });
  view.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') {
      hovering = true;
      schedule();
    }
  });
  view.addEventListener('pointerleave', () => {
    hovering = false;
    schedule();
  });
  view.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    rebase();
    drag = { id: e.pointerId, x: e.clientX };
    view.setPointerCapture(e.pointerId);
    view.classList.add('drag');
    schedule();
  });
  view.addEventListener('pointermove', (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = ((e.clientX - drag.x) * view.offsetWidth) / view.getBoundingClientRect().width;
    place(current, Math.min(step(), Math.max(-step(), dx)));
  });
  function endDrag(e) {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    drag = null;
    view.classList.remove('drag');
    move(e.type === 'pointerup' && Math.abs(dx) > 35 ? -Math.sign(dx) : 0);
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    view.addEventListener(type, endDrag);
  view.addEventListener(
    'wheel',
    (e) => {
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (!dx || (!e.shiftKey && Math.abs(dx) <= Math.abs(e.deltaY))) return;
      e.preventDefault();
      clearTimeout(wheelEnd);
      wheelEnd = setTimeout(() => {
        wheeled = false;
        wheelDistance = 0;
      }, 180);
      wheelDistance += dx * (e.deltaMode === 1 ? 16 : 1);
      if (!wheeled && Math.abs(wheelDistance) > 35) {
        wheeled = true;
        move(Math.sign(wheelDistance));
      }
    },
    { passive: false },
  );
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio >= 0.28;
      schedule();
    },
    { threshold: [0, 0.28] },
  ).observe(view);
  new ResizeObserver(rebase).observe(view);
  document.addEventListener('visibilitychange', schedule);
  reduce.addEventListener('change', () => {
    paused = reduce.matches;
    displayPlay();
  });
  document.addEventListener('freezon:languagechange', displayPlay);
  slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== 0)));
  rebase();
  displayPlay();
}
