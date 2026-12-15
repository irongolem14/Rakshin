document.addEventListener('DOMContentLoaded', () => {
  const page = document.getElementById('page3');
  if (!page) return;

  const flames = Array.from(page.querySelectorAll('.fire'));
  const message = page.querySelector('.birthday-message');
  const decor = page.querySelector('.cake-decor');

  if (flames.length !== 5 || !message || !decor) {
    console.error('Birthday cake celebration markup is incomplete.');
    return;
  }

  const colors = ['#ff69b4', '#ffd700', '#8ee3f5', '#9cdb72', '#ff9b54'];
  const decorations = [
    ['balloon', 7],
    ['gift', 4],
    ['sparkle', 8],
    ['confetti', 8],
    ['firework', 4],
    ['emoji', 8]
  ];

  decorations.forEach(([type, count]) => {
    for (let i = 0; i < count; i++) {
      const item = document.createElement('span');
      item.className = `cake-decor-item cake-decor-item--${type}`;
      item.style.setProperty('--left', `${Math.random() * 100}%`);
      item.style.setProperty('--top', `${Math.random() * 100}%`);
      item.style.setProperty('--delay', `${-Math.random() * 8}s`);
      item.style.setProperty('--duration', `${5 + Math.random() * 8}s`);
      item.style.setProperty('--decor-color', colors[Math.floor(Math.random() * colors.length)]);

      if (type === 'emoji') {
        const emojis = ['🎂', '🎁', '🎈', '✨', '🌟', '💖'];
        item.textContent = emojis[i % emojis.length];
      }

      decor.appendChild(item);
    }
  });

  let candlesRemaining = flames.length;

  flames.forEach((flame, index) => {
    flame.addEventListener('click', () => {
      const candle = flame.parentElement;
      if (!candle || candle.classList.contains('is-off')) return;

      candle.classList.add('is-off');
      flame.disabled = true;
      flame.style.display = 'none';
      flame.setAttribute('aria-label', `Candle ${index + 1} is blown out`);
      candlesRemaining -= 1;

      if (candlesRemaining > 0) return;

      message.hidden = false;
      if (typeof window.triggerConfetti === 'function') {
        window.triggerConfetti({ count: 80 });
      }
    });
  });
});
