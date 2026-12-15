const hero = document.querySelector('.hero');
const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

function resetSign() {
  for (const property of ['--pitch', '--yaw', '--shine', '--sky-x', '--sky-y']) {
    hero.style.removeProperty(property);
  }
}

hero.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType === 'touch') return;
  const bounds = hero.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  hero.style.setProperty('--pitch', (2 - y * 14) + 'deg');
  hero.style.setProperty('--yaw', x * 12 + 'deg');
  hero.style.setProperty('--shine', (50 - x * 100) + '%');
  hero.style.setProperty('--sky-x', -x * 1.6 + '%');
  hero.style.setProperty('--sky-y', -y * 1.6 + '%');
});
hero.addEventListener('pointerleave', resetSign);
motion.addEventListener('change', resetSign);
