const DEFAULT_OWNER_EMAIL = 'comms@speedcareservices.com.au';
const DEFAULT_FROM_EMAIL = 'Speed Care Services <onboarding@resend.dev>';
const CONTACT_FALLBACK = 'Please try again or call us on 0450 780 215.';
const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MAX_BODY_LENGTH = 50000;

const FIELD_SECTIONS = [
  {
    title: 'Participant Details',
    fields: [
      { key: 'ndisNumber', label: 'NDIS Number' },
      { key: 'language', label: 'Language Spoken' },
      { key: 'firstName', label: 'First Name' },
      { key: 'surname', label: 'Surname' },
      { key: 'dob', label: 'Date of Birth' },
      { key: 'phone', label: 'Contact Number' },
      { key: 'email', label: 'Email Address' },
      { key: 'address', label: 'Home Address' }
    ]
  },
  {
    title: 'About Participants',
    fields: [
      { key: 'diagnosis', label: 'Diagnosis / Disability' },
      { key: 'behaviourSupport', label: 'Behaviour Support Plan' },
      { key: 'personalNeeds', label: 'Personal Needs & Mobility' }
    ]
  },
  {
    title: 'Plan Details',
    fields: [{ key: 'planManagement', label: 'Plan Management' }]
  },
  {
    title: 'Support Person',
    fields: [
      { key: 'participantRelationship', label: "Participant's Relationship" },
      { key: 'supportName', label: 'Support Person Name' },
      { key: 'supportRelation', label: 'Relation to Participant' },
      { key: 'supportPhone', label: 'Support Person Phone' },
      { key: 'supportEmail', label: 'Support Person Email' }
    ]
  },
  {
    title: 'Preferred Start Date',
    fields: [{ key: 'startDate', label: 'Preferred Shift / Start Date' }]
  }
];

const ALLOWED_VALUES = {
  behaviourSupport: ['', 'Yes', 'No'],
  planManagement: ['', 'Self Manage', 'Plan Manage', 'NDIA Manage'],
  participantRelationship: ['', 'Parent', 'Guardian', 'Advocate', 'Other']
};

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

export const validateIntake = (input) => {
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

  const enumValue = (key) => {
    const value = raw(key);
    return (ALLOWED_VALUES[key] ?? []).includes(value) ? value : '';
  };

  const dateValue = (key) => {
    const value = raw(key);
    if (value && !DATE_PATTERN.test(value)) {
      errors[key] = 'Please enter a valid date.';
    }
    return value;
  };

  const emailValue = (key, required) => {
    const value = text(key, 254);
    if (!value && required) {
      errors[key] = 'This field is required.';
    } else if (value && !EMAIL_PATTERN.test(value)) {
      errors[key] = 'Please enter a valid email address.';
    }
    return value;
  };

  const phoneValue = (key) => {
    const value = text(key, 40);
    if (!errors[key] && value && value.replace(/\D/g, '').length < 8) {
      errors[key] = 'Please enter a valid phone number (at least 8 digits).';
    }
    return value;
  };

  data.ndisNumber = text('ndisNumber', 50);
  data.language = text('language', 100);
  data.firstName = text('firstName', 100);
  data.surname = text('surname', 100);
  data.dob = dateValue('dob');
  data.phone = phoneValue('phone');
  data.email = emailValue('email', true);
  data.address = text('address', 300);

  data.diagnosis = text('diagnosis', 300);
  data.behaviourSupport = enumValue('behaviourSupport');
  data.personalNeeds = text('personalNeeds', 5000);

  data.planManagement = enumValue('planManagement');

  data.participantRelationship = enumValue('participantRelationship');
  data.supportName = text('supportName', 100);
  data.supportRelation = text('supportRelation', 100);
  data.supportPhone = phoneValue('supportPhone');
  data.supportEmail = emailValue('supportEmail', false);

  data.startDate = dateValue('startDate');

  // Required fields are First Name, Surname and Email Address.
  if (!data.firstName) errors.firstName = 'This field is required.';
  else if (!errors.firstName && data.firstName.length < 2) {
    errors.firstName = 'Please enter at least 2 characters.';
  }
  if (!data.surname) errors.surname = 'This field is required.';
  else if (!errors.surname && data.surname.length < 2) {
    errors.surname = 'Please enter at least 2 characters.';
  }

  return { data, errors };
};

export const buildIntakeEmailHtml = (data, submittedAt = new Date()) => {
  const fullName = `${data.firstName} ${data.surname}`.trim();
  const submittedLabel = formatMelbourneTime(submittedAt);

  const sectionRows = FIELD_SECTIONS.map((section) => {
    const rows = section.fields
      .map(
        (field) => `
          <tr>
            <td style="width:38%;padding:9px 0 9px 28px;border-bottom:1px solid #e2e8f0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#475569;vertical-align:top;">${escapeHtml(
            field.label
          )}</td>
            <td style="padding:9px 28px 9px 12px;border-bottom:1px solid #e2e8f0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#0f172a;vertical-align:top;">${formatEmailValue(
            data[field.key]
          )}</td>
          </tr>`
      )
      .join('');

    return `
      <tr>
        <td colspan="2" style="padding:20px 28px 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.07em;text-transform:uppercase;color:#00509d;">${escapeHtml(
      section.title
    )}</td>
      </tr>
      ${rows}`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en-AU">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Participant Intake Form</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f6f6f8;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f6f6f8;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;border-collapse:separate;">
            <tr>
              <td colspan="2" style="background-color:#00296b;border-bottom:4px solid #ffd500;padding:24px 28px;">
                <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.4;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#ffd500;">Speed Care Services</p>
                <h1 style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:22px;line-height:30px;font-weight:700;color:#ffffff;">New Participant Intake Form</h1>
              </td>
            </tr>
            <tr>
              <td colspan="2" style="padding:20px 28px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#334155;">
                <p style="margin:0;">A new intake form was submitted on ${escapeHtml(
                  submittedLabel
                )} (Melbourne time). Reply to this email to contact <strong>${escapeHtml(
    fullName
  )}</strong> at <a href="mailto:${escapeHtml(data.email)}" style="color:#00509d;">${escapeHtml(
    data.email
  )}</a>.</p>
              </td>
            </tr>
            ${sectionRows}
            <tr>
              <td colspan="2" style="padding:20px 28px 26px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#64748b;">
                Submitted via the Speed Care Services website intake form.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};

export const buildIntakeEmailText = (data, submittedAt = new Date()) => {
  const lines = [
    'Speed Care Services — New Participant Intake Form',
    `Submitted: ${formatMelbourneTime(submittedAt)} (Melbourne time)`,
    `Reply directly to this email to contact ${data.firstName} ${data.surname} (${data.email}).`,
    ''
  ];

  FIELD_SECTIONS.forEach((section) => {
    lines.push(section.title.toUpperCase());
    section.fields.forEach((field) => {
      lines.push(`${field.label}: ${data[field.key] || 'Not provided'}`);
    });
    lines.push('');
  });

  lines.push('Submitted via the Speed Care Services website intake form.');
  return lines.join('\n');
};

export const buildIntakeConfirmationHtml = (data, submittedAt = new Date()) => {
  const fullName = `${data.firstName} ${data.surname}`.trim();
  const submittedLabel = formatMelbourneTime(submittedAt);

  return `<!DOCTYPE html>
<html lang="en-AU">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>We've received your intake form</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f6f6f8;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f6f6f8;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;border-collapse:separate;">
            <tr>
              <td colspan="2" style="background-color:#00296b;border-bottom:4px solid #ffd500;padding:24px 28px;">
                <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.4;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#ffd500;">Speed Care Services</p>
                <h1 style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:22px;line-height:30px;font-weight:700;color:#ffffff;">We've received your intake form</h1>
              </td>
            </tr>
            <tr>
              <td colspan="2" style="padding:20px 28px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#334155;">
                <p style="margin:0;">Hi <strong>${escapeHtml(data.firstName)}</strong>,</p>
                <p style="margin:12px 0 0;">Thank you for choosing Speed Care Services. We received the participant intake form for <strong>${escapeHtml(
    fullName
  )}</strong> on ${escapeHtml(submittedLabel)} (Melbourne time).</p>
              </td>
            </tr>
            <tr>
              <td colspan="2" style="padding:20px 28px 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.07em;text-transform:uppercase;color:#00509d;">What happens next</td>
            </tr>
            <tr>
              <td colspan="2" style="padding:0 28px 8px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#334155;">
                <p style="margin:0;">1. Our team will review your intake details and be in touch within one business day.</p>
                <p style="margin:8px 0 0;">2. If your matter is urgent, please call us on <a href="tel:0450780215" style="color:#00509d;">0450 780 215</a>.</p>
              </td>
            </tr>
            <tr>
              <td colspan="2" style="padding:20px 28px 26px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#64748b;">
                This is an automated confirmation. You can reply to this email to add more information to your intake form.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};

export const buildIntakeConfirmationText = (data, submittedAt = new Date()) => {
  const fullName = `${data.firstName} ${data.surname}`.trim();
  const lines = [
    "Speed Care Services — We've received your intake form",
    '',
    `Hi ${data.firstName},`,
    '',
    `Thank you for choosing Speed Care Services. We received the participant intake form for ${fullName} on ${formatMelbourneTime(
      submittedAt
    )} (Melbourne time).`,
    '',
    'What happens next:',
    '1. Our team will review your intake details and be in touch within one business day.',
    '2. If your matter is urgent, please call us on 0450 780 215.',
    '',
    'You can reply to this email to add more information to your intake form.'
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

  const { data, errors } = validateIntake(payload);
  if (Object.keys(errors).length > 0) {
    return respond(422, { error: 'Please check the highlighted fields.', fields: errors });
  }

  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) {
    console.error('Intake form: RESEND_API_KEY is not configured.');
    return respond(500, { error: `Email service is not configured. ${CONTACT_FALLBACK}` });
  }

  const ownerEmail = (process.env.INTAKE_OWNER_EMAIL || DEFAULT_OWNER_EMAIL).trim();
  const fromEmail = (process.env.INTAKE_FROM_EMAIL || DEFAULT_FROM_EMAIL).trim();
  const submittedAt = new Date();
  const fullName = `${data.firstName} ${data.surname}`.replace(/[\r\n]+/g, ' ').trim();
  const subject = `New NDIS intake form: ${fullName}`.slice(0, 180);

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
        html: buildIntakeEmailHtml(data, submittedAt),
        text: buildIntakeEmailText(data, submittedAt)
      })
    });

    if (!response.ok) {
      let detail = '';
      try {
        detail = await response.text();
      } catch {
        detail = '';
      }
      console.error('Intake form: Resend request failed', response.status, detail.slice(0, 500));
      return respond(502, {
        error: `We could not send your intake form right now. ${CONTACT_FALLBACK}`
      });
    }

    let result = {};
    try {
      result = await response.json();
    } catch {
      result = {};
    }

    // Best-effort acknowledgement to the submitter; a failed confirmation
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
          subject: "We've received your intake form — Speed Care Services",
          html: buildIntakeConfirmationHtml(data, submittedAt),
          text: buildIntakeConfirmationText(data, submittedAt)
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
          'Intake form: confirmation email failed',
          confirmation.status,
          detail.slice(0, 500)
        );
      }
    } catch (confirmationError) {
      console.error('Intake form: confirmation email error', confirmationError);
    }

    return respond(200, { ok: true, id: result?.id ?? null });
  } catch (error) {
    console.error('Intake form: Resend request error', error);
    return respond(502, {
      error: `We could not send your intake form right now. ${CONTACT_FALLBACK}`
    });
  }
};
