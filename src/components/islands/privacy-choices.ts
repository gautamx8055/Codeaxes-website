type Choice = { analytics: boolean; id: string; version: 1 };
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
const KEY = 'codeaxes.privacy.v1';

export function initPrivacyChoices() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-privacy-dialog]');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const id = dialog.dataset.measurementId || '';
  const banner = document.querySelector<HTMLElement>('[data-cookie-banner]');
  const checkbox = dialog.querySelector<HTMLInputElement>('[data-cookie-analytics]');
  const tracking = window as AnalyticsWindow;
  let loaded = false;
  let opener: HTMLElement | null = null;
  let choice: Choice | null = null;
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (stored?.version === 1 && stored.id === id && typeof stored.analytics === 'boolean') choice = stored;
  } catch { /* A storage restriction must not prevent privacy choices. */ }

  tracking.dataLayer ||= [];
  tracking.gtag ||= function (..._args: unknown[]) { tracking.dataLayer?.push(arguments); };
  const denied = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  tracking.gtag('consent', 'default', denied);

  const removeAnalyticsCookies = () => {
    const host = location.hostname;
    const domains = ['', host, `.${host}`];
    if (!/^\d/.test(host) && host.includes('.')) {
      const labels = host.split('.');
      for (let index = 1; index < labels.length - 1; index++) domains.push(`.${labels.slice(index).join('.')}`);
    }
    document.cookie.split(';').forEach(item => {
      const name = item.split('=')[0].trim();
      if (!/^_ga(?:_|$)|^_gid$|^_gat/.test(name)) return;
      domains.forEach(domain => { document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}${domain ? `; Domain=${domain}` : ''}`; });
    });
  };
  const apply = (allowed: boolean) => {
    if (!id) return;
    Reflect.set(window, `ga-disable-${id}`, !allowed);
    tracking.gtag?.('consent', 'update', { ...denied, analytics_storage: allowed ? 'granted' : 'denied' });
    if (!allowed) { removeAnalyticsCookies(); return; }
    if (loaded) return;
    loaded = true;
    tracking.gtag?.('js', new Date());
    let referrer = '';
    try { const url = new URL(document.referrer); referrer = `${url.origin}${url.pathname}`; } catch { /* No referrer. */ }
    tracking.gtag?.('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false, page_location: `${location.origin}${location.pathname}`, page_referrer: referrer });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    script.onerror = () => { loaded = false; script.remove(); };
    document.head.appendChild(script);
  };
  const save = (allowed: boolean) => {
    choice = { analytics: Boolean(id) && allowed, id, version: 1 };
    try { localStorage.setItem(KEY, JSON.stringify(choice)); } catch { /* Keep the choice for this page. */ }
    apply(choice.analytics);
    if (banner) banner.hidden = true;
    dialog.close();
  };
  const open = (trigger: HTMLElement) => {
    opener = trigger;
    if (checkbox) checkbox.checked = choice?.analytics || false;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLButtonElement>('[data-cookie-save]')?.focus();
  };
  document.addEventListener('click', event => {
    const trigger = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cookie-settings]') : null;
    if (trigger) { event.preventDefault(); open(trigger); }
  });
  document.querySelector('[data-cookie-accept]')?.addEventListener('click', () => save(true));
  document.querySelector('[data-cookie-reject]')?.addEventListener('click', () => save(false));
  dialog.querySelector('[data-cookie-save]')?.addEventListener('click', () => save(checkbox?.checked || false));
  dialog.querySelector('[data-cookie-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
  if (banner) banner.hidden = !id || choice !== null;
  apply(choice?.analytics || false);
  window.addEventListener('codeaxes:lead', event => {
    if (!choice?.analytics || !loaded || !id) return;
    const detail = (event as CustomEvent<{ formType?: string; source?: string; path?: string }>).detail || {};
    tracking.gtag?.('event', 'generate_lead', { form_name: detail.formType || 'Website enquiry', lead_source: detail.source || '', page_path: detail.path || location.pathname });
  });
}
