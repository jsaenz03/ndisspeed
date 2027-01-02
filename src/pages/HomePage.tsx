import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { homePage, servicesPage, siteConfig } from '../data/mockData';

const revealDelay = (index: number): React.CSSProperties =>
  ({ '--reveal-delay': `${Math.min(index, 5) * 70}ms` }) as React.CSSProperties;

export const HomePage: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [canScroll, setCanScroll] = useState({ prev: false, next: true });

  const updateScrollState = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScroll({
      prev: el.scrollLeft > 0,
      next: el.scrollLeft < el.scrollWidth - el.clientWidth - 1
    });
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollServices = (direction: 1 | -1) => {
    const el = carouselRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-carousel-card]');
    const step = (card?.offsetWidth ?? 320) + 20; // 20px = gap-5
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * step, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="bg-background-light">
      {/* Hero Section */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-5 sm:space-y-6">
              <div
                className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[13px] font-semibold uppercase tracking-wide text-primary"
                data-reveal
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">verified_user</span>
                {homePage.hero.badge}
              </div>
              <h1 className="text-fluid-hero font-bold text-slate-900" data-reveal style={revealDelay(1)}>
                Welcome To <span className="block text-primary">{siteConfig.name}</span>
              </h1>
              <p
                className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
                data-reveal
                style={revealDelay(2)}
              >
                {homePage.hero.subheadline}
              </p>
              <div
                className="flex flex-col gap-3 pt-1 sm:flex-row sm:pt-2"
                data-reveal
                style={revealDelay(3)}
              >
                <Link to="/intake-form" className="btn btn-primary w-full sm:w-auto">
                  {homePage.hero.ctaPrimary}
                </Link>
                <Link to="/services" className="btn btn-outline w-full sm:w-auto">
                  {homePage.hero.ctaSecondary}
                </Link>
              </div>
              <div
                className="flex flex-wrap items-center gap-4 pt-1 sm:gap-5"
                aria-label="Accreditations"
                data-reveal
                style={revealDelay(4)}
              >
                <img
                  src="/images/registered-ndis-provider.jpg"
                  alt="I love NDIS — We are a registered NDIS provider"
                  width={900}
                  height={472}
                  decoding="async"
                  className="h-10 w-auto rounded-md object-contain sm:h-12"
                />
                <img
                  src="/images/nds-member.jpg"
                  alt="NDS National Disability Services member"
                  width={900}
                  height={595}
                  decoding="async"
                  className="h-10 w-auto rounded-md object-contain sm:h-12"
                />
              </div>
            </div>
            <div className="relative" data-reveal style={revealDelay(2)}>
              <div className="overflow-hidden rounded-xl">
                <img
                  src={homePage.hero.image.src}
                  alt={homePage.hero.image.alt}
                  width={757}
                  height={768}
                  decoding="async"
                  className="aspect-[4/3] h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPEED Values Section */}
      <section className="bg-primary-deep py-16 sm:py-20">
        <div className="container-page">
          <div className="mb-10 text-center sm:mb-12" data-reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent-gold">
              {homePage.values.subtitle}
            </p>
            <h2 className="text-fluid-section font-bold text-white">{homePage.values.title}</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {homePage.values.items.map((value, index) => (
              <div
                key={value.letter}
                className="rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/10 sm:p-6 sm:last:col-span-2 lg:last:col-span-1"
                data-reveal
                style={revealDelay(index)}
              >
                <div className="mb-4 grid size-10 place-items-center rounded-lg bg-accent-gold/15 text-accent-gold">
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">{value.icon}</span>
                </div>
                <h3 className="mb-2 text-base font-semibold text-white">{value.title}</h3>
                <p className="text-[15px] leading-relaxed text-white/75">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NDIS Services Grid */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="mb-10 flex flex-col gap-5 sm:mb-12 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="max-w-2xl" data-reveal>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">
                {homePage.services.subtitle}
              </p>
              <h2 className="text-fluid-section font-bold text-slate-900">
                {homePage.services.title}
              </h2>
            </div>
            <div
              className="flex items-center gap-3 self-start sm:gap-4 md:self-auto"
              data-reveal
              style={revealDelay(1)}
            >
              <Link
                to="/services"
                className="group inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-primary"
              >
                {homePage.services.cta}
                <span
                  className="material-symbols-outlined text-xl motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollServices(-1)}
                  disabled={!canScroll.prev}
                  aria-label="Scroll services backward"
                  className="grid size-11 place-items-center rounded-full border border-slate-300 bg-white text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-40"
                >
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">chevron_left</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollServices(1)}
                  disabled={!canScroll.next}
                  aria-label="Scroll services forward"
                  className="grid size-11 place-items-center rounded-full border border-slate-300 bg-white text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-40"
                >
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
          <div
            ref={carouselRef}
            role="region"
            aria-label="All NDIS services"
            tabIndex={0}
            onScroll={updateScrollState}
            data-reveal
            style={revealDelay(2)}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {servicesPage.servicesGrid.services.map((service) => (
              <article
                key={service.title}
                data-carousel-card
                className="flex w-[min(80vw,320px)] shrink-0 snap-start flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-primary/40 hover:shadow-md sm:p-7"
              >
                <div
                  className={`mb-4 grid size-11 place-items-center rounded-lg ${
                    service.color === 'accent'
                      ? 'bg-primary-deep text-accent-gold'
                      : 'bg-primary/10 text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">{service.icon}</span>
                </div>
                <h3 className="mb-2.5 text-fluid-card font-semibold text-slate-900">{service.title}</h3>
                <p className="text-base leading-relaxed text-slate-600">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="bg-slate-50 py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-4" data-reveal>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-2xl text-primary" aria-hidden="true">flag</span>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  {homePage.mission.title}
                </h2>
              </div>
              <p className="max-w-prose text-base leading-relaxed text-slate-600 lg:text-lg">
                {homePage.mission.content}
              </p>
              <ul className="space-y-3 pt-1">
                {homePage.mission.points.map((point) => (
                  <li key={point} className="flex gap-3 text-slate-700">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">check</span>
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4" data-reveal style={revealDelay(2)}>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-2xl text-primary" aria-hidden="true">visibility</span>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  {homePage.vision.title}
                </h2>
              </div>
              <p className="max-w-prose text-base leading-relaxed text-slate-600 lg:text-lg">
                {homePage.vision.content}
              </p>
              <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="flex gap-3">
                  <span className="material-symbols-outlined text-2xl text-primary" aria-hidden="true">format_quote</span>
                  <blockquote className="italic leading-relaxed text-slate-600">{homePage.vision.quote}</blockquote>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 sm:mt-12" data-reveal>
            <img
              src="/images/photo-muslim2.jpg"
              alt="A family sharing a happy moment together at home"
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
            {homePage.cta.headline}
          </h2>
          <p
            className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
            data-reveal
            style={revealDelay(1)}
          >
            {homePage.cta.subheadline}
          </p>
          <div
            className="flex flex-col justify-center gap-3 sm:flex-row"
            data-reveal
            style={revealDelay(2)}
          >
            <Link to="/intake-form" className="btn btn-white w-full sm:w-auto">
              {homePage.cta.primary}
            </Link>
            <a href={siteConfig.contact.phoneHref} className="btn btn-outline-light w-full sm:w-auto">
              {homePage.cta.secondary}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
