import assert from 'node:assert/strict';
import { createServer } from 'vite';
const server = await createServer({ configFile: false, server: { middlewareMode: true }, appType: 'custom' });
try {
  const { readJsonObject } = await server.ssrLoadModule('/src/lib/request-input.ts');
  const { enquiryFromBody } = await server.ssrLoadModule('/src/lib/inbox.ts');
  const { composeAssistantReply } = await server.ssrLoadModule('/src/lib/assistant.ts');
  const { knowledge } = await server.ssrLoadModule('/src/data/knowledge.ts');
  const json = body => new Request('https://test.invalid/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
  assert.deepEqual(await readJsonObject(json('{"name":"Example"}')), { name: 'Example' });
  for (const body of ['null', '[]', 'true', '"text"', '{broken']) await assert.rejects(readJsonObject(json(body)), { status: 400 });
  await assert.rejects(readJsonObject(new Request('https://test.invalid', { method: 'POST', body: '{}' })), { status: 415 });
  const bytes = new TextEncoder().encode(JSON.stringify({ note: 'x'.repeat(25000) }));
  const stream = new ReadableStream({ start(controller) { controller.enqueue(bytes.slice(0, 12000)); controller.enqueue(bytes.slice(12000)); controller.close(); } });
  await assert.rejects(readJsonObject(new Request('https://test.invalid', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: stream, duplex: 'half' })), { status: 413 });
  const form = { name: 'Example', email: 'qa@example.com', company: 'Example', service: 'not-sure', industry: 'not-sure', timeline: 'exploring', details: 'A scoped project requirement for validation.', enquiry_consent: 'yes' };
  assert.ok('enquiry' in enquiryFromBody(form), 'Budget is optional');
  assert.ok(enquiryFromBody({ ...form, enquiry_consent: '' }).errors.enquiry_consent);
  assert.ok(enquiryFromBody({ ...form, industry: 'invented' }).errors.industry);
  assert.ok(enquiryFromBody({ ...form, phone: 'call-me' }).errors.phone);
  assert.ok('ignored' in enquiryFromBody({ ...form, _gotcha: 'bot' }));
  for (const query of ['Are you SOC 2 certified?', 'Is Disney your client?', 'Have you built a Netflix clone?']) {
    const reply = composeAssistantReply(query, knowledge);
    assert.doesNotMatch(reply.answer, /^Yes[.!]/i, query);
    assert.ok(reply.sources.length);
  }
  console.log('Passed: streamed request limits, malformed payloads, consent, industry and phone validation, spam trap, and unsupported business-claim guards. No records saved.');
} finally { await server.close(); }
