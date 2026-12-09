import React from 'react';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import useScrollReveal from '../hooks/use-scroll-reveal';

/**
 * Shared layout for the legal pages (Impressum, Datenschutz).
 * Plain, readable text column in the site's look. The content itself has no
 * scroll-reveal animations; only the shared Footer uses them.
 */
const LegalPage = ({ title, children }) => {
  // The shared Footer fades in via .reveal-up; without this hook it stays invisible.
  useScrollReveal();

  return (
  <div className="min-h-screen bg-background text-foreground">
    <Header />
    <main className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <article className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-10 md:mb-14 tracking-tight">
            {title}
          </h1>
          <div className="space-y-10 text-foreground/80 leading-relaxed">{children}</div>
        </article>
      </div>
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
  );
};

export const LegalSection = ({ title, children }) => (
  <section className="space-y-3">
    <h2
      className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {title}
    </h2>
    {children}
  </section>
);

/**
 * Marks data that still has to be filled in by the company.
 * Deliberately conspicuous so no placeholder goes live unnoticed.
 * Search the code for "<Placeholder" to find all of them.
 */
export const Placeholder = ({ children }) => (
  <mark className="bg-secondary/30 text-foreground px-1.5 py-0.5 rounded font-semibold">
    [{children}]
  </mark>
);

export default LegalPage;
