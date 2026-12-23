import React, { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  readonly children: React.ReactNode;
}

const pageTitles: Record<string, string> = {
  '/': 'Speed Care Services | Registered NDIS Provider',
  '/about': 'About Us | Speed Care Services',
  '/services': 'Our Services | Speed Care Services',
  '/contact': 'Contact Us | Speed Care Services',
  '/intake-form': 'Intake Form | Speed Care Services'
};

const HASH_SCROLL_OFFSET = 96;

const normalizePath = (pathname: string): string =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const { pathname, hash } = location;
  const currentPath = normalizePath(pathname);

  // Keep the document title in sync with the active route.
  useEffect(() => {
    document.title = pageTitles[currentPath] ?? 'Page Not Found | Speed Care Services';
  }, [currentPath]);

  // Reset scroll on route change and resolve deep-link hashes before paint.
  useLayoutEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - HASH_SCROLL_OFFSET;
          window.scrollTo({ top: Math.max(top, 0), behavior: 'instant' });
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  // Reveal sections as they enter the viewport (skipped for reduced motion).
  useLayoutEffect(() => {
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (elements.length === 0) return;

    const root = document.documentElement;
    root.classList.add('reveal-ready');

    // Show anything already in view immediately to avoid a first-paint flicker.
    const viewportHeight = window.innerHeight;
    const pending: HTMLElement[] = [];
    elements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < viewportHeight && rect.bottom > 0) {
        element.classList.add('is-visible');
      } else {
        pending.push(element);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );

    pending.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove('is-visible'));
      root.classList.remove('reveal-ready');
    };
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col bg-background-light">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-base focus:font-semibold focus:text-primary focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
