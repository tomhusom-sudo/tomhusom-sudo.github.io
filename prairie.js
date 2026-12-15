const hero = document.querySelector('.hero');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const coarse = matchMedia('(pointer: coarse)');

function resetSign() {
  for (const property of ['--pitch', '--yaw', '--shine', '--sky-x', '--sky-y']) {
    hero.style.removeProperty(property);
  }
}

function tiltSign(event) {
  if (!motion.matches) return;
  const touch = event.pointerType === 'touch';
  if (touch) hero.classList.add('interacted');
  const bounds = hero.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  hero.style.setProperty('--pitch', (2 - y * (touch ? 28 : 14)) + 'deg');
  hero.style.setProperty('--yaw', x * (touch ? 34 : 12) + 'deg');
  hero.style.setProperty('--shine', (50 - x * 100) + '%');
  hero.style.setProperty('--sky-x', -x * 1.6 + '%');
  hero.style.setProperty('--sky-y', -y * 1.6 + '%');
}

function tiltOnScroll() {
  if (!motion.matches || !coarse.matches) return;
  const bounds = hero.getBoundingClientRect();
  if (bounds.bottom <= 0) return;
  const progress = Math.min(1, Math.max(0, -bounds.top / (bounds.height * .5)));
  hero.classList.add('interacted');
  hero.style.setProperty('--pitch', (3 - 24 * progress) + 'deg');
  hero.style.setProperty('--yaw', (-2 + 15 * progress) + 'deg');
  hero.style.setProperty('--shine', (80 - 75 * progress) + '%');
}

hero.addEventListener('pointerdown', tiltSign);
hero.addEventListener('pointermove', tiltSign);
hero.addEventListener('pointerup', event => {
  if (event.pointerType === 'touch') resetSign();
});
hero.addEventListener('pointercancel', resetSign);
hero.addEventListener('pointerleave', resetSign);
window.addEventListener('scroll', tiltOnScroll, { passive: true });
motion.addEventListener('change', resetSign);
