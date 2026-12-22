import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { contactPage, siteConfig } from '../data/mockData';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialFormData: FormData = {
  name: '',
  email: '',
  phone: '',
  subject: contactPage.form.fields.subject.options[0],
  message: ''
};

const fieldLabels: Record<keyof FormData, string> = {
  name: contactPage.form.fields.name.label,
  email: contactPage.form.fields.email.label,
  phone: contactPage.form.fields.phone.label,
  subject: contactPage.form.fields.subject.label,
  message: contactPage.form.fields.message.label
};

const validateField = (name: keyof FormData, value: string): string => {
  switch (name) {
    case 'name':
      if (!value.trim()) return 'Please enter your full name.';
      if (value.trim().length < 2) return 'Please enter at least 2 characters.';
      return '';
    case 'email':
      if (!value.trim()) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Please enter a valid email address.';
      return '';
    case 'phone':
      if (!value.trim()) return 'Please enter your phone number.';
      if (value.replace(/\D/g, '').length < 8) return 'Please enter a valid phone number (at least 8 digits).';
      return '';
    case 'message':
      if (!value.trim()) return 'Please tell us how we can help.';
      return '';
    default:
      return '';
  }
};

const validateForm = (data: FormData): FormErrors => {
  const nextErrors: FormErrors = {};
  (Object.keys(data) as Array<keyof FormData>).forEach((key) => {
    const error = validateField(key, data[key]);
    if (error) nextErrors[key] = error;
  });
  return nextErrors;
};

const inputClass = (hasError: boolean): string =>
  `w-full min-h-12 rounded-md border bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-500 transition-colors focus:border-primary focus:ring-4 focus:ring-primary/15 ${
    hasError ? 'border-red-500' : 'border-slate-500'
  }`;

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const errorKeys = (Object.keys(errors) as Array<keyof FormData>).filter((key) => errors[key]);

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof FormData;
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      const error = validateField(key, value);
      if (error) next[key] = error;
      else delete next[key];
      return next;
    });
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof FormData;
    const error = validateField(key, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (error) next[key] = error;
      else delete next[key];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);
    const nextErrors = validateForm(formData);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      window.requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setErrors({});
    setSubmitting(true);

    // Front-end demo submission — wire this to a real form endpoint before launch.
    await new Promise((resolve) => setTimeout(resolve, 900));

    setSubmitting(false);
    setSubmitted(true);
    setFormData(initialFormData);
  };

  const handleReset = () => {
    setSubmitted(false);
    setAttemptedSubmit(false);
    setErrors({});
    window.requestAnimationFrame(() => {
      document.getElementById('name')?.focus();
    });
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background-light">
      {/* Hero Section */}
      <section className="bg-white py-12 lg:py-16">
        <div className="container-page">
          <div className="max-w-3xl" data-reveal>
            <h1 className="mb-4 text-fluid-hero font-bold text-slate-900">
              {contactPage.hero.title}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {contactPage.hero.description}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={siteConfig.contact.phoneHref} className="btn btn-primary w-full sm:w-auto">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">call</span>
                Call {siteConfig.contact.phone}
              </a>
              <a href={siteConfig.contact.emailHref} className="btn btn-outline w-full sm:w-auto">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">mail</span>
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="flex-grow py-12 lg:py-16">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Form Column */}
            <div
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7"
              data-reveal
            >
              <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold text-slate-900">
                <span className="material-symbols-outlined text-xl text-primary" aria-hidden="true">mail</span>
                {contactPage.form.title}
              </h2>

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border border-green-200 bg-green-50 p-6 text-center"
                >
                  <span className="material-symbols-outlined mb-2 text-3xl text-green-700" aria-hidden="true">
                    check_circle
                  </span>
                  <h3
                    ref={successRef}
                    tabIndex={-1}
                    className="mb-2 text-lg font-semibold text-green-800 focus:outline-none"
                  >
                    Thank you for your message!
                  </h3>
                  <p className="text-base text-green-800">
                    We will get back to you as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-4 inline-flex min-h-11 items-center text-base font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {attemptedSubmit && errorKeys.length > 0 && (
                    <div
                      ref={summaryRef}
                      tabIndex={-1}
                      role="alert"
                      aria-labelledby="error-summary-title"
                      className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800"
                    >
                      <h3 id="error-summary-title" className="mb-2 text-base font-semibold">
                        There is a problem with the form
                      </h3>
                      <ul className="list-disc space-y-1 pl-5 text-sm">
                        {errorKeys.map((key) => (
                          <li key={key}>
                            <a
                              href={`#${key}`}
                              onClick={(event) => {
                                event.preventDefault();
                                document.getElementById(key)?.focus();
                              }}
                              className="underline underline-offset-2 hover:no-underline"
                            >
                              {fieldLabels[key]}: {errors[key]}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                        {contactPage.form.fields.name.label} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className={inputClass(Boolean(errors.name))}
                        placeholder={contactPage.form.fields.name.placeholder}
                      />
                      {errors.name && (
                        <p id="name-error" className="text-sm font-medium text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                        {contactPage.form.fields.email.label} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={inputClass(Boolean(errors.email))}
                        placeholder={contactPage.form.fields.email.placeholder}
                      />
                      {errors.email && (
                        <p id="email-error" className="text-sm font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
                        {contactPage.form.fields.phone.label} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        autoComplete="tel"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={inputClass(Boolean(errors.phone))}
                        placeholder={contactPage.form.fields.phone.placeholder}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="text-sm font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="subject" className="block text-sm font-medium text-slate-700">
                        {contactPage.form.fields.subject.label}
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={inputClass(false)}
                      >
                        {contactPage.form.fields.subject.options.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                      {contactPage.form.fields.message.label} <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      rows={contactPage.form.fields.message.rows}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error privacy-note' : 'privacy-note'}
                      className={inputClass(Boolean(errors.message))}
                      placeholder={contactPage.form.fields.message.placeholder}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-sm font-medium text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <p id="privacy-note" className="flex items-start gap-1.5 text-sm text-slate-600">
                    <span className="material-symbols-outlined text-base text-slate-500" aria-hidden="true">info</span>
                    {contactPage.form.privacyNote}
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    aria-busy={submitting}
                    className="btn btn-primary w-full py-3.5 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <span className="material-symbols-outlined animate-spin" aria-hidden="true">refresh</span>
                        Sending&hellip;
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-xl" aria-hidden="true">send</span>
                        {contactPage.form.submitButton}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Details Column */}
            <div id="locations" className="scroll-mt-24 space-y-6 lg:col-span-5">
              {/* Location Cards */}
              {contactPage.locations.map((location, index) => (
                <div
                  key={location.city}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                  data-reveal
                  style={{ '--reveal-delay': `${Math.min(index, 3) * 70}ms` } as React.CSSProperties}
                >
                  <div className="flex h-20 items-center justify-between gap-4 bg-primary-deep px-5 sm:px-6">
                    <h3 className="text-lg font-semibold text-white">{location.label}</h3>
                    <span className="material-symbols-outlined text-4xl text-white/20" aria-hidden="true">
                      location_city
                    </span>
                  </div>
                  <div className="space-y-3.5 p-5 sm:p-6">
                    <div className="flex gap-3">
                      <span className="material-symbols-outlined mt-0.5 text-xl text-primary" aria-hidden="true">location_on</span>
                      <p className="text-[15px] leading-relaxed text-slate-600">{location.address}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-xl text-primary" aria-hidden="true">call</span>
                      <a
                        href={`tel:${location.phone.replace(/[^\d+]/g, '')}`}
                        className="inline-flex min-h-11 items-center text-base text-slate-700 transition-colors hover:text-primary"
                      >
                        {location.phone}
                      </a>
                    </div>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(location.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-md border border-slate-400 px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
                    >
                      <span className="material-symbols-outlined text-base" aria-hidden="true">map</span>
                      View on Google Maps
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              ))}

              {/* Business Info */}
              <div
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6"
                data-reveal
                style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
              >
                <h3 className="mb-4 font-semibold text-slate-900">Registration Details</h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <dt className="text-slate-600">Provider Number:</dt>
                    <dd className="font-semibold tabular-nums text-primary">{siteConfig.registration.providerNumber}</dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <dt className="text-slate-600">ABN:</dt>
                    <dd className="font-semibold tabular-nums text-primary">{siteConfig.registration.abn}</dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-slate-200 pt-3">
                    <dt className="text-slate-600">Business Hours:</dt>
                    <dd className="font-medium text-slate-900">{siteConfig.contact.hours}</dd>
                  </div>
                </dl>
                <div className="mt-5 grid grid-cols-2 items-center gap-3 border-t border-slate-200 pt-5">
                  <img
                    src="/images/registered-ndis-provider.jpg"
                    alt="Registered NDIS Provider"
                    width={900}
                    height={472}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full rounded-lg border border-slate-200 bg-white object-contain"
                  />
                  <img
                    src="/images/nds-member.jpg"
                    alt="National Disability Services Member"
                    width={900}
                    height={595}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full rounded-lg border border-slate-200 bg-white object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intake CTA Section */}
      <section aria-labelledby="contact-intake-cta" className="bg-background-light pb-12 lg:pb-16">
        <div className="container-page">
          <div
            className="flex flex-col gap-6 rounded-xl bg-primary-deep p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between lg:p-10"
            data-reveal
          >
            <div className="max-w-2xl">
              <h2 id="contact-intake-cta" className="mb-2 text-fluid-card font-bold sm:text-2xl">
                {contactPage.intakeCta.title}
              </h2>
              <p className="text-base leading-relaxed text-white/85">{contactPage.intakeCta.description}</p>
            </div>
            <Link to="/intake-form" className="btn btn-white w-full shrink-0 sm:w-auto">
              {contactPage.intakeCta.primary}
              <span className="material-symbols-outlined text-xl" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="container-page max-w-4xl">
          <div className="mb-9 text-center sm:mb-10" data-reveal>
            <h2 className="mb-3 text-fluid-section font-bold text-slate-900">{contactPage.faq.title}</h2>
            <p className="text-base text-slate-600 sm:text-lg">{contactPage.faq.subtitle}</p>
          </div>
          <div className="space-y-3">
            {contactPage.faq.items.map((item, index) => (
              <div
                key={item.question}
                className="overflow-hidden rounded-lg border border-slate-200 bg-white"
                data-reveal
                style={{ '--reveal-delay': `${Math.min(index, 3) * 70}ms` } as React.CSSProperties}
              >
                <details className="group">
                  <summary className="flex min-h-14 w-full cursor-pointer list-none items-center justify-between gap-4 p-4 text-left font-medium text-slate-900 transition-colors hover:bg-slate-50 sm:p-5">
                    <span>{item.question}</span>
                    <span
                      className="material-symbols-outlined text-xl text-primary motion-safe:transition-transform motion-safe:group-open:rotate-180"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <div className="border-t border-slate-100 bg-white p-4 sm:p-5">
                    <p className="max-w-prose text-base leading-relaxed text-slate-600">{item.answer}</p>
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
