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

const screening = document.querySelector('.film-screening');
const player = screening.querySelector('.screening-player');
const source = screening.querySelector('.screening-source');

if (typeof screening.showModal === 'function') {
  for (const link of document.querySelectorAll('.film-tile[data-player]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      const title = link.querySelector('.film-caption').innerText.replace(/\s+/g, ' ').trim();
      screening.querySelector('h3').textContent = title;
      source.href = link.href;
      source.textContent = link.hostname === 'drive.google.com' ? 'Watch on Google Drive ↗' : 'Watch on Instagram ↗';

      const frame = document.createElement('iframe');
      frame.title = title;
      frame.allow = 'autoplay; fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      frame.src = link.dataset.player;
      player.replaceChildren(frame);
      screening.showModal();
    });
  }

  screening.addEventListener('close', () => player.replaceChildren());
}
