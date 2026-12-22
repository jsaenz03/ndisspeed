import React from 'react';
import { Link } from 'react-router-dom';
import { servicesPage, siteConfig } from '../data/mockData';

const revealDelay = (index: number): React.CSSProperties =>
  ({ '--reveal-delay': `${Math.min(index, 5) * 70}ms` }) as React.CSSProperties;

export const ServicesPage: React.FC = () => {
  return (
    <div className="min-h-dvh bg-background-light">
      {/* Hero Section */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <span className="mb-5 inline-flex items-center rounded-full bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary">
              {servicesPage.hero.badge}
            </span>
            <h1 className="mb-4 text-fluid-hero font-bold text-slate-900 sm:mb-5">
              {servicesPage.hero.title}
            </h1>
            <p className="mb-7 max-w-xl text-base leading-relaxed text-slate-600 sm:mb-8 sm:text-lg">
              {servicesPage.hero.description}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/intake-form" className="btn btn-primary w-full sm:w-auto">
                {servicesPage.hero.ctaPrimary}
              </Link>
              <a href="#services-grid" className="btn btn-outline w-full sm:w-auto">
                {servicesPage.hero.ctaSecondary}
              </a>
            </div>
          </div>
          <div className="relative" data-reveal style={revealDelay(2)}>
            <img
              src={servicesPage.hero.image.src}
              alt={servicesPage.hero.image.alt}
              width={757}
              height={684}
              decoding="async"
              className="aspect-[4/3] w-full rounded-xl object-cover sm:aspect-[16/10] lg:aspect-[5/4]"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services-grid" className="scroll-mt-24 bg-slate-50 py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="mb-10 text-center sm:mb-12" data-reveal>
            <h2 className="mb-3 text-fluid-section font-bold text-slate-900 sm:mb-4">
              {servicesPage.servicesGrid.title}
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {servicesPage.servicesGrid.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {servicesPage.servicesGrid.services.map((service, index) => (
              <div
                key={service.title}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-primary/40 hover:shadow-md sm:p-7"
                data-reveal
                style={revealDelay(index)}
              >
                <div
                  className={`mb-4 grid size-12 place-items-center rounded-lg ${
                    service.color === 'accent'
                      ? 'bg-primary-deep text-accent-gold'
                      : 'bg-primary/10 text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">{service.icon}</span>
                </div>
                <h3 className="mb-2.5 text-fluid-card font-semibold text-slate-900">{service.title}</h3>
                <p className="mb-5 flex-grow text-base leading-relaxed text-slate-600">{service.description}</p>
                <ul className="mb-6 space-y-2.5 text-[15px] text-slate-700">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-xs" aria-hidden="true">check</span>
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/intake-form"
                  aria-label={`Enquire now about ${service.title}`}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-slate-50 px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  Enquire Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NDIS Process Section */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
            <div className="lg:w-1/2" data-reveal>
              <h2 className="mb-4 text-fluid-section font-bold text-slate-900 sm:mb-5">
                {servicesPage.process.title}
              </h2>
              <p className="mb-8 max-w-prose text-base leading-relaxed text-slate-600 sm:mb-9 sm:text-lg">
                {servicesPage.process.description}
              </p>
              <ol className="space-y-6 sm:space-y-7">
                {servicesPage.process.steps.map((step) => (
                  <li key={step.number} className="flex gap-4">
                    <span
                      className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-white"
                      aria-hidden="true"
                    >
                      {step.number}
                    </span>
                    <div className="pt-0.5">
                      <h3 className="mb-1.5 text-lg font-semibold">{step.title}</h3>
                      <p className="text-base leading-relaxed text-slate-600">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:w-1/2" data-reveal style={revealDelay(2)}>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:p-10">
                <h3 className="mb-5 flex items-center gap-3 text-xl font-bold">
                  <span className="material-symbols-outlined text-2xl text-primary" aria-hidden="true">help_center</span>
                  {servicesPage.categories.title}
                </h3>
                <p className="mb-6 text-base leading-relaxed text-slate-700">
                  {servicesPage.categories.subtitle}
                </p>
                <div className="space-y-3">
                  {servicesPage.categories.items.map((category) => (
                    <div key={category.title} className="rounded-lg border border-slate-200 bg-white p-4">
                      <h4 className="mb-1 font-semibold text-primary">{category.title}</h4>
                      <p className="text-[15px] leading-relaxed text-slate-600">{category.description}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 border-t border-slate-200 pt-6">
                  <p className="text-[15px] italic text-slate-600">{servicesPage.categories.footerNote}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 sm:mt-14" data-reveal>
            <img
              src={servicesPage.process.image.src}
              alt={servicesPage.process.image.alt}
              width={1600}
              height={547}
              loading="lazy"
              decoding="async"
              className="aspect-[2/1] w-full rounded-xl object-cover object-[75%_center] sm:aspect-[3/1] sm:object-center"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="container-page text-center">
          <h2 className="mb-4 text-fluid-section font-bold text-white" data-reveal>
            {servicesPage.cta.title}
          </h2>
          <p
            className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
            data-reveal
            style={revealDelay(1)}
          >
            {servicesPage.cta.description}
          </p>
          <div
            className="flex flex-col justify-center gap-3 sm:flex-row"
            data-reveal
            style={revealDelay(2)}
          >
            <Link to="/intake-form" className="btn btn-white w-full sm:w-auto">
              {servicesPage.cta.primary}
            </Link>
            <Link to="/contact#locations" className="btn btn-outline-light w-full sm:w-auto">
              {servicesPage.cta.secondary}
            </Link>
          </div>
          <div
            className="mt-9 flex flex-col flex-wrap items-center justify-center gap-x-8 gap-y-2 text-white/85 sm:flex-row"
            data-reveal
            style={revealDelay(3)}
          >
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex min-h-11 items-center gap-2 font-medium transition-colors hover:text-white"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">call</span>
              <span>{servicesPage.cta.phone}</span>
            </a>
            <a
              href={siteConfig.contact.emailHref}
              className="inline-flex min-h-11 items-center gap-2 break-words font-medium transition-colors hover:text-white"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">mail</span>
              <span>{servicesPage.cta.email}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
