(() => {
  'use strict';

  const enabled = true;
  const endsAt = Date.parse('2027-01-05T00:00:00+08:00');
  if (!enabled || Date.now() >= endsAt || document.querySelector('.seasonal-snow')) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const createSnow = () => {
    const layer = document.createElement('div');
    layer.className = 'seasonal-snow';
    layer.setAttribute('aria-hidden', 'true');
    const count = window.matchMedia('(max-width: 600px)').matches ? 18 : 34;
    for (let index = 0; index < count; index += 1) {
      const flake = document.createElement('i');
      flake.className = 'seasonal-snowflake';
      const left = (index * 37) % 101;
      const duration = 8 + ((index * 5) % 8);
      const delay = -((index * 3) % duration);
      const drift = ((index % 2 ? 1 : -1) * (12 + ((index * 11) % 30)));
      flake.style.setProperty('--snow-left', `${left}%`);
      flake.style.setProperty('--snow-duration', `${duration}s`);
      flake.style.setProperty('--snow-delay', `${delay}s`);
      flake.style.setProperty('--snow-drift', `${drift}px`);
      layer.append(flake);
    }
    return layer;
  };

  let snow;
  let timer;
  function update() {
    clearTimeout(timer);
    const remaining = endsAt - Date.now();
    if (remaining <= 0 || reducedMotion.matches || document.hidden) {
      snow?.remove();
      if (remaining <= 0) {
        reducedMotion.removeEventListener('change', update);
        document.removeEventListener('visibilitychange', update);
      }
      return;
    }
    snow ??= createSnow();
    if (!snow.isConnected) document.body.append(snow);
    timer = setTimeout(update, Math.min(remaining, 2147483647));
  }

  reducedMotion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  update();
})();
