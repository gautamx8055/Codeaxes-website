import './booking.css';
type Appointment = {
  reference: string;
  status: string;
  version: number;
  start: string;
  end: string;
  timeZone: string;
  manageToken: string;
  meeting: string;
};
export function initBooking(root: HTMLElement, context?: URLSearchParams) {
  if (root.dataset.initialized) return;
  root.dataset.initialized = 'true';
  const q = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const status = q('[data-booking-status]'),
    fallback = q('[data-booking-fallback]'),
    scheduler = q('[data-booking-scheduler]'),
    success = q('[data-booking-success]'),
    zone = q<HTMLSelectElement>('[data-booking-timezone]'),
    date = q<HTMLSelectElement>('[data-booking-date]'),
    days = q('[data-booking-dates]'),
    times = q('[data-booking-times]'),
    review = q('[data-booking-review]'),
    form = root.querySelector<HTMLFormElement>('[data-booking-form]');
  const manage = root.dataset.mode === 'manage',
    endpoint = root.dataset.endpoint!;
  let slots: { start: string; end: string }[] = [],
    selected = '',
    booking: Appointment | undefined,
    requestKey = crypto.randomUUID(),
    operationKey = crypto.randomUUID(),
    busy = false;
  let payload: Record<string, unknown> | undefined;
  const params = context || new URLSearchParams(location.search);
  for (const name of ['service', 'industry']) {
    const select = form?.elements.namedItem(name) as HTMLSelectElement | null;
    if (select && Array.from(select.options).some((o) => o.value === params.get(name)))
      select.value = params.get(name)!;
  }
  const day = (iso: string) =>
    new Intl.DateTimeFormat('en-CA', {
      timeZone: zone.value,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date(iso));
  const full = (iso: string) =>
    new Intl.DateTimeFormat('en-GB', { timeZone: zone.value, dateStyle: 'full', timeStyle: 'short' }).format(
      new Date(iso),
    ) + ` (${zone.value})`;
  const api = async (action: string, body?: unknown) => {
    const r = await fetch(endpoint + action, {
      method: body ? 'POST' : 'GET',
      headers: body ? { 'content-type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(15000),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || 'Scheduling is unavailable. Please try again.');
    return data;
  };
  const error = (e: unknown) => {
    status.textContent = e instanceof Error ? e.message : 'Please try again.';
    status.setAttribute('role', 'alert');
  };
  const lock = (value: boolean) => {
    busy = value;
    root
      .querySelectorAll<HTMLButtonElement | HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        'button, input, select, textarea',
      )
      .forEach((b) => (b.disabled = value));
  };
  const resetReview = () => {
    review.hidden = true;
    if (form) form.hidden = false;
  };
  function showTimes() {
    selected = '';
    resetReview();
    times.replaceChildren();
    q('[data-booking-selection]').textContent = 'Choose an available time.';
    days
      .querySelectorAll('button')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.date === date.value)));
    for (const s of slots.filter((s) => day(s.start) === date.value)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = new Intl.DateTimeFormat('en-GB', {
        timeZone: zone.value,
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short',
      }).format(new Date(s.start));
      b.setAttribute('aria-label', full(s.start));
      b.setAttribute('aria-pressed', 'false');
      b.onclick = () => {
        selected = s.start;
        requestKey = crypto.randomUUID();
        operationKey = crypto.randomUUID();
        resetReview();
        times.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        q('[data-booking-selection]').textContent = full(s.start);
      };
      times.append(b);
    }
  }
  function showDates() {
    const dates = [...new Set(slots.map((s) => day(s.start)))];
    days.replaceChildren();
    date.replaceChildren(new Option('Choose a date', ''));
    for (const d of dates) {
      const representative = slots.find((s) => day(s.start) === d)!;
      const label = new Intl.DateTimeFormat('en-GB', {
        timeZone: zone.value,
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      }).format(new Date(representative.start));
      date.add(new Option(label, d));
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.date = d;
      b.textContent = label;
      b.setAttribute('aria-pressed', 'false');
      b.onclick = () => {
        date.value = d;
        showTimes();
      };
      days.append(b);
    }
    showTimes();
    if (!dates.length)
      status.textContent =
        'No times are currently available. Please send a project enquiry to arrange a consultation.';
  }
  const zones = typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : ['Asia/Kolkata','Europe/London','America/New_York','Asia/Dubai'];
  const local = Intl.DateTimeFormat().resolvedOptions().timeZone;
  for (const name of [...new Set([local, 'Asia/Kolkata', 'UTC', ...zones])]) zone.add(new Option(name, name));
  zone.value = local;
  zone.onchange = showDates;
  date.onchange = showTimes;
  const load = async () => {
    const data = await api('availability');
    if (!data.enabled) {
      scheduler.hidden = true;
      if (!manage) fallback.hidden = false;
      status.textContent = manage
        ? 'Online scheduling is unavailable. Contact Codeaxes for help.'
        : 'Arrange a consultation';
      return false;
    }
    slots = data.slots;
    q('[data-booking-duration]').textContent =
      `${data.duration}-minute consultation. Times below are shown in your timezone. Availability is managed by Codeaxes.`;
    fallback.hidden = true;
    scheduler.hidden = false;
    showDates();
    status.textContent = 'Choose a date and time, then review your details.';
    return true;
  };
  function showResult(b: Appointment) {
    booking = b;
    scheduler.hidden = true;
    fallback.hidden = true;
    success.hidden = false;
    success.replaceChildren();
    const title = document.createElement('h3');
    title.textContent =
      b.status === 'cancelled' ? 'Your consultation is cancelled.' : 'Your consultation is confirmed.';
    const detail = document.createElement('p');
    detail.textContent = `${full(b.start)}. Reference: ${b.reference}`;
    const note = document.createElement('p');
    note.textContent =
      b.status === 'cancelled'
        ? 'Cancellation emails are queued for you and the team.'
        : 'Confirmation emails are queued for you and the team. ' + b.meeting;
    const link = document.createElement('a');
    link.href =
      endpoint.replace(/api\/booking\/$/, 'booking/manage') + '#token=' + encodeURIComponent(b.manageToken);
    link.textContent = 'Manage this consultation';
    success.append(title, detail, note, link);
    success.focus();
    status.textContent = '';
  }
  const prepare = () => {
    if (!selected) {
      error(new Error('Choose an available time first.'));
      return;
    }
    review.hidden = false;
    if (form) form.hidden = true;
    q('[data-booking-review-text]').textContent =
      full(selected) + (payload ? ` · ${payload.name} · ${payload.email}` : '');
    review.focus();
  };
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(form));
    payload = {
      ...data,
      consent: data.consent === 'on',
      timeZone: zone.value,
      start: selected,
      source: location.pathname,
      requestKey,
    };
    prepare();
  });
  form?.addEventListener('input', () => {
    requestKey = crypto.randomUUID();
  });
  q('[data-booking-edit]').onclick = resetReview;
  q('[data-booking-confirm]').onclick = async () => {
    if (busy || !selected) return;
    lock(true);
    try {
      const data = manage
        ? await api('change', {
            token: booking?.manageToken,
            action: 'reschedule',
            version: booking?.version,
            start: selected,
            requestKey: operationKey,
          })
        : await api('create', { ...payload, start: selected, timeZone: zone.value, requestKey });
      showResult(data.booking);
      if (!manage)
        window.dispatchEvent(
          new CustomEvent('codeaxes:lead', {
            detail: { formType: 'Consultation booking', source: 'booking', path: location.pathname },
          }),
        );
    } catch (e) {
      error(e);
      resetReview();
    } finally {
      lock(false);
    }
  };
  q('[data-booking-reschedule]')?.addEventListener('click', prepare);
  q('[data-booking-cancel]')?.addEventListener('click', async () => {
    if (busy || !booking) return;
    if (!confirm('Cancel this consultation?')) return;
    lock(true);
    try {
      const data = await api('change', {
        token: booking.manageToken,
        action: 'cancel',
        version: booking.version,
        requestKey: operationKey,
      });
      showResult(data.booking);
    } catch (e) {
      error(e);
    } finally {
      lock(false);
    }
  });
  (async () => {
    try {
      if (manage) {
        const token = new URLSearchParams(location.hash.slice(1)).get('token');
        history.replaceState(null, '', location.pathname);
        if (!token) throw new Error('Open the management link from your confirmation email.');
        const data = await api('manage', { token });
        booking = data.booking;
        zone.value = booking!.timeZone;
        status.textContent = `Appointment ${booking!.status}: ${full(booking!.start)}. Reference: ${booking!.reference}`;
        if (booking!.status === 'cancelled') {
          showResult(booking!);
          return;
        }
        await load();
        status.textContent = `Current appointment: ${full(booking!.start)}. Choose a new time or cancel below.`;
      } else await load();
    } catch (e) {
      error(e);
      if (!manage) fallback.hidden = false;
    }
  })();
}
