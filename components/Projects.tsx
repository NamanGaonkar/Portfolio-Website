'use client';

import { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, ExternalLink, Download, X, ChevronDown, ChevronUp } from 'lucide-react';
import { PROJECTS, type Project } from '@/constants';
import ProjectImage from './ProjectImage';

type Category = 'all' | 'systems' | 'fullstack' | 'cli';

const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'systems', label: 'AI & Hardware' },
  { id: 'fullstack', label: 'Full-Stack & SaaS' },
  { id: 'cli', label: 'CLI & Desktop' },
];

const PROJECT_CATEGORY_MAP: Record<string, Category[]> = {
  thirdeye: ['systems'],
  whis: ['systems', 'cli'],
  conclave: ['systems', 'cli'],
  'visionx-ide': ['systems', 'cli'],
  cerebro: ['cli'],
  'whis-stream': ['cli'],
  'whis-beats': ['cli'],
  arcadex: ['cli'],
  terrapulse: ['systems', 'fullstack'],
  'cypher-wav': ['cli'],
  'stratos-f1': ['cli'],
  'civiclens-ai': ['systems', 'fullstack'],
  trackify: ['fullstack'],
  'nrg-industries': ['fullstack'],
  baristahub: ['fullstack'],
  'utsavdesk-ai': ['fullstack', 'systems'],
  genosha: ['fullstack'],
  unipass: ['fullstack'],
  clipstack: ['fullstack'],
  'mindcare-ai': ['systems', 'fullstack'],
  vitemate: ['systems', 'fullstack'],
  'chatbot-jarvis': ['systems'],
  'smoke-detector': ['systems'],
  'expense-tracker': ['fullstack'],
  'vortex-holomap': ['systems', 'cli'],
};

interface StatusMeta {
  label: string;
  dot: string;
}

const STATUS_MAP: Record<string, StatusMeta> = {
  thirdeye: { label: 'In Progress', dot: 'bg-amber-500' },
  arcadex: { label: 'In Development', dot: 'bg-amber-500' },
  trackify: { label: 'In Progress', dot: 'bg-amber-500' },
  clipstack: { label: 'In Progress', dot: 'bg-amber-500' },
  'nrg-industries': { label: 'Internship', dot: 'bg-blue-500' },
  baristahub: { label: 'Internship', dot: 'bg-blue-500' },
  'utsavdesk-ai': { label: 'Internship', dot: 'bg-blue-500' },
  'stratos-f1': { label: 'Beta v1.0', dot: 'bg-violet-500' },
  'cypher-wav': { label: 'Beta v1.0', dot: 'bg-violet-500' },
  'vortex-holomap': { label: 'v1.0.0', dot: 'bg-emerald-500' },
  'smoke-detector': { label: 'Hardware', dot: 'bg-sky-500' },
  'chatbot-jarvis': { label: 'Legacy', dot: 'bg-zinc-400' },
  'expense-tracker': { label: 'Legacy', dot: 'bg-zinc-400' },
  'mindcare-ai': { label: 'Archived', dot: 'bg-zinc-400' },
  vitemate: { label: 'Archived', dot: 'bg-zinc-400' },
};

const FEATURED_DEFAULT_COUNT = 8;

function SubzeroBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-signal/35 bg-signal/10 text-[10px] font-mono font-semibold tracking-wider uppercase text-signal shrink-0">
      <span className="w-1.5 h-1.5 rounded-full bg-signal" />
      <span>SUBZERO STUDIO</span>
    </span>
  );
}

function StatusPill({ id }: { id: string }) {
  const status = STATUS_MAP[id];
  if (!status) return null;
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-border bg-surface-subtle text-[11px] font-medium text-fg-muted shrink-0">
      <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
      <span>{status.label}</span>
    </span>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const isDownload = project.id === 'cypher-wav';
  if (!project.githubUrl && !project.liveUrl) return null;

  return (
    <div
      className="flex items-center gap-2"
      onClick={(e) => e.stopPropagation()}
    >
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} GitHub repository`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-surface-subtle text-xs font-medium text-fg-muted hover:text-fg hover:border-border-strong transition-colors"
        >
          <Github className="w-3.5 h-3.5" />
          <span>Code</span>
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live link`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-signal text-white text-xs font-medium hover:opacity-90 transition-opacity"
        >
          {isDownload ? (
            <>
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </>
          ) : (
            <>
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live</span>
            </>
          )}
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  useEffect(() => {
    setActiveGalleryIndex(0);
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) =>
      PROJECT_CATEGORY_MAP[p.id]?.includes(activeCategory)
    );
  }, [activeCategory]);

  const visibleProjects = useMemo(() => {
    if (activeCategory !== 'all' || showAll) return filteredProjects;
    return filteredProjects.slice(0, FEATURED_DEFAULT_COUNT);
  }, [activeCategory, showAll, filteredProjects]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6 border-b border-border">
      <div className="site-container">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-fg">
              Selected Work
            </h2>
            <p className="text-sm sm:text-base text-fg-muted mt-1.5 max-w-xl">
              Production web platforms, AI telemetry dashboards, Go terminal tools, and
              hardware-software builds.
            </p>
          </div>

          {/* Filter Pills — balanced 2x2 grid on mobile, single row on sm+ */}
          <div
            className="grid grid-cols-2 sm:inline-flex items-center gap-1.5 p-1 rounded-xl border border-border bg-surface w-full sm:w-fit"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((cat) => {
              const count =
                cat.id === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) =>
                      PROJECT_CATEGORY_MAP[p.id]?.includes(cat.id)
                    ).length;
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-2 sm:py-1.5 rounded-lg text-xs font-medium transition-colors inline-flex items-center justify-between sm:justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/60 ${
                    isActive
                      ? 'bg-signal text-white'
                      : 'text-fg-muted hover:text-fg hover:bg-surface-subtle'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'opacity-80' : 'text-fg-subtle'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleProjects.map((project, index) => {
            const isHeroCard = activeCategory === 'all' && index === 0;
            const visibleTechs = project.technologies.slice(0, isHeroCard ? 5 : 3);
            const remainingTechs = project.technologies.length - visibleTechs.length;

            if (isHeroCard) {
              return (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className="md:col-span-2 lg:col-span-2 bento-card rounded-2xl overflow-hidden cursor-pointer group grid grid-cols-1 md:grid-cols-12"
                >
                  <div className="md:col-span-6 p-3.5 sm:p-5 bg-surface-subtle border-b md:border-b-0 md:border-r border-border flex items-center">
                    <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-border bg-bg shadow-sm">
                      <ProjectImage
                        src={project.image}
                        alt={project.title}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="saturate-[0.82] contrast-[0.98] group-hover:saturate-100 group-hover:contrast-100 group-hover:scale-[1.02] transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[11px] text-fg-subtle">
                          Featured Build
                        </span>
                        <div className="flex items-center gap-1.5">
                          {project.studioExclusive && <SubzeroBadge />}
                          <StatusPill id={project.id} />
                        </div>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-fg mb-2.5 group-hover:underline decoration-border-strong underline-offset-4">
                        {project.title}
                      </h3>
                      <p className="text-sm text-fg-muted leading-relaxed line-clamp-4">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-border flex flex-col gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {visibleTechs.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-surface-subtle border border-border font-mono text-[11px] text-fg-muted"
                          >
                            {tech}
                          </span>
                        ))}
                        {remainingTechs > 0 && (
                          <span className="px-2 py-0.5 rounded-md font-mono text-[11px] text-fg-subtle">
                            +{remainingTechs}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <ProjectLinks project={project} />
                        <span className="text-xs font-medium text-fg-subtle group-hover:text-fg transition-colors">
                          Details
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="bento-card rounded-2xl overflow-hidden cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 pb-0 bg-surface-subtle border-b border-border">
                    <div className="relative aspect-[16/10] rounded-t-xl overflow-hidden border border-b-0 border-border bg-bg">
                      <ProjectImage
                        src={project.image}
                        alt={project.title}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="saturate-[0.82] contrast-[0.98] group-hover:saturate-100 group-hover:contrast-100 group-hover:scale-[1.02] transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div className="p-5">
                    {project.studioExclusive && (
                      <div className="mb-2">
                        <SubzeroBadge />
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-base font-semibold tracking-tight text-fg group-hover:underline decoration-border-strong underline-offset-4 line-clamp-1">
                        {project.title}
                      </h3>
                      <StatusPill id={project.id} />
                    </div>
                    <p className="text-sm text-fg-muted leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 flex flex-col gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {visibleTechs.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-surface-subtle border border-border font-mono text-[11px] text-fg-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {remainingTechs > 0 && (
                      <span className="px-1.5 py-0.5 font-mono text-[11px] text-fg-subtle">
                        +{remainingTechs}
                      </span>
                    )}
                  </div>
                  <div className="pt-3 border-t border-border flex items-center justify-between">
                    <ProjectLinks project={project} />
                    <span className="text-xs font-medium text-fg-subtle group-hover:text-fg transition-colors ml-auto">
                      Details
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Expand / Collapse All Projects */}
        {activeCategory === 'all' && filteredProjects.length > FEATURED_DEFAULT_COUNT && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-surface text-sm font-medium text-fg hover:border-border-strong hover:bg-surface-subtle transition-colors"
            >
              {showAll ? (
                <>
                  <span>Show featured only</span>
                  <ChevronUp className="w-4 h-4 text-fg-muted" />
                </>
              ) : (
                <>
                  <span>
                    Show all {filteredProjects.length} projects
                  </span>
                  <ChevronDown className="w-4 h-4 text-fg-muted" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface border border-border rounded-2xl shadow-2xl"
            >
              <div className="relative aspect-[16/9] bg-surface-subtle border-b border-border overflow-hidden">
                <ProjectImage
                  src={
                    selectedProject.gallery?.[activeGalleryIndex]?.src ??
                    selectedProject.image
                  }
                  alt={selectedProject.title}
                  sizes="(max-width: 768px) 100vw, 672px"
                  className={
                    selectedProject.gallery?.[activeGalleryIndex]?.label === 'Mobile'
                      ? 'object-contain bg-black/90'
                      : ''
                  }
                />
                {selectedProject.gallery && selectedProject.gallery.length > 1 && (
                  <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 p-1 rounded-lg bg-bg/90 border border-border shadow-sm">
                    {selectedProject.gallery.map((item, idx) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setActiveGalleryIndex(idx)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                          activeGalleryIndex === idx
                            ? 'bg-signal text-white'
                            : 'text-fg-muted hover:text-fg'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-surface border border-border shadow-md flex items-center justify-center text-fg hover:border-signal/60 hover:text-signal transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3
                    id="modal-project-title"
                    className="text-xl sm:text-2xl font-semibold tracking-tight text-fg"
                  >
                    {selectedProject.title}
                  </h3>
                  <div className="flex items-center gap-1.5">
                    {selectedProject.studioExclusive && <SubzeroBadge />}
                    <StatusPill id={selectedProject.id} />
                  </div>
                </div>

                <p className="text-sm sm:text-base text-fg-muted leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                <div className="mb-6">
                  <p className="font-mono text-xs text-fg-subtle mb-2.5">Stack</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-surface-subtle border border-border font-mono text-xs text-fg-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between gap-4">
                  <ProjectLinks project={selectedProject} />
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="text-xs font-medium text-fg-muted hover:text-fg transition-colors ml-auto"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
