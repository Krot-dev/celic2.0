import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, ShieldCheck, Moon, Sun } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import MagneticButton from './MagneticButton';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Dienstleistungen', path: '/services' },
    { label: 'Über uns', path: '/about' },
    { label: 'Team', path: '/team' },
    { label: 'Kontakt', path: '/kontakt' },
    { label: 'Karriere', path: '/karriere' }
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#131515] border-b border-primary/5">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center gap-3 text-xs sm:text-sm">
          <div className="text-white/80 font-medium min-w-0">
            <span className="hidden md:inline">Ihr zuverlässiger Schlüsseldienst in Wien: </span>
            <a href="tel:+436603022555" className="font-extrabold text-primary whitespace-nowrap">+43 660 3022555</a>
          </div>
          <Link
            to="/kontakt"
            className="shrink-0 whitespace-nowrap bg-primary hover:bg-emerald-600 text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-sm"
          >
            Sicherheitsberatung
          </Link>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-500 ${isScrolled ? 'glass-header py-2 shadow-lg shadow-primary/5' : 'bg-transparent py-3 lg:py-6'
        }`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="text-3xl font-bold transition-transform duration-300 group-hover:scale-105">
                <img src="/logo-no-bg.png" alt="Celic GmbH Logo" className="h-10 sm:h-12 w-auto dark:invert dark:hue-rotate-180" />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center space-x-5">
              {navItems.map((item) => (
                <MagneticButton key={item.path} strength={0.4}>
                  <Link
                    key={item.label}
                    to={item.path}
                    className="text-foreground/70 font-bold hover:text-primary transition-all text-base uppercase tracking-wide whitespace-nowrap relative group"
                    style={{ fontFamily: "'Bank Gothic', sans-serif" }}
                  >
                    {item.label}
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </Link>
                </MagneticButton>
              ))}
              <MagneticButton strength={0.2}>
                <Link
                  to="/kontakt"
                  className="ml-2 whitespace-nowrap bg-primary text-white premium-button hover:bg-emerald-900"
                >
                  Jetzt Anfragen
                </Link>
              </MagneticButton>
            </nav>

            {/* Mobile Menu Button & Theme Toggle */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <ThemeToggle />
              <button
                className="xl:hidden p-2 -mr-2 text-gray-700 dark:text-gray-300"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <nav className="xl:hidden mt-3 pb-4 bg-background/95 dark:bg-black/95 backdrop-blur-xl px-4 rounded-3xl border border-border shadow-2xl max-h-[calc(100svh-8rem)] overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-300">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-3 sm:py-4 text-lg sm:text-xl font-bold text-foreground/80 hover:text-primary transition-colors uppercase tracking-wider border-b border-border/50"
                  style={{ fontFamily: "'Bank Gothic', sans-serif" }}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/kontakt"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 block w-full text-center bg-primary text-white premium-button py-3"
              >
                Jetzt Anfragen
              </Link>
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;