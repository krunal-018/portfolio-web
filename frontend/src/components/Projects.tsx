"use client"
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ExternalLink, ChevronRight, X, Calendar, Building2, Globe, PlayCircle, Maximize2 } from 'lucide-react';
import { GithubIcon } from './icons';
import type { Project, ProjectLink } from '@/lib/data';

const EASE = [0.22, 1, 0.36, 1] as const;
const LINK_ICON = { source: GithubIcon, live: PlayCircle, site: Globe };

/** Host name of the project's first live/site link, shown in the fake address bar. */
function displayHost(project: Project) {
  const link = project.links.find((l) => l.kind !== 'source') ?? project.links[0];
  if (!link) return '';
  try { return new URL(link.href).host; } catch { return ''; }
}

/** Address-bar strip that makes a screenshot read as a browser window. */
function BrowserBar({ host }: { host: string }) {
  return (
    <div className="flex items-center gap-3 px-4 h-8 bg-surface border-b border-border" aria-hidden="true">
      <div className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      <div className="flex-1 min-w-0 truncate rounded-md bg-background/70 border border-border px-3 py-0.5 text-[11px] font-mono text-subtle">
        {host}
      </div>
    </div>
  );
}

/**
 * Card thumbnail: wipes in on scroll, drifts slightly with the page (parallax),
 * and zooms with a "View details" pill on hover.
 */
function Thumbnail({ project, onOpen, priority }: { project: Project; onOpen: () => void; priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const reduce = useReducedMotion();
  const drift = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  if (!project.image) return null;

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { clipPath: 'inset(0 0 100% 0 round 10px)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0 round 10px)' }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.9, ease: EASE }}
      onClick={onOpen}
      aria-hidden="true"
      className="relative -mx-3 -mt-3 mb-7 cursor-pointer overflow-hidden rounded-[10px] border border-border bg-surface"
    >
      <BrowserBar host={displayHost(project)} />
      <div className="relative aspect-[16/10] overflow-hidden">
        <motion.div style={{ y: reduce ? 0 : drift }} className="absolute -inset-y-[7%] inset-x-0">
          <Image
            src={project.image.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 460px, (min-width: 640px) 90vw, 100vw"
            priority={priority}
            className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-3 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-zinc-900 shadow-lg">
          <Maximize2 size={12} /> View details
        </span>
      </div>
    </motion.div>
  );
}

function ProjectLinks({ links, size = 'sm' }: { links: ProjectLink[]; size?: 'sm' | 'lg' }) {
  if (!links.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => {
        const Icon = LINK_ICON[link.kind];
        const primary = link.kind !== 'source';
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-md border px-3 ${size === 'lg' ? 'py-2.5 text-sm' : 'py-2 text-xs'} font-bold transition-colors ${primary ? 'border-accent-blue bg-accent-blue text-white hover:opacity-90' : 'border-border text-foreground hover:border-accent-blue hover:text-accent-blue'}`}
          >
            <Icon size={14} />
            {link.label}
            <ExternalLink size={12} aria-hidden="true" className="opacity-70" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        );
      })}
    </div>
  );
}

function setSpotlight(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--x', `${e.clientX - r.left}px`);
  el.style.setProperty('--y', `${e.clientY - r.top}px`);
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab' || !panelRef.current) return;
      // Keep keyboard focus inside the dialog.
      const focusable = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6" role="dialog" aria-modal="true" aria-labelledby="project-title">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-background/80 backdrop-blur-md"
      />
      <motion.div
        ref={panelRef}
        layoutId={`project-${project.id}`}
        style={{ borderRadius: 16 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="relative w-full max-w-3xl bg-background border border-border shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.15, duration: 0.3 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          className="flex flex-col min-h-0"
        >
          <div className="flex justify-between items-center gap-4 p-6 border-b border-border bg-background">
            <h2 id="project-title" className="text-xl md:text-2xl font-bold tracking-tight">{project.title}</h2>
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close project details"
              className="p-2 hover:bg-surface rounded-full transition-colors shrink-0"
            >
              <X size={20} />
            </button>
          </div>
          <div className="p-6 md:p-8 overflow-y-auto">
            {project.image && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6, ease: EASE }}
                className="mb-8 overflow-hidden rounded-xl border border-border"
              >
                <BrowserBar host={displayHost(project)} />
                <div className="relative aspect-[16/10]">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes="(min-width: 768px) 720px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              </motion.div>
            )}
            <div className="flex flex-wrap gap-6 mb-10 text-xs font-bold uppercase tracking-widest text-subtle">
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-accent-blue" aria-hidden="true" />
                {project.date_range}
              </div>
              <div className="flex items-center gap-2">
                <Building2 size={14} className="text-accent-blue" aria-hidden="true" />
                {project.association}
              </div>
            </div>
            <div className="space-y-10">
              <div>
                <h3 className="eyebrow mb-4">/ Overview</h3>
                <p className="text-lg leading-relaxed text-muted">{project.description}</p>
              </div>
              <div>
                <h3 className="eyebrow mb-4">/ Key features</h3>
                <ul className="space-y-3">
                  {project.highlights.map((h, i) => (
                    <motion.li
                      key={h}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + i * 0.06, duration: 0.4, ease: EASE }}
                      className="flex gap-3 text-muted leading-relaxed"
                    >
                      <ChevronRight size={16} className="text-accent-blue shrink-0 mt-1" aria-hidden="true" />
                      <span>{h}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow mb-4">/ Technologies used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-4 py-2 border border-border rounded-lg text-xs font-bold text-muted">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              {project.links.length > 0 && (
                <div>
                  <h3 className="eyebrow mb-4">/ Links</h3>
                  <ProjectLinks links={project.links} size="lg" />
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function Projects({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <>
      <div className="grid lg:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            transition={{ duration: 0.7, delay: (idx % 2) * 0.12, ease: EASE }}
            className="h-full"
          >
            <motion.article
              layoutId={`project-${project.id}`}
              style={{ borderRadius: 12 }}
              onPointerMove={setSpotlight}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="group pro-card spotlight p-8 flex flex-col h-full"
            >
              {project.image && <Thumbnail project={project} onOpen={() => setSelected(project)} />}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-4 text-xs font-bold uppercase tracking-widest text-subtle">
                <span>{project.date_range}</span>
                <span className="text-accent-blue">{project.association}</span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-4">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="text-left hover:text-accent-blue transition-colors rounded"
                >
                  {project.title}
                </button>
              </h3>
              <p className="text-muted text-sm mb-6 leading-relaxed">{project.description}</p>
              <ul className="flex flex-wrap gap-2 mb-6" aria-label="Technologies">
                {project.technologies.map((tech) => (
                  <li key={tech} className="text-[11px] font-bold uppercase tracking-wider px-2 py-1 bg-surface border border-border rounded text-muted">
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                <ProjectLinks links={project.links} />
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`Details: ${project.title}`}
                  className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-subtle hover:text-accent-blue transition-colors"
                >
                  Details
                  <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected && <ProjectModal key={selected.id} project={selected} onClose={close} />}
      </AnimatePresence>
    </>
  );
}
