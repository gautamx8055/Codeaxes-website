import { submitFormspree } from '../../lib/formspree';
export function initContactForms(root: ParentNode = document) {
  root.querySelectorAll<HTMLFormElement>('[data-contact-form]').forEach((form) => {
    if (form.dataset.initialized) return;
    form.dataset.initialized = 'true';
    const status = form.querySelector<HTMLElement>('[data-form-status]');
    if (!status) return;
    form.noValidate = true;
    const showErrors = (errors: Record<string, string>) => {
      form.querySelectorAll<HTMLElement>('[data-error-for]').forEach((node) => {
        const field = node.dataset.errorFor ?? '';
        const message = errors[field];
        node.textContent = message ?? '';
        node.hidden = !message;
        const input = form.elements.namedItem(field);
        if (!(input instanceof HTMLElement)) return;
        node.id ||= `${input.id}-error`;
        input.setAttribute('aria-describedby', node.id);
        input.setAttribute('aria-invalid', String(Boolean(message)));
      });
    };
    const params = new URLSearchParams(location.search);
    for (const name of ['service', 'industry']) {
      const select = form.elements.namedItem(name),
        value = params.get(name);
      if (
        select instanceof HTMLSelectElement &&
        value &&
        Array.from(select.options).some((option) => option.value === value)
      )
        select.value = value;
    }
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const value = (name: string) => String(data.get(name) ?? '').trim();
      const errors: Record<string, string> = {};
      if (value('name').length < 2) errors.name = 'Enter your name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) errors.email = 'Enter a valid business email.';
      if (value('company').length < 2) errors.company = 'Enter your company.';
      const digits = value('phone').replace(/\D/g, '');
      if (
        value('phone') &&
        (digits.length < 7 || digits.length > 15 || !/^[+\d\s().-]+$/.test(value('phone')))
      )
        errors.phone = 'Enter a reachable phone number, or leave this blank.';
      for (const name of ['industry', 'service', 'timeline'])
        if (!value(name)) errors[name] = `Choose ${name === 'industry' ? 'an industry' : `a ${name}`}.`;
      if (value('details').length < 20) errors.details = 'Add at least 20 characters about your project.';
      if (value('enquiry_consent') !== 'yes')
        errors.enquiry_consent = 'Please confirm we may respond to your enquiry.';
      showErrors(errors);
      if (Object.keys(errors).length) {
        status.textContent = 'Please correct the highlighted fields.';
        form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
        return;
      }
      const fallbackEmail = form.dataset.fallbackEmail;
      if (!fallbackEmail) return;
      await submitFormspree(form, data, {
        status,
        successMessage: `Thank you. We’ve received your enquiry and will reply by email. You can also reach us at ${fallbackEmail}.`,
        fallbackEmail,
        onFieldErrors: showErrors,
      });
      if (form.closest('dialog[open]') && document.hasFocus() && document.activeElement === document.body)
        form.querySelector<HTMLButtonElement>('button[type="submit"]')?.focus({ preventScroll: true });
    });
  });
}
