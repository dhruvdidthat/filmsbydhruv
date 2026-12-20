const navigation = document.querySelector('.gallery-nav');
const filters = [...navigation.querySelectorAll('[data-filter]')];
const tiles = [...document.querySelectorAll('.project-tile')];
navigation.hidden = false;

function selectCollection(category) {
  for (const link of filters) {
    if (link.dataset.filter === category) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  for (const tile of tiles) {
    const wasHidden = tile.hidden;
    tile.hidden = category !== 'all' && tile.dataset.category !== category;
    tile.classList.toggle('enter', wasHidden && !tile.hidden);
  }
}

function applyLocation() {
  const name = location.hash.slice(1);
  const match = filters.find(link => link.dataset.filter === name);
  selectCollection(match ? name : 'all');
}

window.addEventListener('hashchange', applyLocation);
applyLocation();
