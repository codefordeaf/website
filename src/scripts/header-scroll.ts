const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0;

function stopScroll() {
  cancelAnimationFrame(frame);
}

// Let the next gesture or history navigation take over immediately.
for (const event of ['wheel', 'pointerdown', 'touchstart', 'keydown', 'popstate', 'pagehide']) {
  window.addEventListener(event, stopScroll, { passive: true });
}

for (const link of document.querySelectorAll<HTMLAnchorElement>('.masthead a[href^="#"]')) {
  link.addEventListener('click', event => {
    if (reducedMotion.matches || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;

    event.preventDefault();
    stopScroll();
    const start = window.scrollY;
    const root = document.documentElement;
    const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const top = start + target.getBoundingClientRect().top - padding;
    const end = Math.max(0, Math.min(top, root.scrollHeight - root.clientHeight));
    const distance = end - start;

    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    target.focus({ preventScroll: true });
    if (!distance) return;

    const duration = Math.min(800, 280 + Math.abs(distance) * 0.3);
    const started = performance.now();
    function step(now: number) {
      const progress = reducedMotion.matches ? 1 : Math.min(1, Math.max(0, now - started) / duration);
      const eased = (1 - Math.cos(Math.PI * progress)) / 2;
      window.scrollTo({ top: start + distance * eased, behavior: 'instant' });
      if (progress < 1) frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  });
}
