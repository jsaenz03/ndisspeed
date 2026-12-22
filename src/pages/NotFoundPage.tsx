import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">Error 404</p>
          <h1 className="mb-5 text-fluid-hero font-bold text-slate-900">Page not found</h1>
          <p className="mx-auto mb-8 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg">
            The page you are looking for doesn&apos;t exist or may have moved. Let us help you find your way back.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/" className="btn btn-primary w-full sm:w-auto">
              Back to Home
            </Link>
            <Link to="/contact" className="btn btn-outline w-full sm:w-auto">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;
