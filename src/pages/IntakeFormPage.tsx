import React, { useEffect, useRef, useState } from 'react';
import { intakePage, siteConfig } from '../data/mockData';

interface IntakeFormData {
  company: string;
  ndisNumber: string;
  language: string;
  firstName: string;
  surname: string;
  dob: string;
  phone: string;
  email: string;
  address: string;
  diagnosis: string;
  behaviourSupport: string;
  personalNeeds: string;
  planManagement: string;
  participantRelationship: string;
  supportName: string;
  supportRelation: string;
  supportPhone: string;
  supportEmail: string;
  startDate: string;
}

type ValidatableField = 'firstName' | 'surname' | 'email' | 'phone' | 'supportEmail' | 'supportPhone';
type IntakeErrors = Partial<Record<ValidatableField, string>>;

const initialFormData: IntakeFormData = {
  company: '',
  ndisNumber: '',
  language: '',
  firstName: '',
  surname: '',
  dob: '',
  phone: '',
  email: '',
  address: '',
  diagnosis: '',
  behaviourSupport: '',
  personalNeeds: '',
  planManagement: '',
  participantRelationship: '',
  supportName: '',
  supportRelation: '',
  supportPhone: '',
  supportEmail: '',
  startDate: ''
};

const validatableFields: readonly ValidatableField[] = [
  'firstName',
  'surname',
  'email',
  'phone',
  'supportEmail',
  'supportPhone'
];

const sections = intakePage.form.sections;

const fieldLabels: Record<ValidatableField, string> = {
  firstName: sections.participant.fields.firstName.label,
  surname: sections.participant.fields.surname.label,
  email: sections.participant.fields.email.label,
  phone: sections.participant.fields.phone.label,
  supportPhone: sections.support.fields.supportPhone.label,
  supportEmail: sections.support.fields.supportEmail.label
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isValidatableField = (value: string): value is ValidatableField =>
  (validatableFields as readonly string[]).includes(value);

const validateField = (name: ValidatableField, value: string): string => {
  const trimmed = value.trim();
  switch (name) {
    case 'firstName':
      if (!trimmed) return 'Please enter your first name.';
      if (trimmed.length < 2) return 'Please enter at least 2 characters.';
      return '';
    case 'surname':
      if (!trimmed) return 'Please enter your surname.';
      if (trimmed.length < 2) return 'Please enter at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address.';
      return '';
    case 'supportEmail':
      if (trimmed && !EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address.';
      return '';
    case 'phone':
    case 'supportPhone':
      if (trimmed && trimmed.replace(/\D/g, '').length < 8) {
        return 'Please enter a valid phone number (at least 8 digits).';
      }
      return '';
    default:
      return '';
  }
};

const validateForm = (data: IntakeFormData): IntakeErrors => {
  const nextErrors: IntakeErrors = {};
  validatableFields.forEach((key) => {
    const error = validateField(key, data[key]);
    if (error) nextErrors[key] = error;
  });
  return nextErrors;
};

const inputClass = (hasError: boolean): string =>
  `min-h-12 w-full min-w-0 rounded-md border bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-500 transition-colors focus:border-primary focus:ring-4 focus:ring-primary/15 ${
    hasError ? 'border-red-500' : 'border-slate-500'
  }`;

const fieldA11y = (id: ValidatableField, error?: string) => ({
  id,
  name: id,
  'aria-invalid': Boolean(error),
  'aria-describedby': error ? `${id}-error` : undefined
});

const revealDelay = (index: number): React.CSSProperties =>
  ({ '--reveal-delay': `${Math.min(index, 5) * 70}ms` }) as React.CSSProperties;

const getTodayIso = (): string => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

const FieldShell: React.FC<FieldShellProps> = ({
  id,
  label,
  required = false,
  error,
  className = '',
  children
}) => (
  <div className={`min-w-0 space-y-1.5 ${className}`}>
    <label htmlFor={id} className="block text-sm font-medium text-slate-700">
      {label}
      {required && (
        <>
          <span className="ml-1 text-red-600" aria-hidden="true">
            *
          </span>
          <span className="sr-only"> (required)</span>
        </>
      )}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="text-sm font-medium text-red-600">
        {error}
      </p>
    )}
  </div>
);

interface RadioGroupProps {
  name: string;
  legend: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  columnsClassName?: string;
}

const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  legend,
  options,
  value,
  onChange,
  columnsClassName = 'sm:grid-cols-2'
}) => (
  <fieldset>
    <legend className="mb-2 block text-sm font-medium text-slate-700">{legend}</legend>
    <div className={`grid gap-3 ${columnsClassName}`}>
      {options.map((option) => {
        const selected = value === option;
        return (
          <label
            key={option}
            className={`relative flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 text-base transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary has-[:focus-visible]:ring-offset-2 ${
              selected
                ? 'border-primary bg-primary/5'
                : 'border-slate-500 bg-white hover:border-primary'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={selected}
              onChange={() => onChange(option)}
              className="sr-only focus-visible:outline-none"
            />
            <span
              className={`grid size-5 shrink-0 place-items-center rounded-full border-2 ${
                selected ? 'border-primary' : 'border-slate-500'
              }`}
              aria-hidden="true"
            >
              {selected && <span className="size-2.5 rounded-full bg-primary" />}
            </span>
            <span className={`font-medium ${selected ? 'text-primary' : 'text-slate-700'}`}>{option}</span>
          </label>
        );
      })}
    </div>
  </fieldset>
);

export const IntakeFormPage: React.FC = () => {
  const [formData, setFormData] = useState<IntakeFormData>(initialFormData);
  const [errors, setErrors] = useState<IntakeErrors>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const serverErrorRef = useRef<HTMLDivElement>(null);

  const errorKeys = (Object.keys(errors) as ValidatableField[]).filter((key) => errors[key]);
  const maxDob = getTodayIso();

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  useEffect(() => {
    if (serverError) serverErrorRef.current?.focus();
  }, [serverError]);

  const handleChange = (name: keyof IntakeFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!(name in prev)) return prev;
      const key = name as ValidatableField;
      const next = { ...prev };
      const error = validateField(key, value);
      if (error) next[key] = error;
      else delete next[key];
      return next;
    });
  };

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    handleChange(event.target.name as keyof IntakeFormData, event.target.value);
  };

  const handleInputBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    if (!isValidatableField(name)) return;
    const error = validateField(name, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (error) next[name] = error;
      else delete next[name];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttemptedSubmit(true);
    setServerError(null);

    const nextErrors = validateForm(formData);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      window.requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      let result: { ok?: boolean; error?: string; fields?: Record<string, string> } | null = null;
      try {
        result = (await response.json()) as { ok?: boolean; error?: string; fields?: Record<string, string> };
      } catch {
        result = null;
      }

      if (!response.ok || result?.ok !== true) {
        if (response.status === 422 && result?.fields) {
          const nextFieldErrors: IntakeErrors = {};
          validatableFields.forEach((key) => {
            const message = result?.fields?.[key];
            if (message) nextFieldErrors[key] = message;
          });
          if (Object.keys(nextFieldErrors).length > 0) {
            setErrors(nextFieldErrors);
            window.requestAnimationFrame(() => summaryRef.current?.focus());
            return;
          }
        }
        throw new Error(result?.error || intakePage.errors.fallback);
      }

      setSubmitted(true);
      setAttemptedSubmit(false);
      setFormData(initialFormData);
    } catch (error) {
      const isNetworkError =
        error instanceof TypeError || (error instanceof Error && /failed to fetch|networkerror/i.test(error.message));
      const message =
        !isNetworkError && error instanceof Error && error.message ? error.message : intakePage.errors.fallback;
      setServerError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setAttemptedSubmit(false);
    setErrors({});
    setServerError(null);
    setFormData(initialFormData);
    window.requestAnimationFrame(() => {
      document.getElementById('firstName')?.focus();
    });
  };

  return (
    <div className="bg-background-light">
      {/* Hero Section */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page">
          <div className="max-w-3xl" data-reveal>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[13px] font-semibold uppercase tracking-wide text-primary">
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                assignment
              </span>
              {intakePage.hero.badge}
            </span>
            <h1 className="mb-4 text-fluid-hero font-bold text-slate-900">{intakePage.hero.title}</h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {intakePage.hero.description}
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 lg:py-16">
        <div className="container-page grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div
            className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8 lg:p-10"
            data-reveal
          >
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg border border-green-200 bg-green-50 p-6 text-center sm:p-8"
              >
                <span className="material-symbols-outlined mb-2 text-4xl text-green-700" aria-hidden="true">
                  check_circle
                </span>
                <h2
                  ref={successRef}
                  tabIndex={-1}
                  className="mb-2 text-xl font-semibold text-green-800 focus:outline-none sm:text-2xl"
                >
                  {intakePage.success.title}
                </h2>
                <p className="mx-auto max-w-md text-base leading-relaxed text-green-800">
                  {intakePage.success.description}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn btn-outline mt-5 w-full sm:w-auto"
                >
                  {intakePage.success.resetLabel}
                </button>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="flex items-center gap-2.5 text-xl font-semibold text-slate-900 sm:text-2xl">
                    <span className="material-symbols-outlined text-2xl text-primary" aria-hidden="true">
                      assignment
                    </span>
                    {intakePage.form.title}
                  </h2>
                </div>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-describedby="intake-required-note"
                  className="space-y-9"
                >
                  {attemptedSubmit && errorKeys.length > 0 && (
                    <div
                      ref={summaryRef}
                      tabIndex={-1}
                      role="alert"
                      aria-labelledby="intake-error-summary-title"
                      className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800"
                    >
                      <h3 id="intake-error-summary-title" className="mb-2 text-base font-semibold">
                        {intakePage.errors.summaryTitle}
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

                  <p id="intake-required-note" className="-mt-4 text-sm text-slate-600">
                    {intakePage.form.requiredNote}
                  </p>

                  {/* Honeypot field for spam reduction */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleInputChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* 1. Participant Details */}
                  <section aria-labelledby="intake-participant-heading">
                    <div className="mb-5 flex items-center gap-3.5">
                      <span
                        className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-deep text-sm font-semibold text-white"
                        aria-hidden="true"
                      >
                        1
                      </span>
                      <h3 id="intake-participant-heading" className="text-lg font-semibold text-slate-900">
                        {sections.participant.title}
                      </h3>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FieldShell id="ndisNumber" label={sections.participant.fields.ndisNumber.label}>
                        <input
                          id="ndisNumber"
                          name="ndisNumber"
                          type="text"
                          maxLength={50}
                          inputMode="numeric"
                          autoComplete="off"
                          value={formData.ndisNumber}
                          onChange={handleInputChange}
                          className={inputClass(false)}
                        />
                      </FieldShell>
                      <FieldShell id="language" label={sections.participant.fields.language.label}>
                        <input
                          id="language"
                          name="language"
                          type="text"
                          maxLength={100}
                          autoComplete="language"
                          value={formData.language}
                          onChange={handleInputChange}
                          className={inputClass(false)}
                        />
                      </FieldShell>
                      <FieldShell
                        id="firstName"
                        label={sections.participant.fields.firstName.label}
                        required
                        error={errors.firstName}
                      >
                        <input
                          type="text"
                          autoComplete="given-name"
                          maxLength={100}
                          value={formData.firstName}
                          onChange={handleInputChange}
                          onBlur={handleInputBlur}
                          required
                          className={inputClass(Boolean(errors.firstName))}
                          {...fieldA11y('firstName', errors.firstName)}
                        />
                      </FieldShell>
                      <FieldShell
                        id="surname"
                        label={sections.participant.fields.surname.label}
                        required
                        error={errors.surname}
                      >
                        <input
                          type="text"
                          autoComplete="family-name"
                          maxLength={100}
                          value={formData.surname}
                          onChange={handleInputChange}
                          onBlur={handleInputBlur}
                          required
                          className={inputClass(Boolean(errors.surname))}
                          {...fieldA11y('surname', errors.surname)}
                        />
                      </FieldShell>
                      <FieldShell id="dob" label={sections.participant.fields.dob.label}>
                        <input
                          id="dob"
                          name="dob"
                          type="date"
                          autoComplete="bday"
                          max={maxDob}
                          value={formData.dob}
                          onChange={handleInputChange}
                          className={inputClass(false)}
                        />
                      </FieldShell>
                      <FieldShell
                        id="phone"
                        label={sections.participant.fields.phone.label}
                        error={errors.phone}
                      >
                        <input
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          maxLength={40}
                          value={formData.phone}
                          onChange={handleInputChange}
                          onBlur={handleInputBlur}
                          className={inputClass(Boolean(errors.phone))}
                          {...fieldA11y('phone', errors.phone)}
                        />
                      </FieldShell>
                      <FieldShell
                        id="email"
                        label={sections.participant.fields.email.label}
                        required
                        error={errors.email}
                        className="sm:col-span-2"
                      >
                        <input
                          type="email"
                          autoComplete="email"
                          maxLength={254}
                          value={formData.email}
                          onChange={handleInputChange}
                          onBlur={handleInputBlur}
                          required
                          className={inputClass(Boolean(errors.email))}
                          {...fieldA11y('email', errors.email)}
                        />
                      </FieldShell>
                      <FieldShell
                        id="address"
                        label={sections.participant.fields.address.label}
                        className="sm:col-span-2"
                      >
                        <input
                          id="address"
                          name="address"
                          type="text"
                          maxLength={300}
                          autoComplete="street-address"
                          value={formData.address}
                          onChange={handleInputChange}
                          className={inputClass(false)}
                        />
                      </FieldShell>
                    </div>
                  </section>

                  {/* 2. About Participants */}
                  <section
                    aria-labelledby="intake-about-heading"
                    className="border-t border-slate-200 pt-8"
                  >
                    <div className="mb-5 flex items-center gap-3.5">
                      <span
                        className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-deep text-sm font-semibold text-white"
                        aria-hidden="true"
                      >
                        2
                      </span>
                      <h3 id="intake-about-heading" className="text-lg font-semibold text-slate-900">
                        {sections.about.title}
                      </h3>
                    </div>
                    <div className="grid gap-5">
                      <FieldShell id="diagnosis" label={sections.about.fields.diagnosis.label}>
                        <input
                          id="diagnosis"
                          name="diagnosis"
                          type="text"
                          maxLength={300}
                          value={formData.diagnosis}
                          onChange={handleInputChange}
                          className={inputClass(false)}
                        />
                      </FieldShell>
                      <RadioGroup
                        name="behaviourSupport"
                        legend={sections.about.fields.behaviourSupport.label}
                        options={sections.about.fields.behaviourSupport.options}
                        value={formData.behaviourSupport}
                        onChange={(value) => handleChange('behaviourSupport', value)}
                        columnsClassName="grid-cols-2 sm:max-w-xs"
                      />
                      <FieldShell id="personalNeeds" label={sections.about.fields.personalNeeds.label}>
                        <textarea
                          id="personalNeeds"
                          name="personalNeeds"
                          rows={4}
                          maxLength={5000}
                          value={formData.personalNeeds}
                          onChange={handleInputChange}
                          className={`${inputClass(false)} resize-y`}
                        />
                      </FieldShell>
                    </div>
                  </section>

                  {/* 3. Plan Details */}
                  <section aria-labelledby="intake-plan-heading" className="border-t border-slate-200 pt-8">
                    <div className="mb-5 flex items-center gap-3.5">
                      <span
                        className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-deep text-sm font-semibold text-white"
                        aria-hidden="true"
                      >
                        3
                      </span>
                      <h3 id="intake-plan-heading" className="text-lg font-semibold text-slate-900">
                        {sections.plan.title}
                      </h3>
                    </div>
                    <RadioGroup
                      name="planManagement"
                      legend={sections.plan.fields.planManagement.label}
                      options={sections.plan.fields.planManagement.options}
                      value={formData.planManagement}
                      onChange={(value) => handleChange('planManagement', value)}
                      columnsClassName="sm:grid-cols-3"
                    />
                  </section>

                  {/* 4. Support Person */}
                  <section
                    aria-labelledby="intake-support-heading"
                    className="border-t border-slate-200 pt-8"
                  >
                    <div className="mb-5 flex items-center gap-3.5">
                      <span
                        className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-deep text-sm font-semibold text-white"
                        aria-hidden="true"
                      >
                        4
                      </span>
                      <h3 id="intake-support-heading" className="text-lg font-semibold text-slate-900">
                        {sections.support.title}
                      </h3>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FieldShell
                        id="participantRelationship"
                        label={sections.support.fields.participantRelationship.label}
                      >
                        <div className="relative">
                          <select
                            id="participantRelationship"
                            name="participantRelationship"
                            value={formData.participantRelationship}
                            onChange={handleInputChange}
                            className={`${inputClass(false)} appearance-none pr-11`}
                          >
                            <option value="">{sections.support.fields.participantRelationship.placeholder}</option>
                            {sections.support.fields.participantRelationship.options.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                          <span
                            className="material-symbols-outlined pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xl text-slate-500"
                            aria-hidden="true"
                          >
                            expand_more
                          </span>
                        </div>
                      </FieldShell>
                      <FieldShell id="supportName" label={sections.support.fields.supportName.label}>
                        <input
                          id="supportName"
                          name="supportName"
                          type="text"
                          maxLength={100}
                          autoComplete="off"
                          value={formData.supportName}
                          onChange={handleInputChange}
                          className={inputClass(false)}
                        />
                      </FieldShell>
                      <FieldShell id="supportRelation" label={sections.support.fields.supportRelation.label}>
                        <input
                          id="supportRelation"
                          name="supportRelation"
                          type="text"
                          maxLength={100}
                          value={formData.supportRelation}
                          onChange={handleInputChange}
                          className={inputClass(false)}
                        />
                      </FieldShell>
                      <FieldShell
                        id="supportPhone"
                        label={sections.support.fields.supportPhone.label}
                        error={errors.supportPhone}
                      >
                        <input
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          maxLength={40}
                          value={formData.supportPhone}
                          onChange={handleInputChange}
                          onBlur={handleInputBlur}
                          className={inputClass(Boolean(errors.supportPhone))}
                          {...fieldA11y('supportPhone', errors.supportPhone)}
                        />
                      </FieldShell>
                      <FieldShell
                        id="supportEmail"
                        label={sections.support.fields.supportEmail.label}
                        error={errors.supportEmail}
                        className="sm:col-span-2"
                      >
                        <input
                          type="email"
                          autoComplete="email"
                          maxLength={254}
                          value={formData.supportEmail}
                          onChange={handleInputChange}
                          onBlur={handleInputBlur}
                          className={inputClass(Boolean(errors.supportEmail))}
                          {...fieldA11y('supportEmail', errors.supportEmail)}
                        />
                      </FieldShell>
                    </div>
                  </section>

                  {/* 5. Preferred Start Date */}
                  <section aria-labelledby="intake-date-heading" className="border-t border-slate-200 pt-8">
                    <div className="mb-5 flex items-center gap-3.5">
                      <span
                        className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-deep text-sm font-semibold text-white"
                        aria-hidden="true"
                      >
                        5
                      </span>
                      <h3 id="intake-date-heading" className="text-lg font-semibold text-slate-900">
                        {sections.start.title}
                      </h3>
                    </div>
                    <div className="max-w-sm">
                      <FieldShell id="startDate" label={sections.start.fields.startDate.label}>
                        <input
                          id="startDate"
                          name="startDate"
                          type="date"
                          value={formData.startDate}
                          onChange={handleInputChange}
                          className={inputClass(false)}
                        />
                      </FieldShell>
                    </div>
                  </section>

                  {serverError && (
                    <div
                      ref={serverErrorRef}
                      tabIndex={-1}
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800"
                    >
                      <p className="flex items-start gap-2.5 text-base font-medium">
                        <span className="material-symbols-outlined text-xl" aria-hidden="true">
                          error
                        </span>
                        <span>{serverError}</span>
                      </p>
                    </div>
                  )}

                  <div className="border-t border-slate-200 pt-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <p
                        id="intake-privacy-note"
                        className="flex max-w-md items-start gap-1.5 text-sm text-slate-600"
                      >
                        <span className="material-symbols-outlined text-base text-slate-500" aria-hidden="true">
                          info
                        </span>
                        {intakePage.form.privacyNote}
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        aria-busy={submitting}
                        className="btn btn-primary w-full shrink-0 py-3.5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                      >
                        {submitting ? (
                          <>
                            <span className="material-symbols-outlined animate-spin" aria-hidden="true">
                              refresh
                            </span>
                            {intakePage.form.submittingLabel}
                          </>
                        ) : (
                          <>
                            <span className="material-symbols-outlined text-xl" aria-hidden="true">
                              send
                            </span>
                            {intakePage.form.submitButton}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              </>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4" data-reveal style={revealDelay(1)}>
            <div className="rounded-xl bg-primary-deep p-6 text-white sm:p-8">
              <h2 className="mb-5 flex items-center gap-2.5 text-fluid-card font-semibold">
                <span className="material-symbols-outlined text-2xl text-accent-gold" aria-hidden="true">
                  checklist
                </span>
                {intakePage.sidebar.nextTitle}
              </h2>
              <ol className="space-y-4">
                {intakePage.sidebar.nextSteps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span
                      className="grid size-7 shrink-0 place-items-center rounded-full bg-accent-gold text-sm font-semibold text-primary-deep"
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                    <span className="text-[15px] leading-relaxed text-white/90">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-6 border-t border-white/15 pt-6">
                <h3 className="mb-2 text-base font-semibold text-white">{intakePage.sidebar.helpTitle}</h3>
                <p className="mb-4 text-[15px] leading-relaxed text-white/80">{intakePage.sidebar.helpText}</p>
                <div className="flex flex-col">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex min-h-11 items-center gap-2.5 font-medium text-white transition-colors hover:text-accent-gold"
                  >
                    <span className="material-symbols-outlined text-xl text-accent-gold" aria-hidden="true">
                      call
                    </span>
                    {siteConfig.contact.phone}
                  </a>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="inline-flex min-h-11 items-center gap-2.5 break-all font-medium text-white transition-colors hover:text-accent-gold"
                  >
                    <span className="material-symbols-outlined text-xl text-accent-gold" aria-hidden="true">
                      mail
                    </span>
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="mb-3 flex items-center gap-2.5 text-lg font-semibold text-slate-900">
                <span className="material-symbols-outlined text-2xl text-primary" aria-hidden="true">
                  lock
                </span>
                {intakePage.sidebar.privacyTitle}
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">{intakePage.sidebar.privacyText}</p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default IntakeFormPage;
