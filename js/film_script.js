/* =============================================
   CUSTOM CURSOR
   ============================================= */

const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateTrail() {
  trailX += (mouseX - trailX) * 0.14;
  trailY += (mouseY - trailY) * 0.14;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

document.addEventListener('mouseleave', () => {
  cursor.style.opacity = '0';
  cursorTrail.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
  cursor.style.opacity = '1';
  cursorTrail.style.opacity = '1';
});

/* =============================================
   NAVBAR — scroll state
   ============================================= */

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* =============================================
   SCROLL REVEAL
   ============================================= */

const revealEls = document.querySelectorAll('[data-reveal]');

const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${i * 0.06}s`;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

/* =============================================
   HERO — parallax on scroll
   ============================================= */

const heroVideo = document.getElementById('heroVideo');
const heroAudioToggle = document.getElementById('heroAudioToggle');

if (heroVideo) {
  heroVideo.loop = true;
  heroVideo.muted = false;
  heroVideo.volume = 1;

  const updateHeroAudioButton = () => {
    if (!heroAudioToggle) return;

    const icon = heroAudioToggle.querySelector('i');
    const label = heroAudioToggle.querySelector('span');
    const isMuted = heroVideo.muted;

    heroAudioToggle.setAttribute('aria-pressed', String(isMuted));
    heroAudioToggle.setAttribute('aria-label', isMuted ? 'Unmute video audio' : 'Mute video audio');

    if (icon) {
      icon.className = isMuted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
    }

    if (label) {
      label.textContent = isMuted ? 'Unmute Audio' : 'Mute Audio';
    }
  };

  const tryAutoplayWithAudio = async () => {
    try {
      await heroVideo.play();
    } catch (error) {
      heroVideo.muted = true;
      updateHeroAudioButton();

      try {
        await heroVideo.play();
      } catch (mutedError) {
        // Leave the native browser fallback behavior if autoplay is fully blocked.
      }
    }
  };

  updateHeroAudioButton();
  tryAutoplayWithAudio();

  if (heroAudioToggle) {
    heroAudioToggle.addEventListener('click', async () => {
      heroVideo.muted = !heroVideo.muted;
      updateHeroAudioButton();

      try {
        await heroVideo.play();
      } catch (error) {
        // Ignore play rejection and keep the button state in sync.
      }
    });
  }

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroVideo.style.transform = `translateY(${y * 0.2}px)`;
    }
  }, { passive: true });
}

/* =============================================
   ALSO TILES — staggered reveal
   ============================================= */

const alsoTiles = document.querySelectorAll('.also-tile');

const tileObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 120);
      tileObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

alsoTiles.forEach(tile => {
  tile.style.opacity = '0';
  tile.style.transform = 'translateY(24px)';
  tile.style.transition = 'opacity .65s cubic-bezier(.16,1,.3,1), transform .65s cubic-bezier(.16,1,.3,1)';
  tileObserver.observe(tile);
});

/* =============================================
   PHOTOGRAPHY MARQUEE LOOP
   ============================================= */

const photoTrack = document.getElementById('photoTrack');

if (photoTrack) {
  const originalCards = Array.from(photoTrack.children);
  const firstCard = originalCards[0];
  const cardWidth = firstCard ? firstCard.offsetWidth : 320;
  const gap = 20;
  const step = cardWidth + gap;
  const itemCount = originalCards.length;
  const totalWidth = itemCount * step;

  originalCards.forEach(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    photoTrack.appendChild(clone);
  });

  let position = 0;
  let speed = 0.22;
  const photoCarousel = document.querySelector('#photography .photo-carousel');
  const photoPrev = photoCarousel?.querySelector('.carousel-button.prev');
  const photoNext = photoCarousel?.querySelector('.carousel-button.next');

  const update = () => {
    position += speed;
    if (position >= totalWidth) {
      position -= totalWidth;
    }
    photoTrack.style.transform = `translateX(${-position}px)`;
    requestAnimationFrame(update);
  };

  const scrollBy = (direction) => {
    position = (position + direction * step + totalWidth) % totalWidth;
    photoTrack.style.transition = 'transform .45s cubic-bezier(.16,1,.3,1)';
    photoTrack.style.transform = `translateX(${-position}px)`;
    window.setTimeout(() => {
      photoTrack.style.transition = 'none';
    }, 460);
  };

  if (photoPrev) {
    photoPrev.addEventListener('click', () => scrollBy(-1));
  }

  if (photoNext) {
    photoNext.addEventListener('click', () => scrollBy(1));
  }

  photoCarousel?.addEventListener('mouseenter', () => {
    speed = 0;
  });

  photoCarousel?.addEventListener('mouseleave', () => {
    speed = 0.22;
  });

  update();
}

const shortFilmCarousel = document.querySelector('.short-film-carousel');
const shortFilmTrack = shortFilmCarousel?.querySelector('.photo-track');

if (shortFilmCarousel && shortFilmTrack) {
  const originalCards = Array.from(shortFilmTrack.children);
  const cardWidth = 460;
  const totalWidth = originalCards.length * cardWidth;
  let position = 0;
  let speed = 0.35;
  const prevButton = shortFilmCarousel.querySelector('.carousel-button.prev');
  const nextButton = shortFilmCarousel.querySelector('.carousel-button.next');

  originalCards.forEach(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    shortFilmTrack.appendChild(clone);
  });

  const updatePosition = () => {
    position += speed;
    if (position >= totalWidth) {
      position -= totalWidth;
    }
    shortFilmTrack.style.transform = `translateX(${-position}px)`;
    requestAnimationFrame(updatePosition);
  };

  const moveByCard = (direction) => {
    position = (position + direction * cardWidth + totalWidth) % totalWidth;
    shortFilmTrack.style.transition = 'transform .45s cubic-bezier(.16,1,.3,1)';
    shortFilmTrack.style.transform = `translateX(${-position}px)`;
    window.setTimeout(() => {
      shortFilmTrack.style.transition = 'none';
    }, 460);
  };

  if (prevButton) {
    prevButton.addEventListener('click', () => moveByCard(-1));
  }

  if (nextButton) {
    nextButton.addEventListener('click', () => moveByCard(1));
  }

  shortFilmCarousel.addEventListener('mouseenter', () => {
    speed = 0;
  });

  shortFilmCarousel.addEventListener('mouseleave', () => {
    speed = 0.35;
  });

  updatePosition();
}

/* =============================================
   AD FILMS — AUTO-SCROLLING CAROUSEL
   ============================================= */

const adFilmCarousel = document.querySelector('.ad-film-carousel');
const adFilmTrack = adFilmCarousel?.querySelector('.ad-films-track');

if (adFilmCarousel && adFilmTrack) {
  const originalCards = Array.from(adFilmTrack.children);
  const gap = parseFloat(getComputedStyle(adFilmTrack).gap) || 20;
  const cardWidth = originalCards[0]?.getBoundingClientRect().width || 320;
  const step = cardWidth + gap;
  const totalWidth = originalCards.length * step;
  const prevButton = adFilmCarousel.querySelector('.carousel-button.prev');
  const nextButton = adFilmCarousel.querySelector('.carousel-button.next');

  originalCards.forEach(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('a, button, iframe').forEach(element => {
      if (element.tagName !== 'IFRAME') element.setAttribute('tabindex', '-1');
    });
    adFilmTrack.appendChild(clone);
  });

  let position = 0;
  let speed = 0.28;

  const updateAdFilms = () => {
    position = (position + speed) % totalWidth;
    adFilmTrack.style.transform = `translateX(${-position}px)`;
    requestAnimationFrame(updateAdFilms);
  };

  const moveAdFilmByCard = direction => {
    position = (position + direction * step + totalWidth) % totalWidth;
    adFilmTrack.style.transition = 'transform .45s cubic-bezier(.16,1,.3,1)';
    adFilmTrack.style.transform = `translateX(${-position}px)`;
    window.setTimeout(() => {
      adFilmTrack.style.transition = 'none';
    }, 460);
  };

  prevButton?.addEventListener('click', () => moveAdFilmByCard(-1));
  nextButton?.addEventListener('click', () => moveAdFilmByCard(1));

  adFilmCarousel.addEventListener('mouseenter', () => {
    speed = 0;
  });
  adFilmCarousel.addEventListener('mouseleave', () => {
    speed = 0.28;
  });

  updateAdFilms();
}
