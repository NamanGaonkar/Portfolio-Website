'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '@/constants';
import { useTheme } from './ThemeProvider';

const navItems = [
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const sections = ['home', ...navItems.map((item) => item.href.slice(1))];
      let current = 'home';
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            current = sections[i];
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const wasMobileOpen = isMobileMenuOpen;
    setIsMobileMenuOpen(false);

    const performScroll = () => {
      const el = document.getElementById(href.slice(1));
      if (!el) return;
      const offset = 72;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };

    if (wasMobileOpen) {
      setTimeout(performScroll, 60);
    } else {
      performScroll();
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 pointer-events-none">
      {/* Desktop Centered Floating Pill */}
      <div className="hidden md:flex justify-center">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto inline-flex items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-md transition-all duration-200 ${
            isScrolled
              ? 'bg-bg/90 border-border shadow-md'
              : 'bg-bg/75 border-border/80 shadow-sm'
          }`}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => scrollToSection(item.href)}
                className={`px-3.5 py-1.5 text-sm rounded-full transition-colors ${
                  isActive
                    ? 'text-fg font-medium bg-surface-subtle'
                    : 'text-fg/75 hover:text-fg hover:bg-surface-subtle/60'
                }`}
              >
                {item.name}
              </button>
            );
          })}

          <span className="w-px h-4 bg-border mx-1" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-fg/80 hover:text-signal hover:bg-surface-subtle transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={SOCIAL_LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 text-sm font-medium rounded-full border border-border bg-surface text-fg hover:border-signal/60 hover:bg-surface-subtle transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-signal" />
          </a>
        </nav>
      </div>

      {/* Mobile Compact Floating Pill (Top Right) */}
      <div className="md:hidden flex justify-end">
        <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-border bg-bg/85 backdrop-blur-md p-1 shadow-sm">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full text-fg hover:text-signal hover:bg-surface-subtle transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="w-9 h-9 inline-flex items-center justify-center rounded-full text-fg hover:bg-surface-subtle transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden pointer-events-auto mt-2 ml-auto max-w-xs rounded-2xl border border-border bg-bg/95 backdrop-blur-md shadow-xl overflow-hidden"
          >
            <div className="p-2 flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="text-left px-3.5 py-2.5 text-sm font-medium text-fg-muted hover:text-fg hover:bg-surface-subtle rounded-xl transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <a
                href={SOCIAL_LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center justify-between px-3.5 py-2.5 text-sm font-medium rounded-xl border border-border bg-surface text-fg"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-4 h-4 text-signal" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
