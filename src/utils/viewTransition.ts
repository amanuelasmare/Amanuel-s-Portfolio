const ATTRIBUTE = 'transitioning';
const DURATION_MS = 120;
let timer: number | undefined;

function reducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function playViewTransition(): void {
  if (reducedMotion()) {
    return;
  }

  const root = document.documentElement;
  root.setAttribute(ATTRIBUTE, 'true');

  if (timer !== undefined) {
    window.clearTimeout(timer);
  }

  timer = window.setTimeout(() => {
    root.removeAttribute(ATTRIBUTE);
    timer = undefined;
  }, DURATION_MS);
}
