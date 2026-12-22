import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig, navigation } from '../data/mockData';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-deep px-0 pb-8 pt-14 text-slate-300 sm:pt-16">
      <div className="container-page">
        <div className="mb-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-lg bg-white/10">
                <svg
                  className="h-5 w-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 48 48"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M39.5563 34.1455V13.8546C39.5563 15.708 36.8773 17.3437 32.7927 18.3189C30.2914 18.916 27.263 19.2655 24 19.2655C20.737 19.2655 17.7086 18.916 15.2073 18.3189C11.1227 17.3437 8.44365 15.708 8.44365 13.8546V34.1455C8.44365 35.9988 11.1227 37.6346 15.2073 38.6098C17.7086 39.2069 20.737 39.5564 24 39.5564C27.1288 39.5564 30.2914 39.2069 32.7927 38.6098C36.8773 37.6346 39.5563 35.9988 39.5563 34.1455Z" />
                </svg>
              </span>
              <h2 className="text-lg font-semibold tracking-tight text-white">{siteConfig.name}</h2>
            </div>
            <p className="text-[15px] leading-relaxed text-slate-400">
              {siteConfig.description}
            </p>
            <div className="flex gap-3">
              <Link
                to="/"
                className="grid size-11 place-items-center rounded-md bg-white/10 transition-colors hover:bg-white/20"
                aria-label={`${siteConfig.name} home`}
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">home</span>
              </Link>
              <a
                href={siteConfig.contact.emailHref}
                className="grid size-11 place-items-center rounded-md bg-white/10 transition-colors hover:bg-white/20"
                aria-label={`Email ${siteConfig.name}`}
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">mail</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-200">Quick Links</h3>
            <ul className="text-[15px] text-slate-400">
              {navigation.footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="inline-flex min-h-11 items-center transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-200">Legal &amp; Info</h3>
            <ul className="space-y-1 text-[15px] text-slate-400">
              {navigation.footer.legal.map((item) => (
                <li key={item} className="flex min-h-9 items-center">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-200">Contact Info</h3>
            <address className="flex flex-col gap-3 text-[15px] not-italic text-slate-400">
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-base text-accent-gold" aria-hidden="true">location_on</span>
                <span>
                  {siteConfig.contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-base text-accent-gold" aria-hidden="true">call</span>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex min-h-11 items-center transition-colors hover:text-white"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-base text-accent-gold" aria-hidden="true">mail</span>
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex min-h-11 items-center break-all transition-colors hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-center text-sm text-slate-400 sm:text-left">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <img
            alt="Registered NDIS Provider"
            className="h-12 w-auto rounded-md bg-white p-1.5"
            src="/images/registered-ndis-provider.jpg"
            width={900}
            height={472}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
