function spawnHearts(count) {
  const emojis = ['💕', '💖', '💗', '🌸', '✨'];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.setProperty('--drift', (Math.random() * 200 - 100) + 'px');
      heart.style.setProperty('--rot', (Math.random() * 360 - 180) + 'deg');
      heart.style.animationDuration = (3 + Math.random() * 2) + 's';
      heart.style.fontSize = (16 + Math.random() * 20) + 'px';
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 5500);
    }, i * 80);
  }
}

function initMusicToggle() {
  const audio = document.getElementById('bgMusic');
  const toggle = document.getElementById('musicToggle');
  if (!audio || !toggle) return;

  const stored = localStorage.getItem('apology-music-on');
  let playing = stored === 'true';

  function updateIcon() {
    toggle.textContent = playing ? '🔊' : '🔇';
  }

  function tryPlay() {
    audio.play().then(() => {
      playing = true;
      localStorage.setItem('apology-music-on', 'true');
      updateIcon();
    }).catch(() => {
      playing = false;
      updateIcon();
    });
  }

  if (playing) {
    tryPlay();
  }
  updateIcon();

  toggle.addEventListener('click', () => {
    if (audio.paused) {
      tryPlay();
    } else {
      audio.pause();
      playing = false;
      localStorage.setItem('apology-music-on', 'false');
      updateIcon();
    }
  });
}

document.addEventListener('DOMContentLoaded', initMusicToggle);
