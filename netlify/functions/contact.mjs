const DEFAULT_OWNER_EMAIL = 'comms@speedcareservices.com.au';
const DEFAULT_FROM_EMAIL = 'Speed Care Services <onboarding@resend.dev>';
const CONTACT_FALLBACK = 'Please try again or call us on 0450 780 215.';
const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_LENGTH = 50000;

// Must match contactPage.form.fields.subject.options in src/data/mockData.ts.
const ALLOWED_SUBJECTS = [
  'NDIS Support Coordination',
  'In-Home Support',
  'Community Nursing',
  'Daily Life Tasks',
  'General Enquiry'
];

const FIELD_ROWS = [
  { key: 'name', label: 'Full Name' },
  { key: 'email', label: 'Email Address' },
  { key: 'phone', label: 'Phone Number' },
  { key: 'subject', label: 'Enquiry Subject' },
  { key: 'message', label: 'Your Message' }
];

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store'
};

const respond = (statusCode, payload, extraHeaders = {}) => ({
  statusCode,
  headers: { ...JSON_HEADERS, ...extraHeaders },
  body: JSON.stringify(payload)
});

const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return char;
    }
  });

const formatEmailValue = (value) => {
  const text = String(value ?? '').trim();
  if (!text) return '<span style="color:#94a3b8;">Not provided</span>';
  return escapeHtml(text).replace(/\r?\n/g, '<br />');
};

const formatMelbourneTime = (date) => {
  try {
    return new Intl.DateTimeFormat('en-AU', {
      dateStyle: 'full',
      timeStyle: 'short',
      timeZone: 'Australia/Melbourne'
    }).format(date);
  } catch {
    return date.toISOString();
  }
};

export const validateContact = (input) => {
  const source = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const data = {};
  const errors = {};

  const raw = (key) => (typeof source[key] === 'string' ? source[key].trim() : '');

  const text = (key, maxLength) => {
    const value = raw(key);
    if (value.length > maxLength) {
      errors[key] = `Must be ${maxLength} characters or fewer.`;
    }
    return value;
  };

  data.name = text('name', 100);
  data.email = text('email', 254);
  data.phone = text('phone', 40);
  data.subject = raw('subject');
  data.message = text('message', 5000);

  if (!data.name) errors.name = 'This field is required.';
  else if (!errors.name && data.name.length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  }

  if (!data.email) errors.email = 'This field is required.';
  else if (!errors.email && !EMAIL_PATTERN.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.phone) errors.phone = 'This field is required.';
  else if (!errors.phone && data.phone.replace(/\D/g, '').length < 8) {
    errors.phone = 'Please enter a valid phone number (at least 8 digits).';
  }

  if (!ALLOWED_SUBJECTS.includes(data.subject)) {
    data.subject = '';
    errors.subject = 'Please select a valid subject.';
  }

  if (!data.message) errors.message = 'This field is required.';

  return { data, errors };
};

export const buildContactEmailHtml = (data, submittedAt = new Date()) => {
  const submittedLabel = formatMelbourneTime(submittedAt);

  const rows = FIELD_ROWS.map(
    (field) => `
          <tr>
            <td style="width:32%;padding:9px 0 9px 28px;border-bottom:1px solid #e2e8f0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#475569;vertical-align:top;">${escapeHtml(
      field.label
    )}</td>
            <td style="padding:9px 28px 9px 12px;border-bottom:1px solid #e2e8f0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#0f172a;vertical-align:top;">${formatEmailValue(
      data[field.key]
    )}</td>
          </tr>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en-AU">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Contact Form Enquiry</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f6f6f8;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f6f6f8;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;border-collapse:separate;">
            <tr>
              <td colspan="2" style="background-color:#00296b;border-bottom:4px solid #ffd500;padding:24px 28px;">
                <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.4;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#ffd500;">Speed Care Services</p>
                <h1 style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:22px;line-height:30px;font-weight:700;color:#ffffff;">New Contact Form Enquiry</h1>
              </td>
            </tr>
            <tr>
              <td colspan="2" style="padding:20px 28px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#334155;">
                <p style="margin:0;">A new contact form was submitted on ${escapeHtml(
                  submittedLabel
                )} (Melbourne time). Reply to this email to contact <strong>${escapeHtml(
    data.name
  )}</strong> at <a href="mailto:${escapeHtml(data.email)}" style="color:#00509d;">${escapeHtml(
    data.email
  )}</a>.</p>
              </td>
            </tr>
            ${rows}
            <tr>
              <td colspan="2" style="padding:20px 28px 26px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#64748b;">
                Submitted via the Speed Care Services website contact form.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};

export const buildContactEmailText = (data, submittedAt = new Date()) => {
  const lines = [
    'Speed Care Services — New Contact Form Enquiry',
    `Submitted: ${formatMelbourneTime(submittedAt)} (Melbourne time)`,
    `Reply directly to this email to contact ${data.name} (${data.email}).`,
    ''
  ];

  FIELD_ROWS.forEach((field) => {
    lines.push(`${field.label}: ${data[field.key] || 'Not provided'}`);
  });

  lines.push('');
  lines.push('Submitted via the Speed Care Services website contact form.');
  return lines.join('\n');
};

export const buildContactConfirmationHtml = (data, submittedAt = new Date()) => {
  const submittedLabel = formatMelbourneTime(submittedAt);

  return `<!DOCTYPE html>
<html lang="en-AU">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>We've received your enquiry</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f6f6f8;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f6f6f8;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;border-collapse:separate;">
            <tr>
              <td colspan="2" style="background-color:#00296b;border-bottom:4px solid #ffd500;padding:24px 28px;">
                <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.4;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#ffd500;">Speed Care Services</p>
                <h1 style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:22px;line-height:30px;font-weight:700;color:#ffffff;">We've received your enquiry</h1>
              </td>
            </tr>
            <tr>
              <td colspan="2" style="padding:20px 28px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#334155;">
                <p style="margin:0;">Hi <strong>${escapeHtml(data.name)}</strong>,</p>
                <p style="margin:12px 0 0;">Thank you for contacting Speed Care Services. We received your enquiry about <strong>${escapeHtml(
    data.subject
  )}</strong> on ${escapeHtml(submittedLabel)} (Melbourne time).</p>
              </td>
            </tr>
            <tr>
              <td colspan="2" style="padding:20px 28px 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.07em;text-transform:uppercase;color:#00509d;">What happens next</td>
            </tr>
            <tr>
              <td colspan="2" style="padding:0 28px 8px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#334155;">
                <p style="margin:0;">1. Our team will review your message and get back to you within one business day.</p>
                <p style="margin:8px 0 0;">2. If your matter is urgent, please call us on <a href="tel:0450780215" style="color:#00509d;">0450 780 215</a>.</p>
              </td>
            </tr>
            <tr>
              <td colspan="2" style="padding:20px 28px 26px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#64748b;">
                This is an automated confirmation. You can reply to this email to add more information to your enquiry.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};

export const buildContactConfirmationText = (data, submittedAt = new Date()) => {
  const lines = [
    "Speed Care Services — We've received your enquiry",
    '',
    `Hi ${data.name},`,
    '',
    `Thank you for contacting Speed Care Services. We received your enquiry about ${
      data.subject
    } on ${formatMelbourneTime(submittedAt)} (Melbourne time).`,
    '',
    'What happens next:',
    '1. Our team will review your message and get back to you within one business day.',
    '2. If your matter is urgent, please call us on 0450 780 215.',
    '',
    'You can reply to this email to add more information to your enquiry.'
  ];
  return lines.join('\n');
};

export const handler = async (event = {}) => {
  const method = String(event.httpMethod || '').toUpperCase();
  if (method !== 'POST') {
    return respond(405, { error: 'Method not allowed.' }, { Allow: 'POST' });
  }

  const rawBody = typeof event.body === 'string' ? event.body : '';
  if (!rawBody || rawBody.length > MAX_BODY_LENGTH) {
    return respond(400, { error: 'Invalid request body.' });
  }

  let payload;
  try {
    const decoded = event.isBase64Encoded
      ? Buffer.from(rawBody, 'base64').toString('utf8')
      : rawBody;
    payload = JSON.parse(decoded);
  } catch {
    return respond(400, { error: 'Invalid request body.' });
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return respond(400, { error: 'Invalid request body.' });
  }

  // Honeypot field: silently accept bot submissions without sending email.
  if (typeof payload.company === 'string' && payload.company.trim() !== '') {
    return respond(200, { ok: true });
  }

  const { data, errors } = validateContact(payload);
  if (Object.keys(errors).length > 0) {
    return respond(422, { error: 'Please check the highlighted fields.', fields: errors });
  }

  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) {
    console.error('Contact form: RESEND_API_KEY is not configured.');
    return respond(500, { error: `Email service is not configured. ${CONTACT_FALLBACK}` });
  }

  const ownerEmail = (process.env.INTAKE_OWNER_EMAIL || DEFAULT_OWNER_EMAIL).trim();
  const fromEmail = (process.env.INTAKE_FROM_EMAIL || DEFAULT_FROM_EMAIL).trim();
  const submittedAt = new Date();
  const safeName = data.name.replace(/[\r\n]+/g, ' ').trim();
  const subject = `New contact enquiry: ${data.subject} — ${safeName}`.slice(0, 180);

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [ownerEmail],
        reply_to: data.email,
        subject,
        html: buildContactEmailHtml(data, submittedAt),
        text: buildContactEmailText(data, submittedAt)
      })
    });

    if (!response.ok) {
      let detail = '';
      try {
        detail = await response.text();
      } catch {
        detail = '';
      }
      console.error('Contact form: Resend request failed', response.status, detail.slice(0, 500));
      return respond(502, {
        error: `We could not send your message right now. ${CONTACT_FALLBACK}`
      });
    }

    let result = {};
    try {
      result = await response.json();
    } catch {
      result = {};
    }

    // Best-effort acknowledgement to the enquirer; a failed confirmation
    // must not fail an already-received submission.
    try {
      const confirmation = await fetch(RESEND_ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [data.email],
          reply_to: ownerEmail,
          subject: "We've received your enquiry — Speed Care Services",
          html: buildContactConfirmationHtml(data, submittedAt),
          text: buildContactConfirmationText(data, submittedAt)
        })
      });
      if (!confirmation.ok) {
        let detail = '';
        try {
          detail = await confirmation.text();
        } catch {
          detail = '';
        }
        console.error(
          'Contact form: confirmation email failed',
          confirmation.status,
          detail.slice(0, 500)
        );
      }
    } catch (confirmationError) {
      console.error('Contact form: confirmation email error', confirmationError);
    }

    return respond(200, { ok: true, id: result?.id ?? null });
  } catch (error) {
    console.error('Contact form: Resend request error', error);
    return respond(502, {
      error: `We could not send your message right now. ${CONTACT_FALLBACK}`
    });
  }
};
