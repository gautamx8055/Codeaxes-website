import { site } from '../../data/site';

export function initConsultationDialog(dialog: HTMLDialogElement) {
  if (typeof dialog.showModal !== 'function') return;
  const form = dialog.querySelector<HTMLFormElement>('[data-consultation-form]');
  const status = dialog.querySelector<HTMLElement>('[data-consultation-status]');
  const triggers = document.querySelectorAll<HTMLAnchorElement>('[data-consultation-open]');
  let opener: HTMLElement | null = null;
  let backdropPressed = false;

  const open = (trigger: HTMLElement) => {
    if (dialog.open) return;
    opener = trigger;
    document.documentElement.dataset.consultationActive = '';
    dialog.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    dialog.querySelector<HTMLElement>('.consultation-body')?.scrollTo({ top: 0, behavior: 'instant' });
    dialog.querySelector<HTMLInputElement>('#consultation-name')?.focus({ preventScroll: true });
  };

  triggers.forEach(trigger => {
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.addEventListener('click', event => {
      // Preserve the contact-page fallback for modified clicks and no JavaScript.
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(trigger);
    });
    trigger.addEventListener('keydown', event => {
      if (event.key === ' ') { event.preventDefault(); open(trigger); }
    });
  });

  dialog.querySelector('[data-consultation-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    delete document.documentElement.dataset.consultationActive;
    opener?.setAttribute('aria-expanded', 'false');
    opener?.focus({ preventScroll: true });
  });
  dialog.addEventListener('keydown', event => {
    // Escape belongs to this dialog, rather than the underlying hero sequence.
    if (event.key === 'Escape') event.stopPropagation();
    if (event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
    const controls = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]'))
      .filter(element => element.getClientRects().length > 0);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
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

  form?.addEventListener('submit', async event => {
    event.preventDefault();
    if (!status) return;
    if (!form.reportValidity()) return;
    try {
      const { submitFormspree } = await import('../../lib/formspree');
      await submitFormspree(form, new FormData(form), {
        status,
        successMessage: 'Thank you. We’ve received your request and will email you to arrange a consultation.',
        fallbackEmail: site.email,
      });
    } catch {
      status.textContent = `Could not connect. Your details are still here. Please try again or email ${site.email}.`;
    } finally {
      // Disabling the focused submit button can leave focus on the page body.
      if (dialog.open && document.hasFocus() && document.activeElement === document.body) {
        form.querySelector<HTMLButtonElement>('button[type="submit"]')?.focus({ preventScroll: true });
      }
    }
  });
}
