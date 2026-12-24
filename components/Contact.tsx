'use client';

import { useState } from 'react';
import { Copy, Check, Github, Linkedin, ArrowUpRight, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '@/constants';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SOCIAL_LINKS.email}`;
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="site-container">
        <div className="bento-card rounded-2xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-fg mb-3">
              Let&apos;s build something together.
            </h2>
            <p className="text-sm sm:text-base text-fg-muted max-w-lg leading-relaxed">
              Open to full-stack, AI/ML, and embedded systems engineering roles, freelance
              collaborations, and interesting technical problems.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-signal text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <Mail className="w-4 h-4" />
                <span>{SOCIAL_LINKS.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="px-3.5 py-3 rounded-xl border border-border bg-surface-subtle text-fg-muted hover:text-fg hover:border-border-strong transition-colors inline-flex items-center gap-1.5 text-xs font-medium"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-border bg-surface-subtle text-xs font-medium text-fg-muted hover:text-fg hover:border-border-strong transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-border bg-surface-subtle text-xs font-medium text-fg-muted hover:text-fg hover:border-border-strong transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={SOCIAL_LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-border bg-surface-subtle text-xs font-medium text-fg-muted hover:text-fg hover:border-border-strong transition-colors"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
