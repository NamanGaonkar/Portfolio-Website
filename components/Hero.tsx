'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDownRight, Mail, Camera, CameraOff } from 'lucide-react';
import { PERSONAL_INFO } from '@/constants';
import { WebcamPixelGrid } from '@/components/ui/webcam-pixel-grid';
import { useTheme } from '@/components/ThemeProvider';

export default function Hero() {
  const { theme } = useTheme();
  const [isDesktop, setIsDesktop] = useState(false);
  // Default to Photo BG so battery-powered devices have zero camera/canvas overhead on load
  const [camEnabled, setCamEnabled] = useState(false);
  const [camReady, setCamReady] = useState(false);

  // Ensure WebcamPixelGrid can ONLY mount on desktop (>= 1024px) — never on phones
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => {
      const desktop = mq.matches;
      setIsDesktop(desktop);
      if (!desktop) {
        setCamEnabled(false);
        setCamReady(false);
      }
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const handleWebcamReady = useCallback(() => {
    setCamReady(true);
  }, []);

  const handleWebcamError = useCallback(() => {
    setCamReady(false);
    setCamEnabled(false);
  }, []);

  // Automatically turn off camera if the user switches tabs to save battery
  useEffect(() => {
    if (!camEnabled) return;
    const onVisibilityChange = () => {
      if (document.hidden) {
        setCamEnabled(false);
        setCamReady(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [camEnabled]);

  const isCamVisible = isDesktop && camEnabled && camReady;

  const handleToggleBg = () => {
    if (!isDesktop) return;
    if (camEnabled) {
      setCamEnabled(false);
      setCamReady(false);
    } else {
      setCamEnabled(true);
    }
  };

  return (
    <section className="relative lg:min-h-screen flex flex-col justify-center overflow-hidden border-b border-border bg-bg">
      {/* Desktop Portrait + Optional On-Demand Live Webcam Pixel Grid */}
      <div className="hidden lg:block absolute inset-0 z-0 overflow-hidden">
        <div
          className={`relative w-full h-full lg:scale-[1.22] lg:translate-x-[8%] xl:translate-x-[9%] origin-center transition-opacity duration-500 ease-out ${
            isCamVisible ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <Image
            src="/naman-hero.jpg"
            alt="Naman Gaonkar portrait"
            fill
            priority
            quality={90}
            className="object-cover object-[50%_20%]"
          />
        </div>

        {/* Live Webcam Pixel Grid — strictly desktop-only and mounted only when toggled on */}
        {isDesktop && camEnabled && (
          <div
            className={`absolute inset-0 transition-opacity duration-500 ease-out pointer-events-none ${
              camReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <WebcamPixelGrid
              gridCols={32}
              gridRows={22}
              maxElevation={18}
              motionSensitivity={0.25}
              elevationSmoothing={0.2}
              colorMode="webcam"
              backgroundColor={theme === 'dark' ? '#09090b' : '#fafafa'}
              mirror={true}
              gapRatio={0.08}
              invertColors={false}
              darken={theme === 'dark' ? 0.55 : 0.15}
              borderColor={theme === 'dark' ? '#ffffff' : '#09090b'}
              borderOpacity={0}
              className="w-full h-full"
              onWebcamReady={handleWebcamReady}
              onWebcamError={handleWebcamError}
            />
          </div>
        )}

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

      {/* Mobile Full-Bleed Top Editorial Banner (Option A) */}
      <div className="lg:hidden relative w-full h-[46vh] min-h-[300px] max-h-[420px] overflow-hidden bg-surface-subtle">
        <Image
          src="/naman-hero.jpg"
          alt="Naman Gaonkar portrait"
          fill
          priority
          quality={90}
          className="object-cover object-[50%_20%]"
        />
        {/* Seamless bottom feather into page background (Light & Dark) */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 dark:opacity-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(0deg, rgb(250 250 250) 0%, rgb(250 250 250 / 0.72) 45%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 opacity-0 dark:opacity-100 pointer-events-none"
          style={{
            background:
              'linear-gradient(0deg, rgb(9 9 11) 0%, rgb(9 9 11 / 0.75) 45%, transparent 100%)',
          }}
        />
      </div>

      {/* Foreground Content */}
      <div className="site-container w-full relative z-10 px-4 sm:px-6 -mt-6 pb-12 lg:mt-0 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg"
        >
          {/* Status indicator */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface/95 text-xs font-medium text-fg-muted mb-5">
            <span className="w-2 h-2 rounded-full bg-signal" />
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

          {/* Disciplines */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-fg-subtle mb-7">
            <span className="px-2.5 py-1 rounded-md bg-surface/90 border border-border whitespace-nowrap">
              Full-Stack &amp; Android
            </span>
            <span className="px-2.5 py-1 rounded-md bg-surface/90 border border-border whitespace-nowrap">
              AI/ML Systems
            </span>
            <span className="px-2.5 py-1 rounded-md bg-surface/90 border border-border whitespace-nowrap">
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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-surface/95 text-fg text-sm font-medium hover:border-signal/50 hover:bg-surface-subtle transition-colors"
            >
              <Mail className="w-4 h-4 text-signal" />
              <span>Get in touch</span>
            </a>
            {isDesktop && (
              <button
                type="button"
                onClick={handleToggleBg}
                aria-label={camEnabled ? 'Switch to portrait background' : 'Enable live webcam pixel grid'}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-border bg-surface/95 text-xs font-medium text-fg-muted hover:text-fg hover:border-signal/50 transition-colors"
              >
                {camEnabled ? (
                  <>
                    <Camera className="w-3.5 h-3.5 text-signal" />
                    <span>{camReady ? 'Cam BG On' : 'Starting Cam...'}</span>
                  </>
                ) : (
                  <>
                    <CameraOff className="w-3.5 h-3.5" />
                    <span>Cam BG</span>
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
