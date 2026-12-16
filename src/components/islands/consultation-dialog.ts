export function initConsultationDialog(dialog: HTMLDialogElement) {
  if (typeof dialog.showModal !== 'function') return;
  const form = dialog.querySelector<HTMLFormElement>('[data-consultation-form]');
  let opener: HTMLElement | null = null;
  let backdropPressed = false;

  const open = (trigger: HTMLElement) => {
    if (dialog.open) return;
    opener = trigger;
    const params = trigger instanceof HTMLAnchorElement ? new URL(trigger.href).searchParams : new URLSearchParams();
    const source = form?.elements.namedItem('lead_source');
    if (source instanceof HTMLInputElement) source.value = trigger.dataset.consultationSource || trigger.textContent?.trim() || 'Consultation popup';
    for (const name of ['service', 'industry']) {
      const select = form?.elements.namedItem(name);
      const value = trigger.getAttribute(`data-consultation-${name}`) || params.get(name);
      if (select instanceof HTMLSelectElement && value && Array.from(select.options).some(option => option.value === value)) select.value = value;
    }
    const details = form?.elements.namedItem('details');
    const project = trigger.dataset.consultationProject || params.get('project');
    if (details instanceof HTMLTextAreaElement && project && !details.value) details.value = `I’d like to discuss a project similar to ${project}. `;
    if (details instanceof HTMLTextAreaElement && trigger.dataset.consultationRequirement && !details.value) details.value = trigger.dataset.consultationRequirement;
    document.documentElement.dataset.consultationActive = '';
    dialog.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    dialog.querySelector<HTMLElement>('.consultation-body')?.scrollTo({ top: 0, behavior: 'instant' });
    dialog.querySelector<HTMLInputElement>('#consultation-name')?.focus({ preventScroll: true });
  };
  const prepare = (trigger: HTMLElement) => {
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', dialog.id);
    trigger.setAttribute('aria-expanded', 'false');
  };
  document.querySelectorAll<HTMLElement>('[data-consultation-open]').forEach(prepare);
  document.addEventListener('click', event => {
    const trigger = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-consultation-open]') : null;
    if (!trigger || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    prepare(trigger);
    open(trigger);
  });
  document.addEventListener('keydown', event => {
    const trigger = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-consultation-open]') : null;
    if (event.key === ' ' && trigger && trigger.tagName === 'A') { event.preventDefault(); open(trigger); }
  });
  dialog.querySelector('[data-consultation-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    delete document.documentElement.dataset.consultationActive;
    opener?.setAttribute('aria-expanded', 'false');
    if (opener?.isConnected && !opener.closest('[inert]') && opener.getClientRects().length) opener.focus({ preventScroll: true });
    else if (opener?.closest('[data-site-chat]')) document.querySelector<HTMLButtonElement>('[data-chat-open]')?.focus({ preventScroll: true });
    else document.querySelector<HTMLAnchorElement>('.bh-logo a')?.focus({ preventScroll: true });
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') event.stopPropagation();
    if (event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
    const controls = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]')).filter(element => element.getClientRects().length > 0);
    const first = controls[0], last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  });
  const outside = (event: MouseEvent) => {
    const rect = dialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  };
  dialog.addEventListener('pointerdown', event => { backdropPressed = event.target === dialog && outside(event); });
  dialog.addEventListener('click', event => {
    if (backdropPressed && event.target === dialog && outside(event)) dialog.close();
    backdropPressed = false;
  });
}
