import assert from 'node:assert/strict';
import {
  buildIntakeConfirmationHtml,
  buildIntakeConfirmationText,
  buildIntakeEmailHtml,
  buildIntakeEmailText,
  handler,
  validateIntake
} from '../netlify/functions/intake.mjs';

const validPayload = {
  firstName: 'Jane',
  surname: 'Citizen',
  email: 'jane@example.com',
  phone: '0400 123 456',
  supportEmail: 'support@example.com',
  personalNeeds: 'Needs hoist\nand quiet space',
  behaviourSupport: 'Yes',
  planManagement: 'Plan Manage',
  participantRelationship: 'Parent',
  startDate: '2027-01-15'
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
  const invalid = validateIntake({
    firstName: 'A',
    surname: '',
    email: 'bad',
    phone: '12345',
    supportEmail: 'nope',
    dob: '15/01/2027'
  });
  assert.ok(invalid.errors.firstName, 'short first name should fail');
  assert.ok(invalid.errors.surname, 'missing surname should fail');
  assert.ok(invalid.errors.email, 'invalid email should fail');
  assert.ok(invalid.errors.phone, 'too-short phone should fail');
  assert.ok(invalid.errors.supportEmail, 'invalid optional email should fail');
  assert.ok(invalid.errors.dob, 'invalid date should fail');
  assert.deepEqual(invalid.errors.personalNeeds, undefined);

  const tooLong = validateIntake({ ...validPayload, personalNeeds: 'x'.repeat(5001) });
  assert.ok(tooLong.errors.personalNeeds, 'overlong message should fail');

  // 2. Method and body handling.
  const methodResponse = await handler(makeEvent(validPayload, 'GET'));
  assert.equal(methodResponse.statusCode, 405);
  assert.equal(methodResponse.headers.Allow, 'POST');

  const badJson = await handler(makeEvent('{not-json'));
  assert.equal(badJson.statusCode, 400);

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
  const invalidSubmit = await handler(makeEvent({ firstName: '', surname: '', email: 'nope' }));
  assert.equal(invalidSubmit.statusCode, 422);
  assert.equal(typeof JSON.parse(invalidSubmit.body).fields.email, 'string');
  assert.equal(calls.length, 0);

  // 6. Successful submission sends the owner notification plus a submitter confirmation.
  process.env.INTAKE_OWNER_EMAIL = 'owner@example.com';
  process.env.INTAKE_FROM_EMAIL = 'Speed Care Intake <intake@example.com>';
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
  assert.equal(sent.from, 'Speed Care Intake <intake@example.com>');
  assert.equal(sent.reply_to, 'jane@example.com');
  assert.match(sent.subject, /Jane Citizen/);

  const expectedLabels = [
    'NDIS Number',
    'Language Spoken',
    'First Name',
    'Surname',
    'Date of Birth',
    'Contact Number',
    'Email Address',
    'Home Address',
    'Diagnosis / Disability',
    'Behaviour Support Plan',
    'Personal Needs &amp; Mobility',
    'Plan Management',
    "Participant&#39;s Relationship",
    'Support Person Name',
    'Relation to Participant',
    'Support Person Phone',
    'Support Person Email',
    'Preferred Shift / Start Date'
  ];
  expectedLabels.forEach((label) => {
    assert.ok(sent.html.includes(label), `HTML email should include label: ${label}`);
  });
  assert.ok(sent.html.includes('Needs hoist<br />and quiet space'), 'newlines should be preserved as breaks');
  assert.ok(sent.html.includes('Not provided'), 'blank optional fields should be marked');
  assert.ok(sent.html.includes('Speed Care Services'), 'HTML email should include Speed Care Services branding');
  assert.ok(!sent.html.includes('Spedcare'), 'HTML email should not include old Spedcare branding');
  assert.ok(
    /<td colspan="2" style="background-color:#00296b;/.test(sent.html),
    'header row should span both email columns'
  );
  assert.match(sent.text, /Personal Needs & Mobility: Needs hoist\nand quiet space/);

  const confirmation = JSON.parse(calls[1].init.body);
  assert.deepEqual(confirmation.to, ['jane@example.com']);
  assert.equal(confirmation.from, 'Speed Care Intake <intake@example.com>');
  assert.equal(confirmation.reply_to, 'owner@example.com');
  assert.match(confirmation.subject, /received your intake form/i);
  assert.ok(confirmation.html.includes("We've received your intake form"), 'confirmation should include heading');
  assert.ok(confirmation.html.includes('What happens next'), 'confirmation should include next steps');
  assert.ok(confirmation.html.includes('one business day'), 'confirmation should promise one business day');
  assert.ok(confirmation.html.includes('0450 780 215'), 'confirmation should include the phone number');
  assert.match(confirmation.text, /one business day/);
  assert.ok(
    /<td colspan="2" style="background-color:#00296b;/.test(confirmation.html),
    'confirmation header row should span both email columns'
  );

  // 7. User input is escaped in both HTML emails.
  mockFetch(() => new Response(JSON.stringify({ id: 'email_456' }), { status: 200 }));
  const hostile = await handler(
    makeEvent({
      ...validPayload,
      firstName: '<script>alert("x")</script>',
      surname: "O'Brien & Co",
      personalNeeds: '<img src=x onerror=alert(1)>'
    })
  );
  assert.equal(hostile.statusCode, 200);
  const hostileEmail = JSON.parse(calls[0].init.body);
  assert.ok(hostileEmail.html.includes('&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'));
  assert.ok(hostileEmail.html.includes('O&#39;Brien &amp; Co'));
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
  assert.match(buildIntakeEmailHtml(validPayload, fixedDate), /New Participant Intake Form/);
  assert.match(buildIntakeEmailText(validPayload, fixedDate), /Speed Care Services/);
  assert.match(buildIntakeConfirmationHtml(validPayload, fixedDate), /received your intake form/);
  assert.match(buildIntakeConfirmationText(validPayload, fixedDate), /one business day/);

  console.log('OK: intake form handler validation, Resend payload, HTML escaping and error paths verified.');
} finally {
  globalThis.fetch = originalFetch;
  console.error = originalConsoleError;
}
