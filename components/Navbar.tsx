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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b ${
        isScrolled
          ? 'bg-bg/90 backdrop-blur-md border-border shadow-sm'
          : 'bg-bg/70 backdrop-blur-md border-border/50'
      }`}
    >
      <div className="site-container px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#home');
          }}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-fg hover:opacity-80 transition-opacity"
        >
          <span className="w-2 h-2 rounded-full bg-signal" />
          <span>Naman Gaonkar</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={`px-3.5 py-1.5 text-sm rounded-lg transition-colors ${
                  isActive
                    ? 'text-fg font-medium bg-surface-subtle'
                    : 'text-fg/75 hover:text-fg hover:bg-surface-subtle/60'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Actions: Theme toggle + Resume */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-border bg-surface/90 backdrop-blur-md text-fg hover:border-signal/60 hover:text-signal transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={SOCIAL_LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-medium rounded-lg border border-border bg-surface/90 backdrop-blur-md text-fg hover:border-signal/60 hover:bg-surface-subtle transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-signal" />
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="md:hidden w-9 h-9 inline-flex items-center justify-center rounded-lg border border-border bg-surface/90 backdrop-blur-md text-fg"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b border-border bg-bg/95 backdrop-blur-md overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="text-left px-3 py-2.5 text-sm font-medium text-fg-muted hover:text-fg hover:bg-surface-subtle rounded-lg transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <a
                href={SOCIAL_LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg border border-border bg-surface text-fg"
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
