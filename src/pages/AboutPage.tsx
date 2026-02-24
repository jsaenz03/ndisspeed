import React from 'react';
import { Link } from 'react-router-dom';
import { aboutPage } from '../data/mockData';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-background-light">
      {/* Hero Section */}
      <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-slate-900/40 z-10"></div>
        <img
          src={aboutPage.hero.image.src}
          alt={aboutPage.hero.image.alt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-4xl px-6 text-center text-white">
          <div className="flex items-center justify-center gap-2 mb-6 text-sm font-medium uppercase tracking-widest opacity-90">
            <Link to="/" className="hover:text-white/80 transition-colors">{aboutPage.hero.breadcrumb.home}</Link>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-white/80">{aboutPage.hero.breadcrumb.current}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            {aboutPage.hero.title}
          </h1>
          <p className="text-lg md:text-xl font-normal text-white/90 max-w-2xl mx-auto">
            {aboutPage.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="py-20 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded">
              {aboutPage.story.tag}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-text tracking-tight">
              {aboutPage.story.title}
            </h2>
            {aboutPage.story.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-lg text-neutral-muted leading-relaxed">
                {paragraph}
              </p>
            ))}
            <div className="pt-4">
              <div className="flex items-center gap-4 p-4 border-l-4 border-primary bg-primary-deep/5 rounded-r-lg">
                <span className="material-symbols-outlined text-primary text-4xl">diversity_3</span>
                <p className="italic text-neutral-text font-medium">"{aboutPage.story.quote}"</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
            <img
              src={aboutPage.story.image.src}
              alt={aboutPage.story.image.alt}
              className="rounded-2xl shadow-2xl relative z-10 w-full object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-6 lg:px-20 bg-primary-deep/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-4">
            <div className="size-14 bg-primary rounded-xl flex items-center justify-center text-white mb-2 shadow-lg shadow-primary/30">
              <span className="material-symbols-outlined text-3xl">flag</span>
            </div>
            <h3 className="text-2xl font-bold text-neutral-text">{aboutPage.missionVision.mission.title}</h3>
            <p className="text-neutral-muted leading-relaxed text-lg">
              {aboutPage.missionVision.mission.content}
            </p>
          </div>
          <div className="bg-primary-deep p-10 rounded-2xl shadow-xl flex flex-col gap-4 text-white">
            <div className="size-14 bg-white/20 rounded-xl flex items-center justify-center text-white mb-2 backdrop-blur-md">
              <span className="material-symbols-outlined text-3xl">visibility</span>
            </div>
            <h3 className="text-2xl font-bold">{aboutPage.missionVision.vision.title}</h3>
            <p className="text-white/90 leading-relaxed text-lg">
              {aboutPage.missionVision.vision.content}
            </p>
          </div>
        </div>
      </section>

      {/* SPEED Values Section */}
      <section className="py-24 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-neutral-text mb-4">{aboutPage.values.title}</h2>
            <p className="text-lg text-neutral-muted">{aboutPage.values.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {aboutPage.values.items.map((value) => (
              <div
                key={value.letter}
                className="p-8 rounded-xl bg-primary-deep/5 border border-slate-100 flex flex-col items-center text-center transition-all hover:bg-white hover:shadow-xl hover:-translate-y-1"
              >
                <span className="text-5xl font-black text-primary/20 mb-4 select-none">{value.letter}</span>
                <div className="text-primary mb-4">
                  <span className="material-symbols-outlined text-4xl">{value.icon}</span>
                </div>
                <h4 className="text-xl font-bold mb-2">{value.title}</h4>
                <p className="text-sm text-neutral-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-24 px-6 lg:px-20 bg-primary-deep/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold text-neutral-text mb-4 tracking-tight">{aboutPage.team.title}</h2>
              <p className="text-lg text-neutral-muted">{aboutPage.team.subtitle}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aboutPage.team.members.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 group">
                <div className="h-80 overflow-hidden">
                  <img
                    src={member.image.src}
                    alt={member.image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold text-neutral-text mb-1">{member.name}</h4>
                  <p className="text-primary font-semibold text-sm mb-4">{member.role}</p>
                  <p className="text-neutral-muted text-sm leading-relaxed mb-6">{member.bio}</p>
                  <div className="flex gap-3">
                    <a className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all" href="#">
                      <span className="material-symbols-outlined text-sm">alternate_email</span>
                    </a>
                    <a className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all" href="#">
                      <span className="material-symbols-outlined text-sm">share</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-20 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8 tracking-tight">{aboutPage.cta.title}</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-white text-primary font-bold py-4 px-10 rounded-xl hover:bg-accent-gold/10 transition-all text-lg shadow-lg text-center"
            >
              {aboutPage.cta.primary}
            </Link>
            <Link
              to="/services"
              className="w-full sm:w-auto border-2 border-white/40 text-white font-bold py-4 px-10 rounded-xl hover:bg-white/10 transition-all text-lg text-center"
            >
              {aboutPage.cta.secondary}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
