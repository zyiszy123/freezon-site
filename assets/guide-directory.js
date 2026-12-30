const filters = document.querySelector('.guide-filters');
const cards = document.querySelectorAll('.guide-list [data-scene]');
const count = document.querySelector('.guide-list-count');
const countLabel = count.textContent;

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  const selected = button.dataset.filter;
  for (const option of filters.children) {
    option.setAttribute('aria-pressed', String(option === button));
  }
  let visible = 0;
  for (const card of cards) {
    card.hidden = selected !== 'all' && selected !== card.dataset.scene;
    if (!card.hidden) visible++;
  }
  count.textContent = countLabel.replace(String(cards.length), String(visible));
});
