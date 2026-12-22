/** Progressive enhancement: without JavaScript every stage remains readable. */
export function initDeliveryJourney(root: HTMLElement) {
  if (root.dataset.enhanced) return;
  const nav = root.querySelector<HTMLElement>('[data-journey-tabs]');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-journey-tab]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-journey-panel]'));
  const meter = root.querySelector<HTMLElement>('[data-journey-meter]');
  const fill = meter?.querySelector<HTMLElement>('span');
  const controls = root.querySelector<HTMLElement>('[data-journey-controls]');
  const previous = root.querySelector<HTMLButtonElement>('[data-journey-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-journey-next]');
  const counter = root.querySelector<HTMLElement>('[data-journey-counter]');
  if (!nav || !controls || !previous || !next || !counter || tabs.length !== panels.length || !tabs.length)
    return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = -1;
  let entered = false;
  const reveal = () => {
    if (reduced.matches || !entered || typeof panels[active].animate !== 'function') return;
    panels[active].getAnimations().forEach((animation) => animation.cancel());
    panels[active].animate(
      [
        { opacity: 0.35, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 280, easing: 'ease-out' },
    );
  };
  const select = (index: number, focus = false) => {
    if (index < 0 || index >= tabs.length || index === active) return;
    if (active >= 0) panels[active].getAnimations().forEach((animation) => animation.cancel());
    fill?.getAnimations().forEach((animation) => animation.cancel());
    active = index;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === active));
      tab.tabIndex = i === active ? 0 : -1;
      tab.toggleAttribute('data-complete', i < active);
      panels[i].hidden = i !== active;
      panels[i].inert = i !== active;
    });
    root.style.setProperty('--journey-progress', String((active + 1) / tabs.length));
    counter.textContent = `Stage ${active + 1} of ${tabs.length}`;
    previous.disabled = active === 0;
    next.disabled = active === tabs.length - 1;
    if (
      focus ||
      (document.activeElement === previous && previous.disabled) ||
      (document.activeElement === next && next.disabled)
    ) {
      tabs[active].focus({ preventScroll: true });
      tabs[active].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
    }
    reveal();
  };
  nav.setAttribute('role', 'tablist');
  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);
    panels[i].tabIndex = 0;
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (event) => {
      let target: number;
      if (event.key === 'ArrowRight') target = (i + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') target = (i - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = tabs.length - 1;
      else return;
      event.preventDefault();
      select(target, true);
    });
  });
  previous.addEventListener('click', () => select(active - 1));
  next.addEventListener('click', () => select(active + 1));
  select(0);
  root.dataset.enhanced = 'true';
  nav.hidden = controls.hidden = false;
  if (meter) meter.hidden = false;
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        entered = true;
        reveal();
        if (!reduced.matches && fill && typeof fill.animate === 'function')
          fill.animate([{ transform: 'scaleX(0)' }, { transform: `scaleX(${(active + 1) / tabs.length})` }], {
            duration: 600,
            easing: 'ease-out',
          });
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(root);
  } else entered = true;
}
