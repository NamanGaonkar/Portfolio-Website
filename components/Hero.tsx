'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDownRight, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '@/constants';

export default function Hero() {
  return (
    <section className="relative lg:min-h-screen flex flex-col justify-center overflow-hidden border-b border-border bg-bg">
      {/* Desktop Full-bleed Portrait Background — hidden on mobile so text never covers face */}
      <div className="hidden lg:block absolute inset-0 z-0 overflow-hidden">
        <div className="relative w-full h-full lg:scale-[1.22] lg:translate-x-[8%] xl:translate-x-[9%] origin-center">
          <Image
            src="/naman-hero.jpg"
            alt="Naman Gaonkar portrait"
            fill
            priority
            quality={92}
            className="object-cover object-[50%_20%]"
          />
        </div>

        {/* Light Mode Smooth Feather */}
        <div
          className="absolute inset-0 dark:opacity-0 transition-opacity duration-300 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgb(250 250 250 / 0.94) 0%, rgb(250 250 250 / 0.74) 26%, rgb(250 250 250 / 0.25) 45%, rgb(250 250 250 / 0) 64%)',
          }}
        />
        <div
          className="absolute inset-0 dark:opacity-0 transition-opacity duration-300 pointer-events-none"
          style={{
            background:
              'linear-gradient(0deg, rgb(250 250 250) 0%, rgb(250 250 250 / 0.55) 18%, rgb(250 250 250 / 0) 42%)',
          }}
        />

        {/* Dark Mode Smooth Feather */}
        <div
          className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgb(9 9 11 / 0.94) 0%, rgb(9 9 11 / 0.74) 26%, rgb(9 9 11 / 0.25) 45%, rgb(9 9 11 / 0) 64%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background:
              'linear-gradient(0deg, rgb(9 9 11) 0%, rgb(9 9 11 / 0.6) 18%, rgb(9 9 11 / 0) 42%)',
          }}
        />
      </div>

      {/* Foreground Content */}
      <div className="site-container w-full relative z-10 px-4 sm:px-6 pt-20 pb-12 lg:py-32">
        {/* Mobile Clean Framed Portrait */}
        <div className="lg:hidden relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden border border-border bg-surface-subtle mb-7">
          <Image
            src="/naman-hero.jpg"
            alt="Naman Gaonkar portrait"
            fill
            priority
            quality={90}
            className="object-cover object-[50%_22%]"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-16 dark:opacity-0 pointer-events-none"
            style={{
              background: 'linear-gradient(0deg, rgb(250 250 250 / 0.5) 0%, transparent 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-16 opacity-0 dark:opacity-100 pointer-events-none"
            style={{
              background: 'linear-gradient(0deg, rgb(9 9 11 / 0.6) 0%, transparent 100%)',
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg"
        >
          {/* Status indicator */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface/90 backdrop-blur-md text-xs font-medium text-fg-muted mb-5">
            <span className="w-2 h-2 rounded-full bg-signal animate-pulse" />
            <span>Open to engineering roles &amp; collaborations · Goa, India</span>
          </div>

          {/* Main Display Name */}
          <h1 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.03] text-fg mb-4">
            Naman Gaonkar
          </h1>

          {/* Core Headline */}
          <p className="text-base sm:text-xl text-fg-muted font-normal leading-relaxed mb-3.5">
            {PERSONAL_INFO.headline}
          </p>

          {/* Disciplines — never split a role mid-phrase */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-fg-subtle mb-7">
            <span className="px-2.5 py-1 rounded-md bg-surface/80 border border-border whitespace-nowrap">
              Full-Stack &amp; Android
            </span>
            <span className="px-2.5 py-1 rounded-md bg-surface/80 border border-border whitespace-nowrap">
              AI/ML Systems
            </span>
            <span className="px-2.5 py-1 rounded-md bg-surface/80 border border-border whitespace-nowrap">
              Embedded Hardware
            </span>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-signal text-white text-sm font-medium hover:opacity-90 transition-opacity shadow-sm"
            >
              <span>View selected work</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-surface/90 backdrop-blur-md text-fg text-sm font-medium hover:border-signal/50 hover:bg-surface-subtle transition-colors"
            >
              <Mail className="w-4 h-4 text-signal" />
              <span>Get in touch</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
