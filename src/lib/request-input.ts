export class RequestInputError extends Error {
  constructor(message: string, public status: number) { super(message); }
}

/** Bound a streamed request as well as requests with a Content-Length header. */
export async function readJsonObject(request: Request, maxBytes = 24_000): Promise<Record<string, unknown>> {
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) throw new RequestInputError('Use an application/json request.', 415);
  const length = Number(request.headers.get('content-length') || 0);
  if (length > maxBytes) throw new RequestInputError('The request is too large.', 413);
  const reader = request.body?.getReader();
  if (!reader) throw new RequestInputError('A JSON object is required.', 400);
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) { await reader.cancel(); throw new RequestInputError('The request is too large.', 413); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size);
  let offset = 0;
  chunks.forEach(chunk => { bytes.set(chunk, offset); offset += chunk.byteLength; });
  let body: unknown;
  try { body = JSON.parse(new TextDecoder().decode(bytes)); }
  catch { throw new RequestInputError('Invalid JSON payload.', 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new RequestInputError('A JSON object is required.', 400);
  return body as Record<string, unknown>;
}

export const jsonResponse = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
