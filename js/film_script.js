// The links in the markup open their media directly when JavaScript is unavailable.
const framePicks = Array.from(document.querySelectorAll('.frame-pick'));
const gateImage = document.querySelector('#gate-image');
const reelLink = document.querySelector('#play-reel');
const reelFile = reelLink.getAttribute('href');
const playLabel = document.querySelector('#play-label');
const timecode = document.querySelector('#timecode');
let startTime = 0;

function ordinaryClick(event) {
  return event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}

function showFrame(pick) {
  const shot = pick.dataset.shot;
  const seconds = Number(pick.dataset.time);
  const wholeSeconds = Math.floor(seconds);
  const timestamp = '00:' + String(wholeSeconds).padStart(2, '0');
  const frameNumber = String(Math.round((seconds - wholeSeconds) * 24)).padStart(2, '0');
  const base = 'assets/cutting-room/' + shot;
  gateImage.srcset = base + '-mid.webp 820w, ' + base + '-wide.webp 1600w';
  gateImage.src = base + '-wide.webp';
  gateImage.alt = pick.dataset.alt;
  timecode.textContent = '00:' + timestamp + ':' + frameNumber;
  startTime = seconds;
  reelLink.href = reelFile + '#t=' + seconds;
  playLabel.textContent = 'Play from ' + timestamp;
  for (const frame of framePicks) {
    frame.setAttribute('aria-pressed', String(frame === pick));
  }
}

for (const [index, pick] of framePicks.entries()) {
  pick.setAttribute('role', 'button');
  pick.setAttribute('aria-pressed', String(index === 0));
  pick.addEventListener('click', event => {
    if (!ordinaryClick(event)) return;
    event.preventDefault();
    showFrame(pick);
  });
  pick.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const last = framePicks.length - 1;
    const destinations = { ArrowRight: (index + 1) % framePicks.length, ArrowLeft: (index + last) % framePicks.length, Home: 0, End: last };
    if (event.key === ' ') {
      event.preventDefault();
      showFrame(pick);
    } else if (Object.hasOwn(destinations, event.key)) {
      event.preventDefault();
      const next = framePicks[destinations[event.key]];
      next.focus();
      showFrame(next);
    }
  });
}

const dialog = document.querySelector('#screening');
if (typeof dialog.showModal === 'function') {
  const body = dialog.querySelector('.screen-body');
  const player = body.querySelector('video');
  const sourceLink = dialog.querySelector('.screen-source');
  const originalVideo = sourceLink.href;
  const title = dialog.querySelector('#screen-title');
  let opener = null;

  function openFrom(link, heading, url, label) {
    opener = link;
    title.textContent = heading;
    sourceLink.href = url;
    sourceLink.textContent = label;
    dialog.showModal();
  }

  reelLink.setAttribute('aria-haspopup', 'dialog');
  reelLink.addEventListener('click', event => {
    if (!ordinaryClick(event)) return;
    event.preventDefault();
    body.replaceChildren(player);
    openFrom(reelLink, 'Dhruv Kumar · Showreel', originalVideo, 'Open original video');
    player.src = startTime ? reelFile + '#t=' + startTime : reelFile;
    player.play().catch(() => {
      // Native controls let the visitor start playback if the browser requires another tap.
    });
  });

  for (const link of document.querySelectorAll('[data-embed]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (!ordinaryClick(event)) return;
      event.preventDefault();
      const frame = document.createElement('iframe');
      frame.title = link.textContent.trim() + ' on Behance';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = link.dataset.embed;
      body.replaceChildren(frame);
      openFrom(link, link.textContent.trim(), link.href, 'Open this project on Behance');
    });
  }

  dialog.addEventListener('close', () => {
    if (player.hasAttribute('src')) {
      player.pause();
      player.removeAttribute('src');
      player.load();
    }
    body.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
      dialog.close();
    }
  });
}

function revealDrawer(hash) {
  const target = document.getElementById(hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

document.querySelector('.formats').addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link && ordinaryClick(event)) revealDrawer(link.hash);
});
window.addEventListener('hashchange', () => revealDrawer(location.hash));
revealDrawer(location.hash);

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
