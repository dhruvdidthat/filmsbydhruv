const reelLink = document.querySelector('#play');
const dialog = document.querySelector('#screening');
const player = dialog?.querySelector('video');

if (reelLink && dialog && player) {
  reelLink.addEventListener('click', event => {
    if (typeof dialog.showModal !== 'function' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    player.src = reelLink.href;
    player.play().catch(() => {
      // Native controls and the direct link remain available if playback is blocked.
    });
  });

  dialog.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.load();
  });
}
