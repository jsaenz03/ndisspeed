import React from 'react';
import { Link } from 'react-router-dom';
import { homePage, siteConfig } from '../data/mockData';

export const HomePage: React.FC = () => {
  return (
    <div className="bg-background-light">
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm">verified_user</span>
                {homePage.hero.badge}
              </div>
              <h1 className="text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
                Welcome To <br /><span className="text-primary">Speed Care Services</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
                {homePage.hero.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/services"
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg text-base font-bold transition-all shadow-xl shadow-primary/25 text-center"
                >
                  {homePage.hero.ctaPrimary}
                </Link>
                <Link
                  to="/about"
                  className="bg-primary-deep hover:bg-primary-deep/90 text-white px-8 py-4 rounded-lg text-base font-bold transition-all shadow-lg text-center"
                >
                  {homePage.hero.ctaSecondary}
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-accent-yellow/10 rounded-full blur-3xl"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src={homePage.hero.image.src}
                  alt={homePage.hero.image.alt}
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPEED Values Section */}
      <section className="py-20 bg-primary-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-sm font-bold text-accent-gold uppercase tracking-[0.2em] mb-4">
            {homePage.values.subtitle}
          </h2>
          <h3 className="text-4xl font-black text-white tracking-tight">
            {homePage.values.title}
          </h3>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {homePage.values.items.map((value) => (
              <div
                key={value.letter}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:bg-white/20 transition-colors group"
              >
                <div className="w-12 h-12 bg-accent-yellow/20 rounded-lg flex items-center justify-center text-accent-gold mb-6 group-hover:bg-accent-yellow/30 transition-all">
                  <span className="material-symbols-outlined">{value.icon}</span>
                </div>
                <h4 className="text-xl font-bold mb-3 text-white">{value.title}</h4>
                <p className="text-sm text-white/80 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NDIS Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">
                {homePage.services.subtitle}
              </h2>
              <h3 className="text-4xl font-black text-slate-900 tracking-tight">
                {homePage.services.title}
              </h3>
            </div>
            <Link
              to="/services"
              className="text-primary font-bold flex items-center gap-2 group border-b-2 border-transparent hover:border-primary transition-all"
            >
              {homePage.services.cta}
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {homePage.services.items.map((service) => (
              <div
                key={service.title}
                className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 transition-transform hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-4">{service.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-primary-deep/5 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-primary">
                <span className="material-symbols-outlined text-3xl">flag</span>
                <h3 className="text-3xl font-black tracking-tight text-slate-900">
                  {homePage.mission.title}
                </h3>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed">{homePage.mission.content}</p>
              <ul className="space-y-4">
                {homePage.mission.points.map((point, index) => (
                  <li key={index} className="flex gap-3 text-slate-700">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary flex-shrink-0">
                      <span className="material-symbols-outlined text-sm">check</span>
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-primary">
                <span className="material-symbols-outlined text-3xl">visibility</span>
                <h3 className="text-3xl font-black tracking-tight text-slate-900">
                  {homePage.vision.title}
                </h3>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed">{homePage.vision.content}</p>
              <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-primary text-4xl">format_quote</span>
                  <p className="italic text-slate-600">{homePage.vision.quote}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary"></div>
        <div className="absolute right-0 top-0 w-1/3 h-full bg-accent-yellow/10 skew-x-12 transform translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-8">
            {homePage.cta.headline}
          </h2>
          <p className="text-accent-gold text-lg max-w-2xl mx-auto mb-12">
            {homePage.cta.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link
              to="/contact"
              className="bg-white text-primary hover:bg-accent-gold px-10 py-4 rounded-lg font-black text-lg transition-all shadow-xl text-center"
            >
              {homePage.cta.primary}
            </Link>
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\D/g, '')}`}
              className="bg-accent-yellow text-primary-deep hover:bg-accent-gold px-10 py-4 rounded-lg font-black text-lg transition-all shadow-xl text-center"
            >
              {homePage.cta.secondary}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
