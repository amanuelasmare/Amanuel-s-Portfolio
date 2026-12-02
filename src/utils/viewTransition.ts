const ATTRIBUTE = 'transitioning';
const DURATION_MS = 120;
let timer: number | undefined;

function motionDisabled(): boolean {
  return (
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.dataset.recruiter === 'true')
  );
}

export function playViewTransition(): void {
  if (motionDisabled()) {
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
