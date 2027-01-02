import assert from 'node:assert/strict';
import {
  buildContactConfirmationHtml,
  buildContactConfirmationText,
  buildContactEmailHtml,
  buildContactEmailText,
  handler,
  validateContact
} from '../netlify/functions/contact.mjs';

const validPayload = {
  name: 'Jane Citizen',
  email: 'jane@example.com',
  phone: '0400 123 456',
  subject: 'General Enquiry',
  message: 'Hello,\nI would like to know more about your services.'
};

const makeEvent = (payload, method = 'POST') => ({
  httpMethod: method,
  body: typeof payload === 'string' ? payload : JSON.stringify(payload)
});

const originalFetch = globalThis.fetch;
const originalConsoleError = console.error;
const calls = [];

const mockFetch = (responder) => {
  calls.length = 0;
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    return responder(url, init);
  };
};

try {
  console.error = () => {};

  // 1. Validation errors.
  const invalid = validateContact({
    name: 'A',
    email: 'bad',
    phone: '12345',
    subject: 'Not a real subject',
    message: ''
  });
  assert.ok(invalid.errors.name, 'short name should fail');
  assert.ok(invalid.errors.email, 'invalid email should fail');
  assert.ok(invalid.errors.phone, 'too-short phone should fail');
  assert.ok(invalid.errors.subject, 'unknown subject should fail');
  assert.ok(invalid.errors.message, 'missing message should fail');

  const tooLong = validateContact({ ...validPayload, message: 'x'.repeat(5001) });
  assert.ok(tooLong.errors.message, 'overlong message should fail');
  const nonString = validateContact({ ...validPayload, name: { $ne: 1 } });
  assert.ok(nonString.errors.name, 'non-string fields should fail');

  // 2. Method and body handling.
  const methodResponse = await handler(makeEvent(validPayload, 'GET'));
  assert.equal(methodResponse.statusCode, 405);
  assert.equal(methodResponse.headers.Allow, 'POST');

  const badJson = await handler(makeEvent('{not-json'));
  assert.equal(badJson.statusCode, 400);

  const arrayBody = await handler(makeEvent([validPayload]));
  assert.equal(arrayBody.statusCode, 400);

  // 3. Missing API key.
  delete process.env.RESEND_API_KEY;
  mockFetch(() => {
    throw new Error('fetch should not be called without an API key');
  });
  const noKey = await handler(makeEvent(validPayload));
  assert.equal(noKey.statusCode, 500);
  assert.match(JSON.parse(noKey.body).error, /configured/i);

  // 4. Honeypot submissions are accepted silently without sending email.
  mockFetch(() => {
    throw new Error('fetch should not be called for honeypot submissions');
  });
  const honeypot = await handler(makeEvent({ ...validPayload, company: 'Spam Inc' }));
  assert.equal(honeypot.statusCode, 200);
  assert.equal(calls.length, 0);

  // 5. Invalid submission does not call Resend.
  process.env.RESEND_API_KEY = 're_test_key';
  const invalidSubmit = await handler(makeEvent({ name: '', email: 'nope', subject: 'General Enquiry' }));
  assert.equal(invalidSubmit.statusCode, 422);
  assert.equal(typeof JSON.parse(invalidSubmit.body).fields.email, 'string');
  assert.equal(calls.length, 0);

  // 6. Successful submission sends the owner notification plus an enquirer confirmation.
  process.env.INTAKE_OWNER_EMAIL = 'owner@example.com';
  process.env.INTAKE_FROM_EMAIL = 'Speed Care Contact <contact@example.com>';
  mockFetch(() => new Response(JSON.stringify({ id: 'email_123' }), { status: 200 }));

  const ok = await handler(makeEvent(validPayload));
  assert.equal(ok.statusCode, 200);
  assert.equal(JSON.parse(ok.body).id, 'email_123');
  assert.equal(calls.length, 2);
  assert.equal(calls[0].url, 'https://api.resend.com/emails');
  assert.equal(calls[1].url, 'https://api.resend.com/emails');
  assert.equal(calls[0].init.method, 'POST');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer re_test_key');

  const sent = JSON.parse(calls[0].init.body);
  assert.deepEqual(sent.to, ['owner@example.com']);
  assert.equal(sent.from, 'Speed Care Contact <contact@example.com>');
  assert.equal(sent.reply_to, 'jane@example.com');
  assert.match(sent.subject, /General Enquiry/);
  assert.match(sent.subject, /Jane Citizen/);

  const expectedLabels = [
    'Full Name',
    'Email Address',
    'Phone Number',
    'Enquiry Subject',
    'Your Message'
  ];
  expectedLabels.forEach((label) => {
    assert.ok(sent.html.includes(label), `HTML email should include label: ${label}`);
  });
  assert.ok(sent.html.includes('Hello,<br />I would like to know more'), 'newlines should be preserved as breaks');
  assert.ok(sent.html.includes('Speed Care Services'), 'HTML email should include Speed Care Services branding');
  assert.ok(sent.html.includes('New Contact Form Enquiry'), 'HTML email should include heading');
  assert.match(sent.text, /Your Message: Hello,\nI would like to know more/);

  const confirmation = JSON.parse(calls[1].init.body);
  assert.deepEqual(confirmation.to, ['jane@example.com']);
  assert.equal(confirmation.from, 'Speed Care Contact <contact@example.com>');
  assert.equal(confirmation.reply_to, 'owner@example.com');
  assert.match(confirmation.subject, /received your enquiry/i);
  assert.ok(confirmation.html.includes("We've received your enquiry"), 'confirmation should include heading');
  assert.ok(confirmation.html.includes('What happens next'), 'confirmation should include next steps');
  assert.ok(confirmation.html.includes('one business day'), 'confirmation should promise one business day');
  assert.ok(confirmation.html.includes('0450 780 215'), 'confirmation should include the phone number');
  assert.match(confirmation.text, /one business day/);

  // 7. User input is escaped in both HTML emails.
  mockFetch(() => new Response(JSON.stringify({ id: 'email_456' }), { status: 200 }));
  const hostile = await handler(
    makeEvent({
      ...validPayload,
      name: '<script>alert("x")</script>',
      email: 'jane&bob@example.com',
      message: '<img src=x onerror=alert(1)>'
    })
  );
  assert.equal(hostile.statusCode, 200);
  const hostileEmail = JSON.parse(calls[0].init.body);
  assert.ok(hostileEmail.html.includes('&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'));
  assert.ok(hostileEmail.html.includes('jane&amp;bob@example.com'));
  assert.ok(hostileEmail.html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(!hostileEmail.html.includes('<script>alert'));
  assert.ok(!hostileEmail.html.includes('<img src=x'));
  const hostileConfirmation = JSON.parse(calls[1].init.body);
  assert.ok(hostileConfirmation.html.includes('&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'));
  assert.ok(!hostileConfirmation.html.includes('<script>alert'));

  // 8. A failed confirmation email does not fail an already-received submission.
  mockFetch((url, init) => {
    const body = JSON.parse(init.body);
    if (Array.isArray(body.to) && body.to[0] === 'owner@example.com') {
      return new Response(JSON.stringify({ id: 'email_owner' }), { status: 200 });
    }
    return new Response('Bounced', { status: 403 });
  });
  const partial = await handler(makeEvent(validPayload));
  assert.equal(partial.statusCode, 200);
  assert.equal(JSON.parse(partial.body).id, 'email_owner');
  assert.equal(calls.length, 2);

  // 9. Resend failures return a friendly error.
  mockFetch(() => new Response('Rejected', { status: 422 }));
  const failed = await handler(makeEvent(validPayload));
  assert.equal(failed.statusCode, 502);
  assert.match(JSON.parse(failed.body).error, /could not send/i);
  assert.equal(calls.length, 1);

  // 10. Pure builders are deterministic for a fixed date.
  const fixedDate = new Date('2026-12-22T00:00:00Z');
  assert.match(buildContactEmailHtml(validPayload, fixedDate), /New Contact Form Enquiry/);
  assert.match(buildContactEmailText(validPayload, fixedDate), /Speed Care Services/);
  assert.match(buildContactConfirmationHtml(validPayload, fixedDate), /received your enquiry/);
  assert.match(buildContactConfirmationText(validPayload, fixedDate), /one business day/);

  console.log('OK: contact form handler validation, Resend payload, HTML escaping and error paths verified.');
} finally {
  globalThis.fetch = originalFetch;
  console.error = originalConsoleError;
}
