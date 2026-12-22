import React from 'react';
import { Link } from 'react-router-dom';
import { aboutPage, siteConfig } from '../data/mockData';

const revealDelay = (index: number): React.CSSProperties =>
  ({ '--reveal-delay': `${Math.min(index, 5) * 70}ms` }) as React.CSSProperties;

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-background-light">
      {/* Hero Section */}
      <section
        data-dark-surface
        className="relative isolate flex min-h-[clamp(360px,52vw,480px)] items-center overflow-hidden"
      >
        <img
          src={aboutPage.hero.image.src}
          alt={aboutPage.hero.image.alt}
          width={1600}
          height={547}
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[78%_center] md:object-center"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-primary-deep/85 via-slate-950/70 to-primary-deep/90"
          aria-hidden="true"
        />
        <div className="container-page py-14 sm:py-20">
          <div className="mx-auto max-w-4xl text-center text-white">
            <nav aria-label="Breadcrumb" className="mb-5 sm:mb-6">
              <ol className="flex items-center justify-center gap-2 text-sm font-medium">
                <li>
                  <Link
                    to="/"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center transition-colors hover:text-white/80"
                  >
                    {aboutPage.hero.breadcrumb.home}
                  </Link>
                </li>
                <li aria-hidden="true">
                  <span className="material-symbols-outlined text-sm opacity-70" aria-hidden="true">chevron_right</span>
                </li>
                <li aria-current="page" className="text-white/80">
                  {aboutPage.hero.breadcrumb.current}
                </li>
              </ol>
            </nav>
            <h1 className="mb-4 text-fluid-hero font-bold sm:mb-5" data-reveal>
              {aboutPage.hero.title}
            </h1>
            <p
              className="mx-auto max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg"
              data-reveal
              style={revealDelay(1)}
            >
              {aboutPage.hero.subtitle}
            </p>
            <div data-reveal style={revealDelay(2)}>
              <a href={aboutPage.hero.ctaHref} className="btn btn-white mt-7">
                {aboutPage.hero.ctaLabel}
                <span className="material-symbols-outlined text-xl" aria-hidden="true">arrow_downward</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4 sm:space-y-5" data-reveal>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              {aboutPage.story.tag}
            </p>
            <h2 className="text-fluid-section font-bold text-neutral-text">
              {aboutPage.story.title}
            </h2>
            {aboutPage.story.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-prose text-base leading-relaxed text-slate-600 lg:text-lg">
                {paragraph}
              </p>
            ))}
            <div className="pt-1 sm:pt-2">
              <div className="flex items-start gap-3 border-l-4 border-primary bg-slate-50 p-5">
                <span className="material-symbols-outlined text-3xl text-primary" aria-hidden="true">diversity_3</span>
                <blockquote className="italic leading-relaxed text-neutral-text">
                  &ldquo;{aboutPage.story.quote}&rdquo;
                </blockquote>
              </div>
            </div>
          </div>
          <div className="relative" data-reveal style={revealDelay(2)}>
            <img
              src={aboutPage.story.image.src}
              alt={aboutPage.story.image.alt}
              width={757}
              height={684}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-slate-50 py-14 sm:py-16">
        <div className="container-page grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          <div
            className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10"
            data-reveal
          >
            <div className="grid size-12 place-items-center rounded-lg bg-primary text-white">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">flag</span>
            </div>
            <h2 className="text-2xl font-bold text-neutral-text">
              {aboutPage.missionVision.mission.title}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 lg:text-lg">
              {aboutPage.missionVision.mission.content}
            </p>
          </div>
          <div
            className="flex flex-col gap-4 rounded-xl bg-primary-deep p-6 text-white sm:p-8 lg:p-10"
            data-reveal
            style={revealDelay(1)}
          >
            <div className="grid size-12 place-items-center rounded-lg bg-white/15 text-white">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">visibility</span>
            </div>
            <h2 className="text-2xl font-bold">{aboutPage.missionVision.vision.title}</h2>
            <p className="text-base leading-relaxed text-white/85 lg:text-lg">
              {aboutPage.missionVision.vision.content}
            </p>
          </div>
        </div>
      </section>

      {/* SPEED Values Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-page">
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12" data-reveal>
            <h2 className="mb-3 text-fluid-section font-bold text-neutral-text sm:mb-4">
              {aboutPage.values.title}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">{aboutPage.values.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {aboutPage.values.items.map((value, index) => (
              <div
                key={value.letter}
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-6 text-center sm:last:col-span-2 md:last:col-span-1 lg:last:col-span-1"
                data-reveal
                style={revealDelay(index)}
              >
                <div className="mb-4 text-primary">
                  <span className="material-symbols-outlined text-3xl" aria-hidden="true">{value.icon}</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-neutral-text">{value.title}</h3>
                <p className="text-[15px] leading-relaxed text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section id="team" className="scroll-mt-24 bg-slate-50 py-16 sm:py-20">
        <div className="container-page">
          <div className="mb-10 max-w-2xl sm:mb-12" data-reveal>
            <h2 className="mb-3 text-fluid-section font-bold text-neutral-text">
              {aboutPage.team.title}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">{aboutPage.team.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {aboutPage.team.members.map((member, index) => (
              <div
                key={member.name}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white"
                data-reveal
                style={revealDelay(index)}
              >
                <div className="h-64 overflow-hidden sm:h-72">
                  <img
                    src={member.image.src}
                    alt={member.image.alt}
                    width={757}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 ${
                      index === 2 ? 'object-[72%_center]' : ''
                    }`}
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="mb-1 text-fluid-card font-semibold text-neutral-text">{member.name}</h3>
                  <p className="mb-3 text-sm font-medium text-primary">{member.role}</p>
                  <p className="mb-5 text-base leading-relaxed text-slate-600">{member.bio}</p>
                  <div className="flex gap-2">
                    <a
                      className="grid size-11 place-items-center rounded-md bg-slate-100 text-slate-600 transition-colors hover:bg-primary hover:text-white"
                      href={`${siteConfig.contact.emailHref}?subject=${encodeURIComponent(`Enquiry for ${member.name}`)}`}
                      aria-label={`Email ${member.name}`}
                    >
                      <span className="material-symbols-outlined text-lg" aria-hidden="true">alternate_email</span>
                    </a>
                    <a
                      className="grid size-11 place-items-center rounded-md bg-slate-100 text-slate-600 transition-colors hover:bg-primary hover:text-white"
                      href={siteConfig.contact.phoneHref}
                      aria-label={`Call ${siteConfig.name} about ${member.name}`}
                    >
                      <span className="material-symbols-outlined text-lg" aria-hidden="true">call</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-8 text-fluid-section font-bold text-white" data-reveal>
              {aboutPage.cta.title}
            </h2>
            <div
              className="flex flex-col items-center justify-center gap-3 sm:flex-row"
              data-reveal
              style={revealDelay(1)}
            >
              <Link to="/intake-form" className="btn btn-white w-full sm:w-auto">
                {aboutPage.cta.primary}
              </Link>
              <Link to="/services" className="btn btn-outline-light w-full sm:w-auto">
                {aboutPage.cta.secondary}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
