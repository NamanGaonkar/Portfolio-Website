'use client';

import Image from 'next/image';
import { ArrowUpRight, Cpu, BrainCircuit, Layers } from 'lucide-react';
import { PERSONAL_INFO, SKILLS, PROJECTS, EXPERIENCES } from '@/constants';

const SKILL_ICONS = [Layers, BrainCircuit, Cpu];

export default function BentoOverview() {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 border-b border-border">
      <div className="site-container">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg">
              Overview &amp; Capabilities
            </h2>
            <p className="text-sm sm:text-base text-fg-muted mt-1.5 max-w-xl">
              {PERSONAL_INFO.bio}
            </p>
          </div>
          <div className="flex items-center gap-6 font-mono text-xs text-fg-muted shrink-0">
            <div>
              <span className="text-fg font-semibold text-base block">{PROJECTS.length}</span>
              <span>Shipped builds</span>
            </div>
            <div className="w-px h-7 bg-border" />
            <div>
              <span className="text-fg font-semibold text-base block">{EXPERIENCES.length}</span>
              <span>Internships</span>
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Engineering Focus */}
            <div className="md:col-span-7 bento-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="inline-block font-mono text-xs text-signal mb-3">
                Focus
              </span>
              <h3 className="text-lg sm:text-xl font-medium tracking-tight text-fg mb-3">
                Bridging low-level hardware with modern web and AI interfaces.
              </h3>
              <p className="text-sm text-fg-muted leading-relaxed">
                From ESP32 sensor nodes and NPU-accelerated edge vision to Go terminal tools,
                PySide6 telemetry suites, and production Next.js/PostgreSQL platforms—I design
                systems end-to-end with an emphasis on speed, clarity, and reliability.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-border flex flex-wrap gap-2">
              {PERSONAL_INFO.roles.map((role) => (
                <span
                  key={role}
                  className="px-3 py-1 rounded-md bg-surface-subtle border border-border text-xs font-medium text-fg-muted"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* SubZero Studio Card */}
          <a
            href="https://sub-zero-studio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="md:col-span-5 bento-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between group"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-11 h-11 rounded-xl border border-border bg-surface-subtle flex items-center justify-center overflow-hidden">
                <Image
                  src="/subzero-logo.png"
                  alt="SubZero Studio"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-fg-muted group-hover:text-fg transition-colors">
                <span>Visit studio</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-medium tracking-tight text-fg mb-1.5">
                SubZero Studio
              </h3>
              <p className="text-sm text-fg-muted leading-relaxed">
                My creative engineering lab for experimental web products, developer tools, and
                interactive digital experiences.
              </p>
            </div>
          </a>

          {/* 3 Skill Pillars */}
          {SKILLS.map((skillGroup, idx) => {
            const Icon = SKILL_ICONS[idx % SKILL_ICONS.length];
            return (
              <div
                key={skillGroup.category}
                className="md:col-span-4 bento-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-surface-subtle border border-border flex items-center justify-center text-signal">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-medium text-fg">{skillGroup.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {skillGroup.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-surface-subtle border border-border text-xs text-fg-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
