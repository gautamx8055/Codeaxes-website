import { knowledge } from '../../data/knowledge';
import { composeAssistantReply } from '../../lib/assistant';

export function initChatWidget() {
  type ChatMessage = { role: 'user' | 'assistant'; content: string };

  const panel = document.querySelector<HTMLElement>('[data-chat-panel]');
  const log = document.querySelector('[data-chat-log]');
  const form = document.querySelector<HTMLFormElement>('[data-chat-form]');
  const openBtn = document.querySelector<HTMLButtonElement>('[data-chat-open]');
  const closeBtn = document.querySelector('[data-chat-close]');
  const clearBtn = document.querySelector('[data-chat-clear]');
  const sendBtn = document.querySelector<HTMLButtonElement>('[data-chat-send]');
  const status = document.querySelector('[data-chat-status]');
  const input = document.querySelector<HTMLInputElement>('#chat-input');
  const lead = document.querySelector<HTMLAnchorElement>('[data-chat-lead]');
  let messages: ChatMessage[] = [];
  let lastFocused: HTMLElement | null = null;
  let busy = false;

  const siteBase = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

  const linkify = (text: string) => {
    const escape = text.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);
    return escape.replace(/(^|[\s(])(\/(?:services|about|insights|contact|faq|careers|kuroaxe)(?:\/[a-z0-9-]+)*(?:#[a-z0-9-]+)?)(?=[\s).,!?:;]|$)/gi, (_match, before: string, path: string) => `${before}<a class="text-pulse underline" href="${siteBase}${path}">${path}</a>`);
  };

  const addBubble = (role: ChatMessage['role'], content: string) => {
    const node = document.createElement('div');
    node.className =
      role === 'user'
        ? 'ml-8 rounded-2xl rounded-tr-md border border-axis/35 bg-axis/10 px-3 py-2 text-sm leading-relaxed text-paper'
        : 'mr-4 rounded-2xl rounded-tl-md border border-line bg-slate px-3 py-2 text-sm leading-relaxed text-paper';
    node.innerHTML = linkify(content).replace(/\n/g, '<br />');
    log?.appendChild(node);
    log && (log.scrollTop = log.scrollHeight);
    return node;
  };

  const setOpen = (open: boolean) => {
    if (!panel) return;
    panel.hidden = !open;
    panel.classList.toggle('hidden', !open);
    openBtn?.setAttribute('aria-expanded', String(open));
    if (open) {
      lastFocused = openBtn ?? document.activeElement as HTMLElement;
      input?.focus();
    } else {
      lastFocused?.focus();
    }
  };

  const ask = async (query: string) => {
    if (busy) return;
    busy = true;
    if (sendBtn) sendBtn.disabled = true;
    messages.push({ role: 'user', content: query });
    addBubble('user', query);
    const thinking = addBubble('assistant', 'One moment…');
    thinking.dataset.typing = 'true';
    status && (status.textContent = 'Looking across the Codeaxes site…');
    const local = composeAssistantReply(query, knowledge, messages);
    if (lead) {
      for (const source of local.sources) {
        const service = source.url.match(/^\/services\/([a-z0-9-]+)$/)?.[1];
        const industry = source.url.match(/^\/about\/industries\/([a-z0-9-]+)$/)?.[1];
        if (service) lead.dataset.consultationService = service;
        if (industry) lead.dataset.consultationIndustry = industry;
      }
      if (query.length > 40) lead.dataset.consultationRequirement = query.slice(0, 2000);
    }
    let answer = local.answer;
    try {
      const response = await fetch(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: messages.slice(-12) }),
        signal: AbortSignal.timeout(2500),
      });
      if (response.ok) {
        const payload = await response.json();
        if (typeof payload.answer === 'string' && payload.answer.trim()) answer = payload.answer;
      }
    } catch {
      status && (status.textContent = 'Answering from the published site.');
    }
    thinking.remove();
    messages.push({ role: 'assistant', content: answer });
    addBubble('assistant', answer);
    status && (status.textContent = '');
    busy = false;
    if (sendBtn) sendBtn.disabled = false;
    input?.focus();
  };

  closeBtn?.addEventListener('click', () => setOpen(false));
  clearBtn?.addEventListener('click', () => {
    messages = [];
    if (lead) { delete lead.dataset.consultationService; delete lead.dataset.consultationIndustry; delete lead.dataset.consultationRequirement; }
    log?.querySelectorAll('div').forEach((node) => node.remove());
    status && (status.textContent = 'Conversation cleared.');
  });
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input?.value.trim().slice(0, 2000);
    if (!value) return;
    if (input) input.value = '';
    void ask(value);
  });
  document.querySelectorAll<HTMLButtonElement>('[data-prompt]').forEach((button) => {
    button.addEventListener('click', () => void ask(button.textContent?.trim() ?? ''));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && panel && !panel.hidden) setOpen(false);
  });
  lead?.addEventListener('click', () => setOpen(false));

  return { open: () => setOpen(true) };
}
