'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDownRight, Mail, Camera, CameraOff } from 'lucide-react';
import { PERSONAL_INFO } from '@/constants';
import { WebcamPixelGrid } from '@/components/ui/webcam-pixel-grid';
import { useTheme } from '@/components/ThemeProvider';

export default function Hero() {
  const { theme } = useTheme();
  const [camMounted, setCamMounted] = useState(true);
  const [showCam, setShowCam] = useState(true);
  const [camReady, setCamReady] = useState(false);

  // Stable callbacks so WebcamPixelGrid never re-initializes on parent re-renders
  const handleWebcamReady = useCallback(() => {
    setCamReady(true);
  }, []);

  const handleWebcamError = useCallback(() => {
    setCamReady(false);
    setCamMounted(false);
    setShowCam(false);
  }, []);

  const isCamVisible = camMounted && showCam && camReady;

  const handleToggleBg = () => {
    if (!camMounted) {
      setCamMounted(true);
      setShowCam(true);
    } else {
      setShowCam((prev) => !prev);
    }
  };

  return (
    <section className="relative lg:min-h-screen flex flex-col justify-center overflow-hidden border-b border-border bg-bg">
      {/* Desktop Portrait Fallback + Live Webcam Pixel Grid */}
      <div className="hidden lg:block absolute inset-0 z-0 overflow-hidden">
        {/* Base portrait photo (crossfades smoothly with webcam grid) */}
        <div
          className={`relative w-full h-full lg:scale-[1.22] lg:translate-x-[8%] xl:translate-x-[9%] origin-center transition-opacity duration-700 ease-in-out ${
            isCamVisible ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <Image
            src="/naman-hero.jpg"
            alt="Naman Gaonkar portrait"
            fill
            priority
            quality={92}
            className="object-cover object-[50%_20%]"
          />
        </div>

        {/* Live Webcam Pixel Grid — kept mounted once active for instant crossfade */}
        {camMounted && (
          <div
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out pointer-events-none ${
              isCamVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <WebcamPixelGrid
              gridCols={60}
              gridRows={40}
              maxElevation={50}
              motionSensitivity={0.25}
              elevationSmoothing={0.2}
              colorMode="webcam"
              backgroundColor={theme === 'dark' ? '#09090b' : '#fafafa'}
              mirror={true}
              gapRatio={0.05}
              invertColors={false}
              darken={theme === 'dark' ? 0.55 : 0.15}
              borderColor={theme === 'dark' ? '#ffffff' : '#09090b'}
              borderOpacity={0.06}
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
            <button
              type="button"
              onClick={handleToggleBg}
              aria-label={isCamVisible ? 'Switch to portrait background' : 'Enable live webcam pixel grid'}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-border bg-surface/90 backdrop-blur-md text-xs font-medium text-fg-muted hover:text-fg hover:border-signal/50 transition-colors"
            >
              {isCamVisible ? (
                <>
                  <Camera className="w-3.5 h-3.5 text-signal" />
                  <span>Cam BG</span>
                </>
              ) : (
                <>
                  <CameraOff className="w-3.5 h-3.5" />
                  <span>Photo BG</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
