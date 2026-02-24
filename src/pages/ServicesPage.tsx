import React from 'react';
import { Link } from 'react-router-dom';
import { servicesPage } from '../data/mockData';

export const ServicesPage: React.FC = () => {
  return (
    <div className="bg-background-light min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
              {servicesPage.hero.badge}
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
              {servicesPage.hero.title}
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
              {servicesPage.hero.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="#services-grid"
                className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:translate-y-[-2px] transition-all shadow-lg"
              >
                {servicesPage.hero.ctaPrimary}
              </Link>
              <Link
                to="/contact"
                className="bg-slate-100 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-200 transition-all"
              >
                {servicesPage.hero.ctaSecondary}
              </Link>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-accent-yellow/20 rounded-3xl blur-2xl opacity-50 transition group-hover:opacity-75"></div>
            <img
              src={servicesPage.hero.image.src}
              alt={servicesPage.hero.image.alt}
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services-grid" className="py-24 bg-primary-deep/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{servicesPage.servicesGrid.title}</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">{servicesPage.servicesGrid.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesPage.servicesGrid.services.map((service) => (
              <div
                key={service.title}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col hover:shadow-xl transition-all group"
              >
                <div className={`w-14 h-14 ${service.color === 'accent' ? 'bg-primary-deep' : 'bg-primary/10'} rounded-xl flex items-center justify-center ${service.color === 'accent' ? 'text-accent-gold' : 'text-primary'} mb-6 group-hover:scale-110 transition-transform`}>
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6 flex-grow">{service.description}</p>
                <ul className="space-y-3 mb-8 text-sm font-medium text-slate-700">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary flex-shrink-0">
                        <span className="material-symbols-outlined text-xs">check</span>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 px-4 rounded-lg bg-slate-50 text-primary font-bold hover:bg-primary hover:text-white transition-all">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NDIS Process Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">{servicesPage.process.title}</h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                {servicesPage.process.description}
              </p>
              <div className="space-y-8">
                {servicesPage.process.steps.map((step) => (
                  <div key={step.number} className="flex gap-5">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                      {step.number}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                      <p className="text-slate-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-primary/5 p-10 rounded-3xl border border-primary/10">
                <h4 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-3xl">help_center</span>
                  {servicesPage.categories.title}
                </h4>
                <p className="text-slate-700 mb-8">
                  {servicesPage.categories.subtitle}
                </p>
                <div className="space-y-4">
                  {servicesPage.categories.items.map((category) => (
                    <div key={category.title} className="p-4 bg-white rounded-xl shadow-sm border border-slate-200">
                      <h5 className="font-bold text-primary mb-1">{category.title}</h5>
                      <p className="text-sm text-slate-500">{category.description}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-slate-200">
                  <p className="text-sm font-medium italic text-slate-500">{servicesPage.categories.footerNote}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">{servicesPage.cta.title}</h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            {servicesPage.cta.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-primary px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all shadow-xl"
            >
              {servicesPage.cta.primary}
            </Link>
            <Link
              to="/contact"
              className="bg-primary/20 border-2 border-white/50 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
            >
              {servicesPage.cta.secondary}
            </Link>
          </div>
          <div className="mt-12 flex items-center justify-center gap-8 text-white/60">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined">call</span>
              <span className="font-bold">{servicesPage.cta.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined">mail</span>
              <span className="font-bold">{servicesPage.cta.email}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
