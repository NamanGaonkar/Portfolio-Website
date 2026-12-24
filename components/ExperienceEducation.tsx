'use client';

import { EXPERIENCES, EDUCATION } from '@/constants';

export default function ExperienceEducation() {
  return (
    <section id="experience" className="py-20 sm:py-28 px-4 sm:px-6 border-b border-border">
      <div className="site-container space-y-20">
        {/* Experience Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg">
                Experience
              </h2>
              <p className="text-sm text-fg-muted mt-2 max-w-xs leading-relaxed">
                Production engineering, full-stack architecture, and applied AI internships.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-border border-t border-b border-border">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="py-6 sm:py-7 first:pt-6 last:pb-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-medium text-fg">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-fg-muted">{exp.company}</p>
                  </div>
                  <div className="font-mono text-xs text-fg-subtle sm:text-right shrink-0">
                    <span>{exp.period}</span>
                    {exp.location && <span className="block">{exp.location}</span>}
                  </div>
                </div>
                <p className="text-sm text-fg-muted leading-relaxed mt-3">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education Row */}
        <div id="education" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg">
              Education
            </h2>
            <p className="text-sm text-fg-muted mt-2 max-w-xs leading-relaxed">
              Academic foundation in Electronics, Computer Engineering, and Systems.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="bento-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-fg-subtle block mb-2">
                    {edu.period}
                  </span>
                  <h3 className="text-base font-medium text-fg mb-1">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-fg-muted leading-relaxed">
                    {edu.degree}
                  </p>
                </div>
                {edu.grade && (
                  <p className="font-mono text-xs text-fg-subtle mt-4 pt-3 border-t border-border">
                    Class {edu.grade}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
