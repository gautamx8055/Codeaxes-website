import type { APIRoute } from 'astro';
import { site } from '../../data/site';
import { allowSubmission, clientKey, enquiryFromBody, saveEnquiry } from '../../lib/inbox';
import { readJsonObject, RequestInputError, jsonResponse as json } from '../../lib/request-input';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!allowSubmission(`contact:${clientKey(request)}`)) {
    return json({ error: `Too many enquiries from this network. Email ${site.email}.` }, 429);
  }
  try {
    const body = await readJsonObject(request);
    const result = enquiryFromBody(body);
    if ('ignored' in result) return json({ ok: true });
    if ('errors' in result) return json({ error: 'Check the form and try again.', errors: result.errors }, 400);
    const enquiry = await saveEnquiry(result.enquiry);
    return json({ ok: true, id: enquiry.id }, 201);
  } catch (error) {
    if (error instanceof RequestInputError) return json({ error: error.message }, error.status);
    return json({ error: 'Unable to save this enquiry. Please use the website form or email the team.' }, 503);
  }
};
