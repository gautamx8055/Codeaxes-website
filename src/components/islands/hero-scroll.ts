const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => value * value * (3 - 2 * value);

export function initHeroScroll(hero: HTMLElement): () => void {
  const stage = hero.querySelector<HTMLElement>('[data-hero-stage]');
  const content = hero.querySelector<HTMLElement>('[data-hero-content]');
  const heading = hero.querySelector<HTMLElement>('[data-hero-heading]');
  const logo = document.querySelector<HTMLElement>('[data-brand-header] .bh-logo');
  const steps = Array.from(hero.querySelectorAll<HTMLElement>('[data-hero-step]'));
  const chrome = Array.from(document.querySelectorAll<HTMLElement>('[data-brand-header], .site-footer, [data-site-chat]'));
  if (!stage || !content || !heading || steps.length !== 3) {
    delete document.documentElement.dataset.heroIntro;
    return () => {};
  }

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  const restoring = navigation?.type === 'back_forward' || navigation?.type === 'reload';
  const ranges = [[0.04, 0.26], [0.2, 0.58], [0.52, 0.88]];
  let enabled = false;
  let distance = 0;
  let start = 0;
  let headingShift = 0;
  let logoX = 0;
  let logoY = 0;
  let logoScale = 1;
  let frame = 0;
  let restoreFrame = 0;
  let running: boolean | undefined;

  const setRunning = (next: boolean) => {
    if (next === running) return;
    running = next;
    hero.dataset.heroState = next ? 'revealing' : 'complete';
    document.documentElement.dataset.heroIntro = next ? 'active' : 'complete';
    chrome.forEach(element => { element.inert = next; });
  };

  const paint = () => {
    frame = 0;
    if (!enabled) return;
    const progress = clamp((scrollY - start) / distance);
    hero.dataset.heroProgress = progress.toFixed(4);
    setRunning(progress < 1);
    const headingProgress = ease(clamp(progress / 0.65));
    hero.style.setProperty('--hero-heading-shift', `${headingShift * (1 - headingProgress)}px`);
    if (logo) {
      // Dock the same logo just before the header background and links arrive.
      const remaining = 1 - ease(clamp(progress / 0.95));
      logo.style.setProperty('--hero-logo-x', `${logoX * remaining}px`);
      logo.style.setProperty('--hero-logo-y', `${logoY * remaining}px`);
      logo.style.setProperty('--hero-logo-scale', String(1 + (logoScale - 1) * remaining));
    }
    steps.forEach((step, index) => {
      const [from, to] = ranges[index];
      const amount = ease(clamp((progress - from) / (to - from)));
      step.style.setProperty('--hero-step-opacity', String(amount));
      step.style.setProperty('--hero-step-shift', `${(1 - amount) * 18}px`);
      step.style.setProperty('--hero-step-visibility', amount === 0 ? 'hidden' : 'visible');
      step.inert = amount < 1;
    });
  };

  const schedule = () => {
    if (enabled && !frame) frame = requestAnimationFrame(paint);
  };

  const disable = (preservePosition = false) => {
    const previousDistance = enabled ? distance : 0;
    const y = scrollY;
    enabled = false;
    cancelAnimationFrame(frame);
    frame = 0;
    setRunning(false);
    hero.removeAttribute('data-hero-enhanced');
    hero.style.removeProperty('--hero-viewport');
    hero.style.removeProperty('--hero-distance');
    hero.style.removeProperty('--hero-heading-shift');
    logo?.style.removeProperty('--hero-logo-x');
    logo?.style.removeProperty('--hero-logo-y');
    logo?.style.removeProperty('--hero-logo-scale');
    steps.forEach(step => {
      step.style.removeProperty('--hero-step-opacity');
      step.style.removeProperty('--hero-step-shift');
      step.style.removeProperty('--hero-step-visibility');
      step.inert = false;
    });
    if (preservePosition && previousDistance) {
      scrollTo({ top: Math.max(start, y - previousDistance), behavior: 'instant' });
    }
  };

  const measure = () => {
    if (!enabled) return;
    if (innerHeight < 560) { disable(true); return; }
    const previousDistance = distance;
    const y = scrollY;
    hero.dataset.heroEnhanced = '';
    hero.style.setProperty('--hero-viewport', `${innerHeight}px`);
    distance = Math.round(innerHeight * 0.95);
    hero.style.setProperty('--hero-distance', `${distance}px`);
    hero.style.setProperty('--hero-heading-shift', '0px');
    if (logo) {
      logo.style.setProperty('--hero-logo-x', '0px');
      logo.style.setProperty('--hero-logo-y', '0px');
      logo.style.setProperty('--hero-logo-scale', '1');
      const target = logo.getBoundingClientRect();
      logoScale = innerWidth < 640 ? 1.15 : 1.35;
      logoX = (document.documentElement.clientWidth - target.width * logoScale) / 2 - target.left;
      logoY = Math.max(24, Math.min(48, innerHeight * 0.05)) - target.top;
    }
    const stageRect = stage.getBoundingClientRect();
    const headingRect = heading.getBoundingClientRect();
    start = hero.getBoundingClientRect().top + scrollY;
    headingShift = stageRect.top + stageRect.height / 2 - (headingRect.top + headingRect.height / 2);
    // Keep all content readable if larger text or a small viewport cannot fit.
    const style = getComputedStyle(stage);
    if (content.getBoundingClientRect().height + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) > innerHeight) {
      disable(true);
      return;
    }
    if (previousDistance && previousDistance !== distance) {
      const relativeY = y - start;
      const nextY = relativeY < previousDistance
        ? start + relativeY / previousDistance * distance
        : y + distance - previousDistance;
      scrollTo({ top: Math.max(0, nextY), behavior: 'instant' });
    }
    paint();
  };

  const finish = (focusContent = false) => {
    if (!enabled) return;
    scrollTo({ top: start + distance, behavior: 'instant' });
    paint();
    if (focusContent) {
      const main = document.getElementById('main');
      main?.setAttribute('tabindex', '-1');
      main?.focus({ preventScroll: true });
    }
  };

  const onKey = (event: KeyboardEvent) => {
    if (running && event.key === 'Escape') { event.preventDefault(); finish(true); }
  };
  const onSkip = (event: MouseEvent) => {
    if (running && event.target instanceof Element && event.target.closest('a.skip-link')) {
      event.preventDefault();
      finish(true);
    }
  };
  const onMotion = () => { if (motion.matches) disable(true); };

  const savePosition = () => {
    if (!enabled) return;
    const previousState = history.state && typeof history.state === 'object' ? history.state : {};
    history.replaceState({ ...previousState, codeaxesHeroIntro: { scroll: scrollY, distance } }, '');
  };
  const restorePosition = () => {
    if (!enabled) return;
    const saved = history.state?.codeaxesHeroIntro;
    if (!saved || !Number.isFinite(saved.scroll) || !(saved.distance > 0)) return;
    const top = saved.scroll < saved.distance
      ? saved.scroll / saved.distance * distance
      : saved.scroll + distance - saved.distance;
    scrollTo({ top, behavior: 'instant' });
    paint();
  };
  const onPageShow = (event: PageTransitionEvent) => {
    if (restoring || event.persisted) {
      cancelAnimationFrame(restoreFrame);
      restoreFrame = requestAnimationFrame(restorePosition);
    } else schedule();
  };

  if (motion.matches || location.hash || innerHeight < 560 || document.documentElement.dataset.heroIntro === 'bypassed') {
    disable();
  } else {
    try {
      document.documentElement.dataset.heroIntro = 'measuring';
      enabled = true;
      measure();
      if (restoring) restorePosition();
    } catch { disable(true); }
  }

  const onFonts = () => { if (enabled) measure(); };
  document.fonts.ready.then(onFonts);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('pageshow', onPageShow);
  window.addEventListener('pagehide', savePosition);
  document.addEventListener('keydown', onKey);
  document.addEventListener('click', onSkip);
  motion.addEventListener('change', onMotion);

  return () => {
    disable();
    cancelAnimationFrame(restoreFrame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', measure);
    window.removeEventListener('pageshow', onPageShow);
    window.removeEventListener('pagehide', savePosition);
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('click', onSkip);
    motion.removeEventListener('change', onMotion);
  };
}
