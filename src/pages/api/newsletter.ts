import type { APIRoute } from 'astro';
import { allowSubmission, clientKey, noteFromBody, saveNote } from '../../lib/inbox';
import { readJsonObject, RequestInputError, jsonResponse as json } from '../../lib/request-input';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!allowSubmission(`notes:${clientKey(request)}`, 6)) {
    return json({ error: 'Too many signups from this network. Try again later.' }, 429);
  }
  try {
    const body = await readJsonObject(request, 4000);
    const result = noteFromBody(body);
    if ('ignored' in result) return json({ ok: true });
    if ('error' in result) return json({ error: result.error }, 400);
    const note = await saveNote(result.note);
    return json({ ok: true, id: note.id }, 201);
  } catch (error) {
    if (error instanceof RequestInputError) return json({ error: error.message }, error.status);
    return json({ error: 'Unable to save this request. Please try the website signup form.' }, 503);
  }
};
