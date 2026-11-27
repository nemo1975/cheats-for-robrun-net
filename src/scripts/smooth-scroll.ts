function navOffset(): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--floating-nav-clearance');
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 84;
}

export function smoothScrollTo(target: HTMLElement | number) {
  if (typeof target === 'number') {
    window.scrollTo({ top: Math.max(0, target - navOffset()), behavior: 'auto' });
    return;
  }

  target.scrollIntoView({ behavior: 'auto', block: 'start' });
}
