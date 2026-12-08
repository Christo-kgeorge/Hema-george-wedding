(() => {
  const welcome = document.getElementById('welcome');
  const openButton = document.getElementById('openInvite');
  const music = document.getElementById('music');
  const musicToggle = document.getElementById('musicToggle');
  const progress = document.getElementById('progress');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let isPlaying = false;

  function openInvitation() {
    if (welcome.classList.contains('is-open')) return;
    welcome.classList.add('is-open');
    document.body.classList.remove('locked');
    musicToggle.classList.add('visible');
    window.setTimeout(() => { welcome.hidden = true; }, 950);
    startMusic();
  }
  openButton.addEventListener('click', openInvitation);

  async function startMusic() {
    try {
      music.volume = 0.0;
      await music.play();
      isPlaying = true;
      musicToggle.classList.add('playing');
      musicToggle.setAttribute('aria-label', 'Pause background music');
      musicToggle.title = 'Pause music';
      let volume = 0;
      const fade = window.setInterval(() => {
        volume = Math.min(.48, volume + .025);
        music.volume = volume;
        if (volume >= .48) window.clearInterval(fade);
      }, 90);
    } catch (_) {
      isPlaying = false;
    }
  }
  function stopMusic() {
    music.pause();
    isPlaying = false;
    musicToggle.classList.remove('playing');
    musicToggle.setAttribute('aria-label', 'Play background music');
    musicToggle.title = 'Play music';
  }
  musicToggle.addEventListener('click', () => isPlaying ? stopMusic() : startMusic());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && isPlaying) stopMusic();
  });

  const weddingTime = new Date('2027-01-14T11:00:00+05:30').getTime();
  const countdownIds = ['days', 'hours', 'minutes', 'seconds'];
  function updateCountdown() {
    const remaining = Math.max(0, weddingTime - Date.now());
    const values = [
      Math.floor(remaining / 86400000),
      Math.floor((remaining % 86400000) / 3600000),
      Math.floor((remaining % 3600000) / 60000),
      Math.floor((remaining % 60000) / 1000)
    ];
    countdownIds.forEach((id, index) => {
      document.getElementById(id).textContent = String(values[index]).padStart(2, '0');
    });
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('in-view'));
  }

  function updateProgress() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  if (!reduceMotion) {
    const layer = document.getElementById('petals');
    for (let i = 0; i < 13; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${15 + Math.random() * 16}s`;
      petal.style.animationDelay = `${-Math.random() * 25}s`;
      petal.style.opacity = `${.2 + Math.random() * .35}`;
      petal.style.transform = `scale(${.6 + Math.random() * .8})`;
      layer.appendChild(petal);
    }
  }
})();