const spaceMotion = matchMedia('(prefers-reduced-motion: no-preference)');
const spaceTouch = matchMedia('(pointer: coarse)');
const spaceSurfaces = [...document.querySelectorAll('header h1, figure a')];

function resetSpaceDepth() {
  for (const surface of spaceSurfaces) {
    surface.style.removeProperty('--pitch');
    surface.style.removeProperty('--yaw');
  }
}

for (const surface of spaceSurfaces) {
  surface.addEventListener('pointermove', event => {
    if (!spaceMotion.matches || event.pointerType === 'touch') return;
    const bounds = surface.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    surface.style.setProperty('--pitch', -y * 7 + 'deg');
    surface.style.setProperty('--yaw', x * 7 + 'deg');
  });
  surface.addEventListener('pointerleave', resetSpaceDepth);
}

let spaceFrame = 0;
window.addEventListener('scroll', () => {
  if (!spaceMotion.matches || !spaceTouch.matches || spaceFrame) return;
  spaceFrame = requestAnimationFrame(() => {
    for (const surface of spaceSurfaces) {
      const bounds = surface.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > innerHeight) continue;
      const offset = Math.max(-1, Math.min(1, (bounds.top + bounds.height / 2 - innerHeight / 2) / innerHeight));
      surface.style.setProperty('--pitch', offset * 9 + 'deg');
      surface.style.setProperty('--yaw', offset * 5 + 'deg');
    }
    spaceFrame = 0;
  });
}, { passive: true });
spaceMotion.addEventListener('change', resetSpaceDepth);
